import { Router } from 'express';
import {
  getServices,
  getProjects,
  getProjectById,
  getTeam,
  getTeamMemberById,
  getTestimonials,
  getStats
} from '../controllers/dataController.js';

const router = Router();

// Rutas para servicios
router.get('/services', getServices);

// Rutas para proyectos
router.get('/projects', getProjects);
router.get('/projects/:id', getProjectById);

// Rutas para equipo
router.get('/team', getTeam);
router.get('/team/:id', getTeamMemberById);

// Rutas para testimonios
router.get('/testimonials', getTestimonials);

// Ruta para estadísticas
router.get('/stats', getStats);

export default router;