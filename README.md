# 🚀 Creative Agency Website

Sitio web corporativo moderno y elegante para una agencia creativa, construido con Next.js 15, TypeScript, Tailwind CSS y backend Express.

![Preview](https://via.placeholder.com/1200x630/1a1a2e/9d4edd?text=Creative+Agency+Website)

## ✨ Características

### 🎨 Frontend
- **Next.js 15** con App Router y Server Components
- **TypeScript** para tipado seguro y mejor experiencia de desarrollo
- **Tailwind CSS** con diseño oscuro elegante y gradientes personalizados
- **Framer Motion** para animaciones fluidas y micro-interacciones
- **shadcn/ui** para componentes consistentes y accesibles
- **Responsive Design** optimizado para todos los dispositivos
- **SEO optimizado** con metadatos dinámicos

### ⚙️ Backend
- **Express.js** API RESTful robusta
- **TypeScript** en el backend para consistencia
- **CORS** configurado para seguridad
- **Nodemailer** integrado para envío de emails (opcional)
- **Almacenamiento temporal** de datos de contacto
- **Estructura modular** con controladores y rutas organizadas

### 🚀 Funcionalidades
- **Formulario de contacto funcional** con validación
- **Carga dinámica de datos** desde JSON/API
- **Animaciones al hacer scroll** con Framer Motion
- **Efectos hover interactivos** y transiciones suaves
- **Diseño oscuro elegante** con gradientes morados y rosas
- **Navegación suave** entre secciones
- **Optimizado para rendimiento** y SEO

## 📁 Estructura del Proyecto

```
creative-agency-website/
├── 📂 backend/                 # Backend Express API
│   ├── 📂 src/
│   │   ├── 📂 controllers/     # Lógica de negocio
│   │   ├── 📂 routes/         # Definición de rutas
│   │   ├── 📂 middleware/     # Middleware personalizado
│   │   ├── 📂 models/         # Modelos de datos
│   │   ├── 📂 utils/          # Utilidades
│   │   └── server.ts          # Servidor principal
│   ├── 📂 data/               # Datos JSON estáticos
│   │   ├── services.json
│   │   ├── projects.json
│   │   ├── team.json
│   │   └── testimonials.json
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
├── 📂 src/                    # Frontend Next.js
│   ├── 📂 app/                # App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx           # Página principal
│   │   └── globals.css        # Estilos globales
│   ├── 📂 components/         # Componentes React
│   │   └── 📂 ui/             # Componentes shadcn/ui
│   └── 📂 lib/                # Utilidades
├── 📄 package.json            # Scripts y dependencias
├── 📄 tailwind.config.ts      # Configuración Tailwind
├── 📄 tsconfig.json           # Configuración TypeScript
├── 📄 vercel.json             # Configuración Vercel
├── 📄 netlify.toml            # Configuración Netlify
├── 📄 render.yaml             # Configuración Render
├── 📄 Dockerfile              # Configuración Docker
├── 📄 docker-compose.yml      # Docker Compose
└── 📄 README.md               # Este archivo
```

## 🛠️ Instalación y Desarrollo

### Requisitos Previos
- Node.js 18 o superior
- npm o yarn
- Git

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/creative-agency-website.git
cd creative-agency-website
```

### 2. Instalar Dependencias
```bash
# Instalar dependencias del frontend y backend
npm install

# Instalar dependencias del backend
cd backend
npm install
cd ..
```

### 3. Configurar Variables de Entorno
```bash
# Copiar archivo de entorno de ejemplo
cp .env.example .env

# Configurar variables necesarias
echo "NODE_ENV=development" >> .env
echo "FRONTEND_URL=http://localhost:3000" >> .env
```

### 4. Ejecutar en Desarrollo
```bash
# Opción 1: Ejecutar frontend y backend juntos
npm run dev

# Opción 2: Ejecutar por separado
# Terminal 1 - Frontend
npm run dev:frontend

# Terminal 2 - Backend
npm run dev:backend
```

### 5. Acceder a la Aplicación
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Health Check: http://localhost:3001/health

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# 1. Conectar repositorio a Vercel
# 2. Configurar variables de entorno en Vercel
# 3. Deploy automático en cada push a main

# Deploy manual
npm run deploy:vercel
```

### Netlify
```bash
# 1. Conectar repositorio a Netlify
# 2. Configurar build command: npm run build
# 3. Configurar publish directory: .next

# Deploy manual
npm run deploy:netlify
```

### Render
```bash
# 1. Crear cuenta en Render
# 2. Conectar repositorio
# 3. Configurar servicios según render.yaml

# Deploy manual
npm run deploy:render
```

### Docker
```bash
# Construir imágenes
docker-compose build

# Ejecutar en producción
docker-compose up -d

# Ejecutar en desarrollo
docker-compose up
```

## 📊 API Endpoints

### Backend API
```
GET  /health                    # Health check
GET  /api/services             # Obtener servicios
GET  /api/projects             # Obtener proyectos
GET  /api/projects/:id         # Obtener proyecto por ID
GET  /api/team                 # Obtener equipo
GET  /api/team/:id             # Obtener miembro por ID
GET  /api/testimonials          # Obtener testimonios
GET  /api/stats                 # Obtener estadísticas

POST /api/contact/submit        # Enviar formulario de contacto
GET  /api/contact/all           # Obtener todos los contactos (admin)
DELETE /api/contact/:id        # Eliminar contacto (admin)
```

### Parámetros de Query
- `projects?category=Diseño Web` - Filtrar por categoría
- `projects?featured=true` - Filtrar proyectos destacados
- `testimonials?limit=3` - Limitar número de testimonios
- `testimonials?rating=5` - Filtrar por calificación mínima

## 🎨 Personalización

### Colores y Tema
Los colores principales están definidos en `src/app/globals.css`:
```css
:root {
  --background: oklch(0.145 0 0);        /* Fondo oscuro */
  --foreground: oklch(0.985 0 0);        /* Texto claro */
  --primary: oklch(0.922 0 0);           /* Morado claro */
  --accent: oklch(0.269 0 0);            /* Morado oscuro */
}
```

### Contenido Dinámico
Los datos del sitio se encuentran en `backend/data/`:
- `services.json` - Servicios ofrecidos
- `projects.json` - Portafolio de proyectos
- `team.json` - Información del equipo
- `testimonials.json` - Testimonios de clientes

### Animaciones
Las animaciones utilizan Framer Motion con variantes personalizadas:
```typescript
const fadeInUpVariants = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Ejecutar frontend y backend
npm run dev:frontend     # Ejecutar solo frontend
npm run dev:backend      # Ejecutar solo backend

# Build
npm run build            # Construir frontend y backend
npm run build:frontend   # Construir solo frontend
npm run build:backend    # Construir solo backend

# Producción
npm start                # Iniciar aplicación en producción
npm run start:backend    # Iniciar solo backend

# Calidad de código
npm run lint             # Ejecutar ESLint
npm run lint:backend     # Ejecutar ESLint en backend
npm run type-check       # Verificar tipos TypeScript
npm run type-check:backend # Verificar tipos en backend

# Limpieza
npm run clean            # Limpiar archivos de build

# Testing
npm test                 # Ejecutar todos los tests
npm run test:frontend    # Ejecutar tests frontend
npm run test:backend     # Ejecutar tests backend

# Deployment
npm run deploy:prepare   # Preparar para deployment
npm run deploy:vercel    # Deploy a Vercel
npm run deploy:netlify   # Deploy a Netlify
npm run deploy:render    # Deploy a Render
```

## 📱 Tecnologías Utilizadas

### Frontend
- **Next.js 15** - Framework React con renderizado del lado del servidor
- **TypeScript** - Superset de JavaScript con tipado estático
- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Biblioteca de animaciones para React
- **shadcn/ui** - Biblioteca de componentes accesibles
- **Lucide React** - Iconos modernos y consistentes

### Backend
- **Express.js** - Framework web minimalista para Node.js
- **TypeScript** - Tipado estático para JavaScript
- **CORS** - Middleware para Cross-Origin Resource Sharing
- **Nodemailer** - Envío de emails (opcional)
- **Dotenv** - Manejo de variables de entorno

### DevOps
- **Docker** - Contenedorización de aplicaciones
- **Vercel/Netlify/Render** - Plataformas de deployment
- **ESLint** - Herramienta de linting para JavaScript
- **Prettier** - Formateador de código

## 🔐 Variables de Entorno

### Frontend
```env
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Backend
```env
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000

# Email (opcional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña
CONTACT_EMAIL=contacto@creative.com
```

## 🤝 Contribuir

1. **Fork** el repositorio
2. Crear una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Abrir un Pull Request**

### Desarrollo Local
```bash
# Crear rama de desarrollo
git checkout -b dev

# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev

# Realizar cambios y commitear
git add .
git commit -m "Descripción del cambio"
git push origin dev
```

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- **Next.js Team** - Por el excelente framework
- **Tailwind CSS** - Por el increíble framework CSS
- **Framer Motion** - Por las animaciones fluidas
- **shadcn/ui** - Por los componentes accesibles

## 📞 Contacto

- **Email**: hello@creative.com
- **Website**: https://creative-agency.com
- **GitHub**: https://github.com/tu-usuario/creative-agency-website

---

⭐ Si este proyecto te fue útil, ¡por favor considera darle una estrella!