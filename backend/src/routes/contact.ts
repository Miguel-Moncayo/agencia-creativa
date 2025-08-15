import { Router } from 'express';
import { 
  submitContactForm, 
  getAllContacts, 
  deleteContact 
} from '../controllers/contactController.js';

const router = Router();

// Ruta para enviar formulario de contacto
router.post('/submit', submitContactForm);

// Rutas para admin (protegidas en producción)
router.get('/all', getAllContacts);
router.delete('/:id', deleteContact);

export default router;