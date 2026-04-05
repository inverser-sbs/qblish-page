# PRD - Noel Rivera: Agile Business Coach Website

## Problema Original
Crear una web profesional para Noel Rivera, Agile Business Coach con 18+ años de experiencia corporativa. El sitio debe ser 100% administrable desde el backend, incluyendo textos, imágenes, tipografías, logo y botones.

## User Personas
1. **Líderes Empresariales** - Buscando coaching ejecutivo y transformación organizacional
2. **Coaches/Mentores** - Interesados en certificarse o escalar su práctica
3. **Emprendedores** - Buscando mentoría estratégica y herramientas ágiles

## Requisitos Core
- Hero Section profesional similar a referencia
- Secciones: Sobre Mí, Servicios, Testimonios, Blog, Contacto
- Panel de administración completo
- Gestión de leads/contactos
- Analytics dashboard
- Paleta de colores específica del cliente
- Gestión de imágenes (subida y URL)
- Módulo de widgets HTML personalizados

## Implementado

### Frontend (React + Tailwind + Framer Motion)
- [x] Hero Section con imagen profesional y CTAs
- [x] About Section con historia personal y estadísticas
- [x] **Services Section (Bento Grid Configurable)** - Layout dinámico por servicio
- [x] Testimonials Section con carousel
- [x] Blog Section con preview de artículos
- [x] Contact Section con formulario completo
- [x] Header con navegación glassmorphism
- [x] Footer con redes sociales
- [x] Blog Page completo
- [x] Blog Post Page individual
- [x] Renderizado de Widgets HTML en ubicaciones configurables

### Admin Panel
- [x] Login seguro con autenticación HTTP Basic
- [x] Dashboard con analytics
- [x] Editor de Configuración General
- [x] Editor de Hero Section con estilos de colores y tipografía
- [x] Editor de Sobre Mí con estilos de colores y tipografía
- [x] **CRUD de Servicios con Layout Bento Grid configurable**
- [x] Editor de Estilos de Servicios
- [x] **CRUD de Testimonios con moderación y ordenamiento**
- [x] Editor de Estilos de Testimonios
- [x] CRUD de Blog Posts + Editor de Estilos
- [x] Editor de Estilos de Contacto
- [x] Gestión de Contactos/Leads con estados
- [x] Biblioteca de Medios - Subida y gestión de imágenes
- [x] Widgets HTML - Creación y gestión de código HTML personalizado

### Backend (FastAPI + MongoDB)
- [x] API RESTful completa
- [x] Autenticación admin
- [x] CRUD para todas las secciones
- [x] Datos por defecto auto-generados
- [x] Serialización de fechas
- [x] **Endpoints de subida de archivos** (/api/admin/upload, /api/admin/uploads)
- [x] **Endpoints de widgets HTML** (/api/widgets, /api/admin/widgets)
- [x] **Endpoint de contactos corregido** (usa body JSON en lugar de query params)

## Características Nuevas (22 Feb 2026)

### 1. Gestión de Imágenes
- **Endpoint subida**: POST /api/admin/upload
- **Formatos soportados**: JPG, JPEG, PNG, GIF, WebP, SVG
- **Tamaño máximo**: 10MB
- **Directorio**: /app/frontend/public/uploads
- **Componente ImageInput**: Permite elegir entre subir archivo o usar URL

### 2. Módulo Widgets HTML
- **Endpoint público**: GET /api/widgets (con filtro por location)
- **Endpoints admin**: CRUD completo en /api/admin/widgets
- **Ubicaciones disponibles**: header, footer, before_contact, after_hero, sidebar
- **Campos**: name, location, html_content, is_active, order

### 3. Corrección Bug Contactos
- **Endpoint**: PUT /api/admin/contacts/{id}/status
- **Body JSON**: `{"status": "string", "notes": "string"}`
- **Estados válidos**: new, contacted, converted, archived

### 5. Sistema de Testimonios Mejorado (NUEVO)
- **Página pública**: `/testimonio` para que clientes dejen sus testimonios
- **Subida de foto**: Los usuarios pueden subir su foto al enviar testimonio
- **Moderación**: Testimonios no se publican hasta aprobación del admin
- **Estados**: `is_approved: true/false` controla visibilidad pública
- **Ordenamiento**: Flechas arriba/abajo para reordenar testimonios aprobados
- **Swipe móvil**: Carousel con touch swipe en dispositivos móviles
- **Endpoints nuevos**:
  - `POST /api/testimonials/submit` - Envío público sin foto
  - `POST /api/testimonials/submit-with-photo` - Envío público con foto
  - `GET /api/admin/testimonials/pending` - Lista pendientes
  - `PUT /api/admin/testimonials/{id}/approve` - Aprobar
  - `PUT /api/admin/testimonials/{id}/reject` - Rechazar
