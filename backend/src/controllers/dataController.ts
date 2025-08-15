import { Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Interface para los datos genéricos
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Función helper para leer archivos JSON
const readJsonFile = async <T>(fileName: string): Promise<T> => {
  const filePath = path.join(__dirname, '../../data', fileName);
  const data = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(data);
};

// Controlador para obtener servicios
export const getServices = async (req: Request, res: Response) => {
  try {
    const services = await readJsonFile('services.json');
    const response: ApiResponse<typeof services> = {
      success: true,
      data: services
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getServices:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener los servicios'
    };
    res.status(500).json(response);
  }
};

// Controlador para obtener proyectos
export const getProjects = async (req: Request, res: Response) => {
  try {
    const projects = await readJsonFile('projects.json');
    
    // Filtrar por categoría si se proporciona
    const { category, featured } = req.query;
    let filteredProjects = projects;

    if (category) {
      filteredProjects = filteredProjects.filter((project: any) => 
        project.category === category
      );
    }

    if (featured !== undefined) {
      const isFeatured = featured === 'true';
      filteredProjects = filteredProjects.filter((project: any) => 
        project.featured === isFeatured
      );
    }

    const response: ApiResponse<typeof filteredProjects> = {
      success: true,
      data: filteredProjects
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getProjects:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener los proyectos'
    };
    res.status(500).json(response);
  }
};

// Controlador para obtener un proyecto específico
export const getProjectById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const projects = await readJsonFile('projects.json');
    const project = projects.find((p: any) => p.id === parseInt(id));

    if (!project) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Proyecto no encontrado'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof project> = {
      success: true,
      data: project
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getProjectById:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener el proyecto'
    };
    res.status(500).json(response);
  }
};

// Controlador para obtener el equipo
export const getTeam = async (req: Request, res: Response) => {
  try {
    const team = await readJsonFile('team.json');
    const response: ApiResponse<typeof team> = {
      success: true,
      data: team
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getTeam:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener el equipo'
    };
    res.status(500).json(response);
  }
};

// Controlador para obtener un miembro del equipo específico
export const getTeamMemberById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const team = await readJsonFile('team.json');
    const member = team.find((m: any) => m.id === parseInt(id));

    if (!member) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Miembro del equipo no encontrado'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof member> = {
      success: true,
      data: member
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getTeamMemberById:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener el miembro del equipo'
    };
    res.status(500).json(response);
  }
};

// Controlador para obtener testimonios
export const getTestimonials = async (req: Request, res: Response) => {
  try {
    const testimonials = await readJsonFile('testimonials.json');
    
    // Filtrar por rating si se proporciona
    const { rating, limit } = req.query;
    let filteredTestimonials = testimonials;

    if (rating) {
      filteredTestimonials = filteredTestimonials.filter((testimonial: any) => 
        testimonial.rating >= parseInt(rating as string)
      );
    }

    if (limit) {
      filteredTestimonials = filteredTestimonials.slice(0, parseInt(limit as string));
    }

    // Ordenar por fecha (más recientes primero)
    filteredTestimonials.sort((a: any, b: any) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const response: ApiResponse<typeof filteredTestimonials> = {
      success: true,
      data: filteredTestimonials
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getTestimonials:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener los testimonios'
    };
    res.status(500).json(response);
  }
};

// Controlador para obtener estadísticas básicas
export const getStats = async (req: Request, res: Response) => {
  try {
    const [services, projects, team, testimonials] = await Promise.all([
      readJsonFile('services.json'),
      readJsonFile('projects.json'),
      readJsonFile('team.json'),
      readJsonFile('testimonials.json')
    ]);

    const stats = {
      servicesCount: services.length,
      projectsCount: projects.length,
      featuredProjectsCount: projects.filter((p: any) => p.featured).length,
      teamCount: team.length,
      testimonialsCount: testimonials.length,
      averageRating: testimonials.reduce((acc: number, t: any) => acc + t.rating, 0) / testimonials.length
    };

    const response: ApiResponse<typeof stats> = {
      success: true,
      data: stats
    };
    res.json(response);
  } catch (error) {
    console.error('Error en getStats:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Error al obtener las estadísticas'
    };
    res.status(500).json(response);
  }
};