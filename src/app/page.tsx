'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [team, setTeam] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  // Variantes de animación
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const fadeInUpVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const scaleVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  // Cargar datos desde la API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, projectsRes, teamRes, testimonialsRes] = await Promise.all([
          fetch('http://localhost:3001/api/services'),
          fetch('http://localhost:3001/api/projects?featured=true'),
          fetch('http://localhost:3001/api/team'),
          fetch('http://localhost:3001/api/testimonials?limit=3')
        ]);

        const [servicesData, projectsData, teamData, testimonialsData] = await Promise.all([
          servicesRes.json(),
          projectsRes.json(),
          teamRes.json(),
          testimonialsRes.json()
        ]);

        if (servicesData.success) setServices(servicesData.data);
        if (projectsData.success) setProjects(projectsData.data);
        if (teamData.success) setTeam(teamData.data);
        if (testimonialsData.success) setTestimonials(testimonialsData.data);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Usar datos de respaldo
        setServices([
          { title: 'Diseño Web', description: 'Creamos sitios web impresionantes y funcionales que cautivan a tu audiencia.', icon: '🎨' },
          { title: 'Branding', description: 'Construímos marcas memorables que destacan en un mercado competitivo.', icon: '🚀' },
          { title: 'UX/UI Design', description: 'Diseñamos experiencias de usuario intuitivas y atractivas.', icon: '✨' },
          { title: 'Desarrollo', description: 'Desarrollamos soluciones digitales robustas y escalables.', icon: '💻' },
        ]);
        setProjects([
          { title: 'E-commerce Moderno', category: 'Diseño Web' },
          { title: 'App Móvil Innovadora', category: 'UX/UI Design' },
          { title: 'Rebranding Corporativo', category: 'Branding' },
          { title: 'Plataforma Digital', category: 'Desarrollo' },
        ]);
        setTeam([
          { name: 'Ana García', role: 'Directora Creativa' },
          { name: 'Carlos Ruiz', role: 'Lead Developer' },
          { name: 'María López', role: 'UX Designer' },
          { name: 'Pedro Martínez', role: 'Brand Strategist' },
        ]);
        setTestimonials([
          { text: 'El equipo transformó completamente nuestra presencia digital. Superaron todas nuestras expectativas.', author: 'Laura Sánchez', company: 'TechCorp' },
          { text: 'Profesionales excepcionales con una visión creativa increíble. Recomendados 100%.', author: 'Miguel Ángel', company: 'StartupXYZ' },
          { text: 'La atención al detalle y la calidad del trabajo son impresionantes. ¡Brillantes!', author: 'Carmen Rodríguez', company: 'FashionBrand' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función para manejar el envío del formulario de contacto
  const handleSubmitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message')
    };

    try {
      const response = await fetch('http://localhost:3001/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Mensaje enviado correctamente. Te contactaremos pronto.');
        (e.target as HTMLFormElement).reset();
      } else {
        alert('Error al enviar el mensaje. Por favor intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error sending contact form:', error);
      alert('Error al enviar el mensaje. Por favor intenta de nuevo.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-purple-400 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Creative
          </div>
          <nav className="hidden md:flex space-x-8">
            {['Inicio', 'Servicios', 'Proyectos', 'Equipo', 'Testimonios', 'Contacto'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-300 hover:text-white transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
          <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105">
            Contactar
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <motion.div 
          variants={fadeInUpVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <motion.h1 
            variants={fadeInUpVariants}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              Transformamos Ideas
            </span>
            <br />
            <span className="text-white">en Realidades Digitales</span>
          </motion.h1>
          <motion.p 
            variants={fadeInUpVariants}
            className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
          >
            Agencia creativa especializada en diseño digital innovador y experiencias web excepcionales
          </motion.p>
          <motion.div 
            variants={fadeInUpVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Ver Proyectos
            </Button>
            <Button variant="outline" size="lg" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 rounded-full text-lg transition-all duration-300">
              Conocer Más
            </Button>
          </motion.div>
        </motion.div>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <motion.section 
        id="servicios" 
        className="py-20 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div className="text-center mb-16" variants={fadeInUpVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Nuestros Servicios
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ofrecemos soluciones creativas integrales para impulsar tu marca en el mundo digital
            </p>
          </motion.div>
          
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" variants={containerVariants}>
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="bg-gray-800/50 border-gray-700 hover:border-purple-400 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 h-full">
                  <CardContent className="p-8 text-center">
                    <motion.div 
                      className="text-5xl mb-4"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {service.icon}
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section 
        id="proyectos" 
        className="py-20 px-6 bg-black/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div className="text-center mb-16" variants={fadeInUpVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Proyectos Destacados
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Descubre algunos de nuestros trabajos más recientes y exitosos
            </p>
          </motion.div>
          
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={containerVariants}>
            {projects.map((project, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="bg-gray-800/50 border-gray-700 overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl text-gray-600">📱</div>
                    </div>
                    <motion.div 
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                      whileHover={{ opacity: 1 }}
                    >
                      <Button className="bg-purple-500 hover:bg-purple-600 text-white">
                        Ver Proyecto
                      </Button>
                    </motion.div>
                  </div>
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-3 bg-purple-500/20 text-purple-400 border-purple-500/30">
                      {project.category}
                    </Badge>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section 
        id="equipo" 
        className="py-20 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div className="text-center mb-16" variants={fadeInUpVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Nuestro Equipo
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Conoce a los talentosos profesionales que hacen posible la magia
            </p>
          </motion.div>
          
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" variants={containerVariants}>
            {team.map((member, index) => (
              <motion.div key={index} variants={scaleVariants}>
                <Card className="bg-gray-800/50 border-gray-700 text-center group hover:border-purple-400 transition-all duration-300 transform hover:-translate-y-2 h-full">
                  <CardContent className="p-6">
                    <motion.div 
                      className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                        <div className="text-4xl">👤</div>
                      </div>
                    </motion.div>
                    <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                    <p className="text-purple-400 mb-4">{member.role}</p>
                    <motion.div className="flex justify-center space-x-4">
                      {['📧', '💼', '🐦'].map((icon, i) => (
                        <motion.div 
                          key={i} 
                          className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-500 transition-colors duration-300"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <span className="text-lg">{icon}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section 
        id="testimonios" 
        className="py-20 px-6 bg-black/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-4xl">
          <motion.div className="text-center mb-16" variants={fadeInUpVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Testimonios
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              Lo que dicen nuestros clientes sobre nosotros
            </p>
          </motion.div>
          
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={containerVariants}>
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="bg-gray-800/50 border-gray-700 p-6 relative h-full">
                  <div className="absolute top-4 left-6 text-4xl text-purple-400/20">"</div>
                  <p className="text-gray-300 mb-4 relative z-10 leading-relaxed">
                    {testimonial.text}
                  </p>
                  <div className="border-t border-gray-700 pt-4">
                    <h4 className="font-bold text-white">{testimonial.author}</h4>
                    <p className="text-purple-400 text-sm">{testimonial.company}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        id="contacto" 
        className="py-20 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <div className="container mx-auto max-w-4xl">
          <motion.div className="text-center mb-16" variants={fadeInUpVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Contacto
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              ¿Listo para transformar tu ideas en realidad? Hablemos.
            </p>
          </motion.div>
          
          <motion.div variants={scaleVariants}>
            <Card className="bg-gray-800/50 border-gray-700 p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div variants={fadeInUpVariants}>
                  <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
                  <div className="space-y-4">
                    <motion.div 
                      className="flex items-center space-x-4"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">📧</span>
                      </div>
                      <div>
                        <p className="text-gray-400">Email</p>
                        <p className="text-white">hello@creative.com</p>
                      </div>
                    </motion.div>
                    <motion.div 
                      className="flex items-center space-x-4"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">📱</span>
                      </div>
                      <div>
                        <p className="text-gray-400">Teléfono</p>
                        <p className="text-white">+1 234 567 890</p>
                      </div>
                    </motion.div>
                    <motion.div 
                      className="flex items-center space-x-4"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">📍</span>
                      </div>
                      <div>
                        <p className="text-gray-400">Dirección</p>
                        <p className="text-white">123 Creative St, Design City</p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
                
                <motion.div variants={fadeInUpVariants}>
                  <h3 className="text-2xl font-bold text-white mb-6">Envíanos un Mensaje</h3>
                  <form onSubmit={handleSubmitContact} className="space-y-4">
                    <motion.input
                      type="text"
                      name="name"
                      placeholder="Nombre"
                      required
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <motion.input
                      type="email"
                      name="email"
                      placeholder="Email"
                      required
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <motion.input
                      type="tel"
                      name="phone"
                      placeholder="Teléfono (opcional)"
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300"
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    />
                    <motion.textarea
                      name="message"
                      placeholder="Mensaje"
                      rows={4}
                      required
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors duration-300 resize-none"
                      whileFocus={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    ></motion.textarea>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg transition-all duration-300">
                        Enviar Mensaje
                      </Button>
                    </motion.div>
                  </form>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-black/50 py-12 px-6 border-t border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Creative
              </div>
              <p className="text-gray-400">
                Transformamos ideas en realidades digitales impactantes.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Diseño Web</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Branding</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">UX/UI Design</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Desarrollo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Equipo</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Proyectos</a></li>
                <li><a href="#" className="hover:text-purple-400 transition-colors duration-300">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                {['📘', '🐦', '📷', '💼'].map((icon, index) => (
                  <div key={index} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-500 transition-all duration-300 transform hover:scale-110">
                    <span className="text-lg">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Creative Agency. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}