# 🚀 GUÍA DE DESPLIEGUE - Noel Rivera Website

## Arquitectura
- **Frontend**: React (servido por Nginx)
- **Backend**: FastAPI (Python)
- **Base de datos**: MongoDB
- **Contenedor**: Docker (single container con supervisor)

---

## 📋 PRE-REQUISITOS

### En tu servidor/EasyPanel:
1. Tener un servicio de **MongoDB** configurado
2. Tener acceso a **GitHub** desde EasyPanel
3. Dominio configurado (opcional pero recomendado)

---

## 🔧 CONFIGURACIÓN EN EASYPANEL

### PASO 1: Crear la Aplicación

1. En EasyPanel, click en **"New App"** → **"From GitHub"**
2. Conecta tu repositorio de GitHub
3. Selecciona la rama `main` (o la que uses)
4. Tipo de build: **Dockerfile**

### PASO 2: Variables de Entorno (CRÍTICO)

Configura las siguientes variables en EasyPanel:

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `PUBLIC_URL` | `https://tu-dominio.com` | URL pública del sitio (sin / al final) |
| `MONGO_URL` | `mongodb://user:pass@host:27017` | Conexión a MongoDB |
| `DB_NAME` | `noelrivera_db` | Nombre de la base de datos |
| `ADMIN_USERNAME` | `admin` | Usuario del panel admin |
| `ADMIN_PASSWORD` | `tu_password_seguro` | Contraseña del admin |
| `CORS_ORIGINS` | `*` | Orígenes permitidos (o tu dominio) |

⚠️ **IMPORTANTE**: 
- `PUBLIC_URL` se usa durante el build para configurar el frontend
- `MONGO_URL` debe apuntar a tu instancia de MongoDB en EasyPanel
- Cambia `ADMIN_PASSWORD` por una contraseña segura

### PASO 3: Build Arguments

En la sección de Build, añade:
```
REACT_APP_BACKEND_URL=${PUBLIC_URL}
```

### PASO 4: Configuración de Puerto

- Puerto interno: `80`
- Puerto expuesto: Configúralo según tu proxy/dominio en EasyPanel

### PASO 5: Dominio

1. Ve a la sección **Domains** en EasyPanel
2. Añade tu dominio: `noelrivera.com` o subdominio
3. Activa HTTPS/SSL

---

## 🗄️ CONFIGURAR MONGODB EN EASYPANEL

Si no tienes MongoDB:

1. En EasyPanel → **New Service** → **Database** → **MongoDB**
2. Configura nombre: `mongodb-noelrivera`
3. Una vez creado, copia la **Connection String**
4. Usa esa URL en la variable `MONGO_URL` de la app

---

## ✅ VALIDACIÓN POST-DEPLOY

Después del despliegue, verifica:

### Backend
```bash
curl https://tu-dominio.com/api/
# Debe responder: {"message":"Noel Rivera API - Agile Business Coach"}

curl https://tu-dominio.com/api/hero
# Debe responder con datos del hero section
```

### Frontend
1. Abrir `https://tu-dominio.com` en navegador
2. Verificar que la landing carga correctamente
3. Verificar que las secciones se muestran
4. Probar el formulario de contacto

### Admin Panel
1. Ir a `https://tu-dominio.com/admin`
2. Login con las credenciales configuradas
3. Verificar que el dashboard carga
4. Probar editar una sección y guardar

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Error: "Cannot connect to MongoDB"
- Verificar que `MONGO_URL` es correcto
- Verificar que MongoDB está corriendo en EasyPanel
- Verificar el nombre de red entre servicios

### Error: "API not responding"
- Ver logs del backend: `docker logs <container>`
- Verificar que el puerto 8001 está libre internamente
- Revisar logs de supervisor

### Error: "Frontend en blanco"
- Verificar que `PUBLIC_URL` es correcto
- Verificar que el build se completó sin errores
- Revisar la consola del navegador

### Error: "Uploads no funcionan"
- Verificar que el volumen `uploads_data` está montado
- Verificar permisos en `/var/www/html/uploads`

---

## 📁 ESTRUCTURA DE ARCHIVOS DE DEPLOY

```
/app/
├── Dockerfile              # Multi-stage build
├── docker-compose.yml      # Para desarrollo local
├── .dockerignore           # Archivos excluidos del build
└── deploy/
    ├── nginx.conf          # Configuración de Nginx
    └── supervisord.conf    # Gestión de procesos
```

---

## 🔄 ACTUALIZACIONES

Para desplegar actualizaciones:

1. Push cambios a GitHub (rama configurada)
2. En EasyPanel, ve a la app
3. Click en **"Redeploy"** o habilita auto-deploy
4. Esperar a que el build termine
5. Validar post-deploy

---

## 📞 CONTACTO

Si encuentras problemas con el despliegue, revisa:
1. Logs de build en EasyPanel
2. Logs del contenedor
3. Consola del navegador para errores frontend

---

**Versión**: 1.0  
**Última actualización**: Febrero 2026
