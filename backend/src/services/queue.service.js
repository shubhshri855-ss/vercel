const { Queue, Worker } = require('bullmq');
const Redis = require('ioredis');

const redisConnection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', { 
  maxRetriesPerRequest: null,
  retryStrategy(times) {
    return Math.min(times * 1000, 5000); // Retry every 1-5 seconds instead of spamming
  }
});

// Suppress Redis connection errors from crashing the app or spamming logs
redisConnection.on('error', (err) => {
  if (err.code !== 'ECONNREFUSED') {
    console.error('Redis Error:', err.message);
  }
});

const buildQueue = new Queue('build-queue', { connection: redisConnection });

// We'll define a worker that would theoretically spin up a Docker container.
const buildWorker = new Worker('build-queue', async job => {
  console.log(`Starting build for project ${job.data.projectId} / deployment ${job.data.deploymentId}`);
  
  // Here is where the Docker Build Server logic goes.
  // 1. Clone GitHub Repo
  // 2. Install dependencies (npm install)
  // 3. Build (npm run build)
  // 4. Upload to Cloudflare R2 / S3
  // 5. Update MongoDB Deployment status to 'READY'
  
  // For now, simulate build delay:
  for(let i = 0; i < 5; i++) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    redisConnection.publish('build-logs', JSON.stringify({ 
      projectId: job.data.projectId, 
      log: `[Build] Step ${i+1}/5 completed...` 
    }));
  }
  
  console.log(`Finished build for ${job.data.projectId}`);
  return { success: true, url: `https://${job.data.subdomain}.vercel-clone.com` };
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
