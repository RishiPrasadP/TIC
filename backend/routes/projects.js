import express from 'express';
import {
  createProject,
  getAllProjects,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';

const router = express.Router();

router.route('/')
  .get(getAllProjects)
  .post(createProject);

router.route('/:id')
  .put(updateProject)
  .delete(deleteProject);

export default router;
