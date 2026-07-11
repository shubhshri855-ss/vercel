const { Project, Deployment } = require('../models/project.model');
const { buildQueue } = require('../services/queue.service');
const axios = require('axios');

const UserModel = require('../models/user.model');

// 1. GitHub Import (Fetch Repos)
const getGithubRepos = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (!user.githubAccessToken) {
      return res.status(403).json({ error: "GitHub account not linked. Please login with GitHub first.", needsAuth: true });
    }

    const response = await axios.get('https://api.github.com/user/repos?sort=updated&per_page=50', {
      headers: { 
        Authorization: `Bearer ${user.githubAccessToken}`,
        Accept: 'application/vnd.github.v3+json'
      }
    });

    const repos = response.data.map(repo => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      private: repo.private,
      language: repo.language,
      updated_at: repo.updated_at
    }));

    res.json(repos);
  } catch (error) {
    console.error("GitHub fetch error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch GitHub repositories" });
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
