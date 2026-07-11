const express = require('express');
const { requireAuth } = require('../middlewares/auth.middleware');
const { getGithubRepos, createProject, getProjects } = require('../controllers/project.controller');

const router = express.Router();

router.use(requireAuth);

router.get('/github/repos', getGithubRepos);
router.post('/', createProject);
router.get('/', getProjects);

module.exports = router;