- **Tamaños disponibles**:
  - `small` (1x1): Compacto, ideal para servicios secundarios
  - `medium` (1x2): Alto, para servicios con más detalle
  - `large` (2x1): Ancho, para destacar horizontalmente
  - `featured` (2x2): Grande, para el servicio principal
- **Campos añadidos al modelo Service**:
  - `layout_size`: Preset de tamaño
  - `col_span`: Columnas que ocupa (1-2)
  - `row_span`: Filas que ocupa (1-2)
  - `image_url`: Imagen opcional del servicio
  - `show_image`: Toggle para mostrar imagen vs icono
- **Admin Features**:
  - Vista previa del grid en tiempo real
  - Selector visual de tamaños
  - Reordenamiento con flechas
  - Subida de imagen por servicio

## Paleta de Colores
- Azul Autoridad: #1A2B48
- Violeta Transmutador: #6A4C93
- Anaranjado Energía: #FF8C42
- Verde Evolutivo: #43AA8B
- Negro Carbón: #121212

## Redes Sociales Configuradas
- LinkedIn: https://linkedin.com/in/noelrivera922
- Instagram: https://instagram.com/noelrivera922
- Facebook: https://facebook.com/noelrivera922
- YouTube: https://youtube.com/@noelrivera922

## Credenciales Admin
- Usuario: admin
- Contraseña: noelrivera922

## Backlog

### P0 (Completado)
- [x] Sitio web funcional
- [x] Panel admin completo
- [x] Formulario de contacto
- [x] Estilos dinámicos por sección
- [x] Gestión de imágenes
- [x] Módulo widgets HTML
- [x] Bug contactos corregido
- [x] **Archivos de Docker para EasyPanel**

### P1 (Próximas)
- [ ] Integración de email para notificaciones de contacto
- [ ] SEO meta tags editables desde admin
- [ ] Exportación de contactos a CSV

### P2 (Futuras)
- [ ] Integración con calendario para citas
- [ ] Sección de videos YouTube embebidos
- [ ] Newsletter subscription
- [ ] Multi-idioma (ES/EN)
- [ ] Analytics más detallados (Google Analytics)

## Deployment (EasyPanel)

### Archivos creados:
- `/app/Dockerfile` - Multi-stage build (Node + Python + Nginx)
- `/app/docker-compose.yml` - Para desarrollo local
- `/app/deploy/nginx.conf` - Configuración de proxy y SPA
- `/app/deploy/supervisord.conf` - Gestión de procesos
- `/app/.dockerignore` - Optimización de build
- `/app/.env.example` - Variables de entorno documentadas
- `/app/DEPLOY.md` - Guía completa de despliegue

### Variables de Entorno Requeridas:
| Variable | Descripción |
|----------|-------------|
| `PUBLIC_URL` | URL pública del sitio |
| `MONGO_URL` | Conexión a MongoDB |
| `DB_NAME` | Nombre de la base de datos |
| `ADMIN_USERNAME` | Usuario del admin |
| `ADMIN_PASSWORD` | Contraseña del admin |
| `CORS_ORIGINS` | Orígenes permitidos |

## Testing
- **Test report**: /app/test_reports/iteration_2.json
- **Backend tests**: 22/22 passed (100%)
- **Frontend tests**: All features verified via UI

## Arquitectura de Archivos

```
/app/
├── Dockerfile              # Multi-stage build
├── docker-compose.yml      # Para desarrollo local
├── .dockerignore           # Archivos excluidos del build
├── .env.example            # Variables documentadas
├── DEPLOY.md               # Guía de despliegue
├── deploy/
│   ├── nginx.conf          # Configuración Nginx
│   └── supervisord.conf    # Gestión de procesos
├── backend/
│   ├── server.py           # FastAPI, modelos, endpoints
│   └── tests/
├── frontend/
│   ├── public/
│   │   └── uploads/        # Archivos subidos
│   └── src/
│       ├── components/
│       │   ├── admin/
│       │   │   ├── AdminMedia.jsx
│       │   │   ├── AdminWidgets.jsx
│       │   │   ├── ImageInput.jsx
│       │   │   └── ...
│       │   └── ...Section.jsx
│       ├── pages/
│       │   ├── HomePage.jsx
│       │   └── AdminPage.jsx
│       └── lib/
│           └── api.js
└── memory/
    └── PRD.md
```

## Próximos Pasos Recomendados
1. Configurar integración de email para notificaciones
2. Crear Dockerfile para deployment en EasyPanel
3. Añadir meta tags SEO editables
