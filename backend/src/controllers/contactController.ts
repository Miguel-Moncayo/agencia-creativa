import { Request, Response } from 'express';
import nodemailer from 'nodemailer';

// Interface para el formulario de contacto
interface ContactForm {
  name: string;
  email: string;
  message: string;
  phone?: string;
  company?: string;
}

// Almacenamiento temporal en memoria (en producción usarías una base de datos)
const contactSubmissions: ContactForm[] = [];

// Configuración del transporter de email (usando Ethereal Email para demo)
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER || 'ethereal.user@ethereal.email',
      pass: process.env.SMTP_PASS || 'ethereal.password',
    },
  });
};

// Controlador para manejar el envío del formulario de contacto
export const submitContactForm = async (req: Request, res: Response) => {
  try {
    const { name, email, message, phone, company }: ContactForm = req.body;

    // Validación básica
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos requeridos'
      });
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Por favor ingresa un email válido'
      });
    }

    // Crear objeto de contacto
    const contactSubmission: ContactForm = {
      name,
      email,
      message,
      phone: phone || '',
      company: company || ''
    };

    // Guardar en almacenamiento temporal
    contactSubmissions.push({
      ...contactSubmission,
      timestamp: new Date().toISOString()
    });

    // Enviar email (opcional - solo si está configurado)
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = createTransporter();
      
      const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.CONTACT_EMAIL || 'hello@creative.com',
        subject: `Nuevo mensaje de contacto de ${name}`,
        html: `
          <h2>Nuevo mensaje de contacto</h2>
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Teléfono:</strong> ${phone}</p>` : ''}
          ${company ? `<p><strong>Empresa:</strong> ${company}</p>` : ''}
          <p><strong>Mensaje:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><em>Enviado el ${new Date().toLocaleString('es-ES')}</em></p>
        `
      };

      await transporter.sendMail(mailOptions);
    }

    // Respuesta exitosa
    res.status(200).json({
      success: true,
      message: 'Mensaje enviado correctamente. Te contactaremos pronto.',
      data: {
        name,
        email,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error en submitContactForm:', error);
    res.status(500).json({
      success: false,
      message: 'Hubo un error al enviar tu mensaje. Por favor intenta de nuevo más tarde.'
    });
  }
};

// Controlador para obtener todos los mensajes (solo para admin)
export const getAllContacts = (req: Request, res: Response) => {
  try {
    res.status(200).json({
      success: true,
      data: contactSubmissions,
      count: contactSubmissions.length
    });
  } catch (error) {
    console.error('Error en getAllContacts:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los mensajes'
    });
  }
};

// Controlador para eliminar un mensaje (solo para admin)
export const deleteContact = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const index = contactSubmissions.findIndex(submission => 
      submission.timestamp === id
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Mensaje no encontrado'
      });
    }

    contactSubmissions.splice(index, 1);

    res.status(200).json({
      success: true,
      message: 'Mensaje eliminado correctamente'
    });
  } catch (error) {
    console.error('Error en deleteContact:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el mensaje'
    });
  }
};