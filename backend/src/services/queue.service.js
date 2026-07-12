const { Queue, Worker } = require('bullmq');
const Redis = require('ioredis');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs/promises');
const os = require('os');

const redisConnection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
  retryStrategy(times) {
    return Math.min(times * 1000, 5000);
  }
});

redisConnection.on('error', (err) => {
  if (err.code !== 'ECONNREFUSED') {
    console.error('Redis Error:', err.message);
  }
});

const buildQueue = new Queue('build-queue', { connection: redisConnection });

const buildWorker = new Worker('build-queue', async job => {
  const { projectId, deploymentId, subdomain, repoUrl = 'https://github.com/shubhshri855/portfolio' } = job.data;
  console.log(`Starting build for project ${projectId} / deployment ${deploymentId}`);

  // 1. Create a temporary local directory to mount into Docker
  const tempDir = path.join(os.tmpdir(), `build-${deploymentId}`);
  await fs.mkdir(tempDir, { recursive: true });

  // Send initial log
  redisConnection.publish('build-logs', JSON.stringify({
    projectId,
    log: `[Build] Starting deployment process inside secure Docker container...`
  }));

  try {
    // 2. Run Docker Container
    // This will clone the repo, install dependencies, and build the project inside the container.
    // We use standard node:18 which has git installed.
    const dockerCmd = 'docker';
    const dockerArgs = [
      'run', '--rm',
      '-v', `${tempDir}:/workspace`,
      '-w', '/workspace',
      'node:18',
      '/bin/bash', '-c',
      `git clone ${repoUrl} app && cd app && npm install && npm run build`
    ];

    await new Promise((resolve, reject) => {
      const dockerProcess = spawn(dockerCmd, dockerArgs);

      // Stream stdout to Redis Logs
      dockerProcess.stdout.on('data', (data) => {
        const output = data.toString();
        console.log(output);
        redisConnection.publish('build-logs', JSON.stringify({ projectId, log: output }));
      });

      // Stream stderr to Redis Logs
      dockerProcess.stderr.on('data', (data) => {
        const output = data.toString();
        console.error(output);
        redisConnection.publish('build-logs', JSON.stringify({ projectId, log: `[WARN/ERROR] ${output}` }));
      });

      dockerProcess.on('close', (code) => {
        if (code === 0) {
          redisConnection.publish('build-logs', JSON.stringify({ projectId, log: `[Build] Docker container finished successfully.` }));
          resolve();
        } else {
          reject(new Error(`Docker build process exited with code ${code}`));
        }
      });
    });

    // 3. (Optional) Upload the built files from tempDir/app/dist or tempDir/app/build to AWS S3
    redisConnection.publish('build-logs', JSON.stringify({ projectId, log: `[Upload] Uploading artifacts to Cloud Storage...` }));

    // Simulate S3 upload delay
    await new Promise(r => setTimeout(r, 2000));

    redisConnection.publish('build-logs', JSON.stringify({ projectId, log: `[Deploy] Deployment Ready! Subdomain: ${subdomain}` }));

    console.log(`Finished build for ${projectId}`);
    return { success: true, url: `https://${subdomain}.vercel-clone.com` };

  } catch (error) {
    redisConnection.publish('build-logs', JSON.stringify({ projectId, log: `[Error] Build Failed: ${error.message}` }));
    throw error;
  } finally {
    // 4. Cleanup temp directory
    try {
      await fs.rm(tempDir, { recursive: true, force: true });
    } catch (cleanupError) {
      console.error(`Failed to cleanup temp directory: ${tempDir}`, cleanupError);
    }
  }

}, { connection: redisConnection });

buildWorker.on('completed', job => {
  console.log(`${job.id} has completed!`);
});

buildQueue.on('error', (err) => {
  if (err.code !== 'ECONNREFUSED') console.error('Queue Error:', err.message);
});

buildWorker.on('error', (err) => {
  if (err.code !== 'ECONNREFUSED') console.error('Worker Error:', err.message);
});

buildWorker.on('failed', (job, err) => {
  console.log(`${job.id} has failed with ${err.message}`);
});

module.exports = { buildQueue, redisConnection };
