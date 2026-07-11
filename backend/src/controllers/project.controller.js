const { Project, Deployment } = require('../models/project.model');
const { buildQueue } = require('../services/queue.service');
const axios = require('axios');

// 1. GitHub Import (Fetch Repos)
const getGithubRepos = async (req, res) => {
  // Ideally, get user's GitHub access token from DB.
  // For now, we mock fetching public repos or return dummy data if no token.
  try {
    // If you had the token:
    // const response = await axios.get('https://api.github.com/user/repos', {
    //   headers: { Authorization: `Bearer ${user.githubToken}` }
    // });
    // return res.json(response.data);
    
    // Mocking for frontend:
    res.json([
      { id: 1, name: "portfolio", full_name: "username/portfolio", private: false },
      { id: 2, name: "ecommerce", full_name: "username/ecommerce", private: true }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Create Project and Auto Deploy
const createProject = async (req, res) => {
  try {
    const { name, githubRepo, framework, envVars } = req.body;
    
    // Generate a unique subdomain
    const subdomain = `${name}-${Math.random().toString(36).substring(7)}`;

    const project = await Project.create({
      userId: req.userId,
      name,
      githubRepo,
      framework,
      subdomain,
      envVars
    });

    // Auto Deploy logic (Trigger first build)
    const deployment = await Deployment.create({
      projectId: project._id,
      commitId: 'initial',
      commitMessage: 'Initial deployment via import',
      branch: 'main',
      status: 'QUEUED'
    });

    project.deployments.push(deployment._id);
    await project.save();

    // Add to Build Queue (BullMQ)
    await buildQueue.add('build-job', {
      projectId: project._id,
      deploymentId: deployment._id,
      githubRepo: project.githubRepo,
      subdomain: project.subdomain
    });

    res.status(201).json({ project, deployment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.userId }).populate('deployments');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getGithubRepos,
  createProject,
  getProjects
};
