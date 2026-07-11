const mongoose = require("mongoose");

const deploymentSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  commitId: String,
  commitMessage: String,
  branch: String,
  status: { type: String, enum: ['QUEUED', 'BUILDING', 'READY', 'ERROR'], default: 'QUEUED' },
  buildLogs: [String],
  deploymentUrl: String,
  createdAt: { type: Date, default: Date.now }
});

const projectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  githubRepo: { type: String, required: true },
  framework: { type: String, default: 'React' },
  subdomain: { type: String, unique: true },
  customDomain: String,
  envVars: { type: Map, of: String },
  deployments: [deploymentSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = {
  Project: mongoose.model('Project', projectSchema),
  Deployment: mongoose.model('Deployment', deploymentSchema)
};
