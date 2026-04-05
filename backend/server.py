from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, UploadFile, File, Form
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import secrets
import shutil
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="Noel Rivera - Agile Business Coach API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBasic()

# Admin credentials (in production, store hashed in DB)
ADMIN_USERNAME = os.environ.get("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "noelrivera922")

def verify_admin(credentials: HTTPBasicCredentials = Depends(security)):
    correct_username = secrets.compare_digest(credentials.username, ADMIN_USERNAME)
    correct_password = secrets.compare_digest(credentials.password, ADMIN_PASSWORD)
    if not (correct_username and correct_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales incorrectas",
            headers={"WWW-Authenticate": "Basic"},
        )
    return credentials.username

# ==================== MODELS ====================

class SiteSettings(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="main")
    site_name: str = "NOEL RIVERA"
    tagline: str = "Agile Business Coach"
    logo_url: Optional[str] = None
    # Brand Colors
    primary_color: str = "#1A2B48"
    secondary_color: str = "#6A4C93"
    accent_color: str = "#FF8C42"
    green_color: str = "#43AA8B"
    # Background Colors
    bg_main: str = "#0F1419"
    bg_hero: str = "#0A0F14"
    bg_about: str = "#141B22"
    bg_services: str = "#0F1419"
    bg_testimonials: str = "#1A2B48"
    bg_blog: str = "#0F1419"
    bg_contact: str = "#141B22"
    # Typography
    font_heading: str = "Playfair Display"
    font_body: str = "Manrope"
    # Social Links
    social_linkedin: str = "https://linkedin.com/in/noelrivera922"
    social_instagram: str = "https://instagram.com/noelrivera922"
    social_facebook: str = "https://facebook.com/noelrivera922"
    social_youtube: str = "https://youtube.com/@noelrivera922"
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class HeroSection(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="hero")
    # Content
    badge_text: str = "18+ Años de Maestría Corporativa"
    headline: str = "NOEL RIVERA"
    subheadline: str = "Agile Business Coach"
    description: str = "Transformo el caos operativo en Evolución Sostenida. 18 años decodificando el éxito corporativo a través de Agilidad, Neurocoaching y Tecnología."
    cta_primary_text: str = "Iniciar Transformación"
    cta_primary_link: str = "#contacto"
    cta_secondary_text: str = "Conocer mi Historia"
    cta_secondary_link: str = "#sobre-mi"
    hero_image_url: str = "https://images.pexels.com/photos/32145232/pexels-photo-32145232.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    keywords: List[str] = ["PNL", "AGILE", "BI", "NEUROCOACHING™"]
    # Styles
    bg_color: str = "#0A0F14"
    text_color: str = "#FFFFFF"
    accent_color: str = "#6A4C93"
    badge_bg_color: str = "rgba(255,255,255,0.1)"
    badge_text_color: str = "#FF8C42"
    font_headline: str = "Playfair Display"
    font_body: str = "Manrope"
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AboutSection(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="about")
    # Content
    section_title: str = "Mi Historia"
    subtitle: str = "Del Ejecutivo Corporativo al Mentor Transformador"
    content: str = """Durante casi dos décadas, me oculté tras una armadura técnica. Construí procesos, diseñé estructuras y busqué la perfección. Pero a mis 54 años, bajo la frecuencia del 9 (el Sabio) y la vibración maestra del 22 (el Constructor), he decidido soltar el apodo para reclamar mi nombre.

Hoy no me presento ante ti como un cargo o un título. Soy Noel Rivera, y mi firma es 922. Represento la unión sagrada entre la sabiduría que da el servicio y la determinación inquebrantable de materializar realidades.

Mi existencia no se trata de lo que digo, sino de lo que mis acciones logran en ti. No quiero enseñarte teorías; quiero ser el canal para que tu propia música comience a sonar con una potencia imparable."""
    image_url: str = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
    stats: List[Dict[str, str]] = [
        {"value": "18+", "label": "Años de Experiencia"},
        {"value": "PNL", "label": "Certificado"},
        {"value": "INVERSER", "label": "Mentor Partner"}
    ]
    # Timeline button
    timeline_button_text: str = "Ver mi trayectoria"
    timeline_button_enabled: bool = True
    # Styles
    bg_color: str = "#141B22"
    text_color: str = "#FFFFFF"
    subtitle_color: str = "#FF8C42"
    accent_color: str = "#6A4C93"
    stat_color: str = "#FF8C42"
    font_title: str = "Playfair Display"
    font_body: str = "Manrope"
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Section Styles for Services, Testimonials, Blog, Contact
class ServicesStyles(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="services_styles")
    bg_color: str = "#0F1419"
    text_color: str = "#FFFFFF"
    card_bg_color: str = "rgba(255,255,255,0.08)"
    card_border_color: str = "rgba(255,255,255,0.15)"
    accent_color: str = "#6A4C93"
    font_title: str = "Playfair Display"
    font_body: str = "Manrope"
    section_title: str = "Servicios & Programas"
    section_subtitle: str = "Qué hay para ti en Inverser SBS"
    section_description: str = "Integro competencias, habilidades y experiencia para darte asesoría técnica y estratégica empresarial."
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TestimonialsStyles(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="testimonials_styles")
    bg_color: str = "#1A2B48"
    text_color: str = "#FFFFFF"
    card_bg_color: str = "rgba(255,255,255,0.08)"
    card_border_color: str = "rgba(255,255,255,0.15)"
    accent_color: str = "#FF8C42"
    star_color: str = "#FF8C42"
    font_title: str = "Playfair Display"
    font_body: str = "Manrope"
    section_title: str = "Lo que dicen mis clientes"
    section_subtitle: str = "Testimonios"
    section_description: str = "Historias reales de transformación y evolución sostenida."
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogStyles(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="blog_styles")
    bg_color: str = "#0F1419"
    text_color: str = "#FFFFFF"
    card_bg_color: str = "rgba(255,255,255,0.08)"
    card_border_color: str = "rgba(255,255,255,0.15)"
    accent_color: str = "#6A4C93"
    category_bg_color: str = "rgba(106,76,147,0.8)"
    font_title: str = "Playfair Display"
    font_body: str = "Manrope"
    section_title: str = "Artículos & Insights"
    section_subtitle: str = "Blog & Recursos"
    section_description: str = "Reflexiones sobre liderazgo, transformación y evolución empresarial."
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactStyles(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default="contact_styles")
    bg_color: str = "#141B22"
    text_color: str = "#FFFFFF"
    form_bg_color: str = "rgba(255,255,255,0.08)"
    input_bg_color: str = "rgba(255,255,255,0.05)"
    input_border_color: str = "rgba(255,255,255,0.1)"
    button_bg_color: str = "#FF8C42"
    button_text_color: str = "#0F1419"
    accent_color: str = "#6A4C93"
    font_title: str = "Playfair Display"
    font_body: str = "Manrope"
    section_title: str = "Inicia tu Transformación"
    section_subtitle: str = "Contacto"
    section_description: str = "¿Listo para dar el primer paso hacia tu evolución sostenida? Completa el formulario y me pondré en contacto contigo."
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    subtitle: str
    description: str
    icon: str = "Sparkles"
    color: str = "#6A4C93"
    features: List[str] = []
    cta_text: str = "Saber más"
    cta_link: str = "#contacto"
    # Layout configuration
    order: int = 0
    layout_size: str = "small"  # small, medium, large, featured
    col_span: int = 1  # 1 or 2
    row_span: int = 1  # 1 or 2
    image_url: Optional[str] = None
    show_image: bool = False
    is_active: bool = True
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ServiceCreate(BaseModel):
    title: str
    subtitle: str
    description: str
    icon: str = "Sparkles"
    color: str = "#6A4C93"
    features: List[str] = []
    cta_text: str = "Saber más"
    cta_link: str = "#contacto"
    order: int = 0
    layout_size: str = "small"
    col_span: int = 1
    row_span: int = 1
    image_url: Optional[str] = None
    show_image: bool = False
    is_active: bool = True

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: str
    company: str = ""
    content: str
    avatar_url: Optional[str] = None
    rating: int = 5
    is_active: bool = True
    is_approved: bool = False  # Requires admin approval
    order: int = 0
    email: Optional[str] = None  # For follow-up
    source: str = "admin"  # "admin" or "public"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TestimonialCreate(BaseModel):
    name: str
    role: str
    company: str = ""
    content: str
    avatar_url: Optional[str] = None
    rating: int = 5
    is_active: bool = True
    is_approved: bool = False
    order: int = 0
    email: Optional[str] = None
    source: str = "admin"

# Public testimonial submission (from public form)
class TestimonialPublicSubmit(BaseModel):
    name: str
    role: str
    company: str = ""
    content: str
    rating: int = 5
    email: Optional[str] = None

class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    excerpt: str
    content: str
    cover_image: str
    category: str = "General"
    tags: List[str] = []
    author: str = "Noel Rivera"
    is_published: bool = False
    views: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPostCreate(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str
    cover_image: str
    category: str = "General"
    tags: List[str] = []
    author: str = "Noel Rivera"
    is_published: bool = False

class Contact(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str = ""
    company: str = ""
    message: str
    service_interest: str = ""
    status: str = "new"  # new, contacted, converted, archived
    notes: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    company: str = ""
    message: str
    service_interest: str = ""

# Menu Item Model
class MenuItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    label: str
    link: str
    icon: Optional[str] = None
    is_external: bool = False  # Opens in new tab if true
    is_active: bool = True
    order: int = 0
    parent_id: Optional[str] = None  # For submenus
    menu_location: str = "header"  # header, footer, mobile
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class MenuItemCreate(BaseModel):
    label: str
    link: str
    icon: Optional[str] = None
    is_external: bool = False
    is_active: bool = True
    order: int = 0
    parent_id: Optional[str] = None
    menu_location: str = "header"

# Timeline Event Model
class TimelineEvent(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    subtitle: str = ""
    description: str
    year: str  # Could be "2005" or "2005-2010"
    image_url: Optional[str] = None
    icon: str = "Briefcase"
    color: str = "#6A4C93"
    is_active: bool = True
    order: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TimelineEventCreate(BaseModel):
    title: str
    subtitle: str = ""
    description: str
    year: str
    image_url: Optional[str] = None
    icon: str = "Briefcase"
    color: str = "#6A4C93"
    is_active: bool = True
    order: int = 0

class Analytics(BaseModel):
    model_config = ConfigDict(extra="ignore")
    total_contacts: int = 0
    new_contacts: int = 0
    contacted: int = 0
    converted: int = 0
    total_blog_views: int = 0
    total_services: int = 0
    total_testimonials: int = 0

# Widget HTML Model
class HtmlWidget(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    location: str = "footer"  # header, footer, sidebar, before_contact, etc.
    html_content: str
    is_active: bool = True
    order: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class HtmlWidgetCreate(BaseModel):
    name: str
    location: str = "footer"
    html_content: str
    is_active: bool = True
    order: int = 0

class ContactStatusUpdate(BaseModel):
    status: str
    notes: str = ""

# ==================== HELPER FUNCTIONS ====================

def serialize_datetime(obj: dict) -> dict:
    """Convert datetime objects to ISO strings for MongoDB storage"""
    for key, value in obj.items():
        if isinstance(value, datetime):
            obj[key] = value.isoformat()
    return obj

def deserialize_datetime(obj: dict, fields: List[str]) -> dict:
    """Convert ISO strings back to datetime objects"""
    for field in fields:
        if field in obj and isinstance(obj[field], str):
            try:
                obj[field] = datetime.fromisoformat(obj[field])
            except:
                pass
    return obj

# ==================== PUBLIC ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "Noel Rivera API - Agile Business Coach"}

# Site Settings (Public - Read Only)
@api_router.get("/settings", response_model=SiteSettings)
async def get_settings():
    settings = await db.site_settings.find_one({"id": "main"}, {"_id": 0})
    if not settings:
        default_settings = SiteSettings()
        doc = serialize_datetime(default_settings.model_dump())
        await db.site_settings.insert_one(doc)
        return default_settings
    return deserialize_datetime(settings, ["updated_at"])

# Hero Section (Public - Read Only)
@api_router.get("/hero", response_model=HeroSection)
async def get_hero():
    hero = await db.hero_section.find_one({"id": "hero"}, {"_id": 0})
    if not hero:
        default_hero = HeroSection()
        doc = serialize_datetime(default_hero.model_dump())
        await db.hero_section.insert_one(doc)
        return default_hero
    return deserialize_datetime(hero, ["updated_at"])

# About Section (Public - Read Only)
@api_router.get("/about", response_model=AboutSection)
async def get_about():
    about = await db.about_section.find_one({"id": "about"}, {"_id": 0})
    if not about:
        default_about = AboutSection()
        doc = serialize_datetime(default_about.model_dump())
        await db.about_section.insert_one(doc)
        return default_about
    return deserialize_datetime(about, ["updated_at"])

# Section Styles (Public - Read Only)
@api_router.get("/styles/services", response_model=ServicesStyles)
async def get_services_styles():
    styles = await db.services_styles.find_one({"id": "services_styles"}, {"_id": 0})
    if not styles:
        default_styles = ServicesStyles()
        doc = serialize_datetime(default_styles.model_dump())
        await db.services_styles.insert_one(doc)
        return default_styles
    return deserialize_datetime(styles, ["updated_at"])

@api_router.get("/styles/testimonials", response_model=TestimonialsStyles)
async def get_testimonials_styles():
    styles = await db.testimonials_styles.find_one({"id": "testimonials_styles"}, {"_id": 0})
    if not styles:
        default_styles = TestimonialsStyles()
        doc = serialize_datetime(default_styles.model_dump())
        await db.testimonials_styles.insert_one(doc)
        return default_styles
    return deserialize_datetime(styles, ["updated_at"])

@api_router.get("/styles/blog", response_model=BlogStyles)
async def get_blog_styles():
    styles = await db.blog_styles.find_one({"id": "blog_styles"}, {"_id": 0})
    if not styles:
        default_styles = BlogStyles()
        doc = serialize_datetime(default_styles.model_dump())
        await db.blog_styles.insert_one(doc)
        return default_styles
    return deserialize_datetime(styles, ["updated_at"])

@api_router.get("/styles/contact", response_model=ContactStyles)
async def get_contact_styles():
    styles = await db.contact_styles.find_one({"id": "contact_styles"}, {"_id": 0})
    if not styles:
        default_styles = ContactStyles()
        doc = serialize_datetime(default_styles.model_dump())
        await db.contact_styles.insert_one(doc)
        return default_styles
    return deserialize_datetime(styles, ["updated_at"])

# Services (Public - Read Only)
@api_router.get("/services", response_model=List[Service])
async def get_services():
    services = await db.services.find({"is_active": True}, {"_id": 0}).sort("order", 1).to_list(100)
    if not services:
        # Create default services
        default_services = [
            Service(
                id="cert-neurocoaching",
                title="Certificación Neurocoaching",
                subtitle="Mentor Program",
                description="Te acompañamos en un viaje de crecimiento profundo. Nuestra certificación te guía paso a paso para que desarrolles tu máximo potencial, transformes tu vida y eleves tu impacto en los demás.",
                icon="Brain",
                color="#6A4C93",
                features=["Desarrollo de potencial", "Transformación personal", "Impacto en otros", "Ingresos recurrentes"],
                order=0
            ),
            Service(
                id="mentor-partner",
                title="Mentor & Partner Program",
                subtitle="Para Coaches",
                description="¿Ya eres Coach? Transforma tu experiencia en ingresos recurrentes y expande tu alcance como mentor dentro de un ecosistema innovador con todas las herramientas y soporte.",
                icon="Handshake",
                color="#1A2B48",
                features=["Plataforma completa", "Infraestructura tech", "Soporte continuo", "Escalabilidad"],
                order=1
            ),
            Service(
                id="iprofesional",
                title="iProfesional",
                subtitle="Directorio SBS",
                description="Tu espacio, tu marca, tu impacto. El Directorio Profesional SBS no es solo un listado, es un ecosistema donde te conectas, te posicionas y potencias tu marca.",
                icon="Briefcase",
                color="#FF8C42",
                features=["Posicionamiento", "Networking global", "Herramientas ágiles", "Visibilidad"],
                order=2
            ),
            Service(
                id="inverser-experience",
                title="InverSer Experience",
                subtitle="Tu Ecosistema Digital",
                description="Lleva tu práctica de Coaching o Mentoring al siguiente nivel con tu propio ecosistema digital. Te brindamos consultoría, tecnología y licencias para crear tu plataforma.",
                icon="Sparkles",
                color="#43AA8B",
                features=["Consultoría experta", "Tecnología propia", "Tu marca", "Metodología probada"],
                order=3
            )
        ]
        for service in default_services:
            doc = serialize_datetime(service.model_dump())
            await db.services.insert_one(doc)
        return default_services
    return [deserialize_datetime(s, ["updated_at"]) for s in services]

# Testimonials (Public - Read Only)
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    # Only show active AND approved testimonials
    testimonials = await db.testimonials.find(
        {"is_active": True, "is_approved": True}, 
        {"_id": 0}
    ).sort("order", 1).to_list(100)
    if not testimonials:
        # Create default testimonials (auto-approved)
        default_testimonials = [
            Testimonial(
                id="test-1",
                name="María González",
                role="CEO",
                company="TechStart Solutions",
                content="El acompañamiento de Noel transformó completamente mi visión del liderazgo. Su metodología de Neurocoaching me permitió desbloquear patrones que limitaban mi crecimiento empresarial.",
                rating=5,
                order=0,
                is_approved=True,
                source="admin"
            ),
            Testimonial(
                id="test-2",
                name="Carlos Mendoza",
                role="Director de Operaciones",
                company="Innovate Corp",
                content="La combinación de experiencia corporativa y herramientas de coaching que ofrece Noel es única. Logré implementar metodologías ágiles que triplicaron la productividad de mi equipo.",
                rating=5,
                order=1,
                is_approved=True,
                source="admin"
            ),
            Testimonial(
                id="test-3",
                name="Ana Martínez",
                role="Coach Certificada",
                company="Mentor Academy",
                content="Gracias al programa de certificación, pude convertir mi pasión por ayudar a otros en un negocio rentable. El ecosistema de Inverser me dio todas las herramientas que necesitaba.",
                rating=5,
                order=2,
                is_approved=True,
                source="admin"
            )
        ]
        for testimonial in default_testimonials:
            doc = serialize_datetime(testimonial.model_dump())
            await db.testimonials.insert_one(doc)
        return default_testimonials
    return [deserialize_datetime(t, ["created_at"]) for t in testimonials]

# Public testimonial submission endpoint
@api_router.post("/testimonials/submit")
async def submit_public_testimonial(testimonial: TestimonialPublicSubmit):
    """Public endpoint for submitting testimonials - requires admin approval"""
    new_testimonial = Testimonial(
        name=testimonial.name,
        role=testimonial.role,
        company=testimonial.company,
        content=testimonial.content,
        rating=testimonial.rating,
        email=testimonial.email,
        is_active=True,
        is_approved=False,  # Requires admin approval
        source="public",
        order=999  # Will be at the end until admin reorders
    )
    doc = serialize_datetime(new_testimonial.model_dump())
    await db.testimonials.insert_one(doc)
    return {
        "success": True,
        "message": "Gracias por tu testimonio. Será revisado y publicado pronto.",
        "id": new_testimonial.id
    }

# Public testimonial submission with photo upload
@api_router.post("/testimonials/submit-with-photo")
async def submit_testimonial_with_photo(
    name: str = Form(...),
    role: str = Form(...),
    content: str = Form(...),
    rating: int = Form(5),
    company: str = Form(""),
    email: str = Form(""),
    photo: Optional[UploadFile] = File(None)
):
    """Public endpoint for submitting testimonials with photo"""
    avatar_url = None
    
    # Handle photo upload if provided
    if photo:
        file_ext = Path(photo.filename).suffix.lower()
        if file_ext in ALLOWED_EXTENSIONS:
            unique_id = str(uuid.uuid4())[:8]
            safe_filename = f"testimonial_{unique_id}{file_ext}"
            file_path = UPLOADS_DIR / safe_filename
            
            content_bytes = await photo.read()
            if len(content_bytes) <= MAX_FILE_SIZE:
                with open(file_path, "wb") as f:
                    f.write(content_bytes)
                avatar_url = f"/uploads/{safe_filename}"
    
    new_testimonial = Testimonial(
        name=name,
        role=role,
        company=company,
        content=content,
        rating=rating,
        email=email if email else None,
        avatar_url=avatar_url,
        is_active=True,
        is_approved=False,
        source="public",
        order=999
    )
    doc = serialize_datetime(new_testimonial.model_dump())
    await db.testimonials.insert_one(doc)
    return {
        "success": True,
        "message": "Gracias por tu testimonio. Será revisado y publicado pronto.",
        "id": new_testimonial.id
    }

# Blog Posts (Public - Read Only, only published)
@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    posts = await db.blog_posts.find({"is_published": True}, {"_id": 0}).sort("created_at", -1).to_list(100)
    if not posts:
        # Create default blog posts
        default_posts = [
            BlogPost(
                id="post-1",
                title="La Transformación del Liderazgo en la Era Digital",
                slug="transformacion-liderazgo-era-digital",
                excerpt="Descubre cómo los líderes modernos están adaptando sus habilidades para navegar en un mundo empresarial cada vez más ágil y tecnológico.",
                content="El liderazgo ya no es lo que era hace una década. En la era digital, los líderes deben combinar inteligencia emocional con pensamiento ágil...",
                cover_image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
                category="Liderazgo",
                tags=["liderazgo", "digital", "transformación"],
                is_published=True
            ),
            BlogPost(
                id="post-2",
                title="Neurocoaching: La Ciencia detrás del Cambio",
                slug="neurocoaching-ciencia-cambio",
                excerpt="Explora cómo las neurociencias están revolucionando las metodologías de coaching y desarrollo personal.",
                content="El Neurocoaching combina los últimos avances en neurociencias con técnicas probadas de coaching para crear transformaciones duraderas...",
                cover_image="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
                category="Neurocoaching",
                tags=["neurocoaching", "neurociencia", "desarrollo personal"],
                is_published=True
            ),
            BlogPost(
                id="post-3",
                title="Metodologías Ágiles para el Éxito Empresarial",
                slug="metodologias-agiles-exito-empresarial",
                excerpt="Aprende a implementar frameworks ágiles que transformarán la manera en que tu empresa opera y crece.",
                content="Las metodologías ágiles han dejado de ser exclusivas del desarrollo de software. Hoy, empresas de todos los sectores las adoptan...",
                cover_image="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
                category="Agile",
                tags=["agile", "scrum", "productividad"],
                is_published=True
            )
        ]
        for post in default_posts:
            doc = serialize_datetime(post.model_dump())
            await db.blog_posts.insert_one(doc)
        return default_posts
    return [deserialize_datetime(p, ["created_at", "updated_at"]) for p in posts]

@api_router.get("/blog/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    post = await db.blog_posts.find_one({"slug": slug, "is_published": True}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Artículo no encontrado")
    # Increment views
    await db.blog_posts.update_one({"slug": slug}, {"$inc": {"views": 1}})
    return deserialize_datetime(post, ["created_at", "updated_at"])

# Contact Form (Public - Create Only)
@api_router.post("/contact", response_model=Contact)
async def create_contact(contact: ContactCreate):
    contact_obj = Contact(**contact.model_dump())
    doc = serialize_datetime(contact_obj.model_dump())
    await db.contacts.insert_one(doc)
    return contact_obj

# ==================== ADMIN ROUTES ====================

# Admin: Update Site Settings
@api_router.put("/admin/settings", response_model=SiteSettings)
async def update_settings(settings: SiteSettings, username: str = Depends(verify_admin)):
    settings.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(settings.model_dump())
    await db.site_settings.update_one({"id": "main"}, {"$set": doc}, upsert=True)
    return settings

# Admin: Update Hero Section
@api_router.put("/admin/hero", response_model=HeroSection)
async def update_hero(hero: HeroSection, username: str = Depends(verify_admin)):
    hero.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(hero.model_dump())
    await db.hero_section.update_one({"id": "hero"}, {"$set": doc}, upsert=True)
    return hero

# Admin: Update About Section
@api_router.put("/admin/about", response_model=AboutSection)
async def update_about(about: AboutSection, username: str = Depends(verify_admin)):
    about.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(about.model_dump())
    await db.about_section.update_one({"id": "about"}, {"$set": doc}, upsert=True)
    return about

# Admin: Section Styles
@api_router.put("/admin/styles/services", response_model=ServicesStyles)
async def update_services_styles(styles: ServicesStyles, username: str = Depends(verify_admin)):
    styles.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(styles.model_dump())
    await db.services_styles.update_one({"id": "services_styles"}, {"$set": doc}, upsert=True)
    return styles

@api_router.put("/admin/styles/testimonials", response_model=TestimonialsStyles)
async def update_testimonials_styles(styles: TestimonialsStyles, username: str = Depends(verify_admin)):
    styles.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(styles.model_dump())
    await db.testimonials_styles.update_one({"id": "testimonials_styles"}, {"$set": doc}, upsert=True)
    return styles

@api_router.put("/admin/styles/blog", response_model=BlogStyles)
async def update_blog_styles(styles: BlogStyles, username: str = Depends(verify_admin)):
    styles.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(styles.model_dump())
    await db.blog_styles.update_one({"id": "blog_styles"}, {"$set": doc}, upsert=True)
    return styles

@api_router.put("/admin/styles/contact", response_model=ContactStyles)
async def update_contact_styles(styles: ContactStyles, username: str = Depends(verify_admin)):
    styles.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(styles.model_dump())
    await db.contact_styles.update_one({"id": "contact_styles"}, {"$set": doc}, upsert=True)
    return styles

# Admin: Services CRUD
@api_router.get("/admin/services", response_model=List[Service])
async def admin_get_services(username: str = Depends(verify_admin)):
    services = await db.services.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return [deserialize_datetime(s, ["updated_at"]) for s in services]

@api_router.post("/admin/services", response_model=Service)
async def admin_create_service(service: ServiceCreate, username: str = Depends(verify_admin)):
    service_obj = Service(**service.model_dump())
    doc = serialize_datetime(service_obj.model_dump())
    await db.services.insert_one(doc)
    return service_obj

@api_router.put("/admin/services/{service_id}", response_model=Service)
async def admin_update_service(service_id: str, service: ServiceCreate, username: str = Depends(verify_admin)):
    service_obj = Service(id=service_id, **service.model_dump())
    service_obj.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(service_obj.model_dump())
    result = await db.services.update_one({"id": service_id}, {"$set": doc})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return service_obj

@api_router.delete("/admin/services/{service_id}")
async def admin_delete_service(service_id: str, username: str = Depends(verify_admin)):
    result = await db.services.delete_one({"id": service_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return {"message": "Servicio eliminado"}

# Admin: Testimonials CRUD
@api_router.get("/admin/testimonials", response_model=List[Testimonial])
async def admin_get_testimonials(username: str = Depends(verify_admin)):
    # Get ALL testimonials (including pending approval)
    testimonials = await db.testimonials.find({}, {"_id": 0}).sort([("is_approved", 1), ("order", 1)]).to_list(100)
    return [deserialize_datetime(t, ["created_at"]) for t in testimonials]

@api_router.get("/admin/testimonials/pending")
async def admin_get_pending_testimonials(username: str = Depends(verify_admin)):
    """Get only pending (not approved) testimonials"""
    testimonials = await db.testimonials.find({"is_approved": False}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return [deserialize_datetime(t, ["created_at"]) for t in testimonials]

@api_router.post("/admin/testimonials", response_model=Testimonial)
async def admin_create_testimonial(testimonial: TestimonialCreate, username: str = Depends(verify_admin)):
    testimonial_obj = Testimonial(**testimonial.model_dump())
    testimonial_obj.is_approved = True  # Admin-created testimonials are auto-approved
    testimonial_obj.source = "admin"
    doc = serialize_datetime(testimonial_obj.model_dump())
    await db.testimonials.insert_one(doc)
    return testimonial_obj

@api_router.put("/admin/testimonials/{testimonial_id}", response_model=Testimonial)
async def admin_update_testimonial(testimonial_id: str, testimonial: TestimonialCreate, username: str = Depends(verify_admin)):
    testimonial_obj = Testimonial(id=testimonial_id, **testimonial.model_dump())
    doc = serialize_datetime(testimonial_obj.model_dump())
    result = await db.testimonials.update_one({"id": testimonial_id}, {"$set": doc})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Testimonio no encontrado")
    return testimonial_obj

@api_router.put("/admin/testimonials/{testimonial_id}/approve")
async def admin_approve_testimonial(testimonial_id: str, username: str = Depends(verify_admin)):
    """Approve a pending testimonial"""
    result = await db.testimonials.update_one(
        {"id": testimonial_id},
        {"$set": {"is_approved": True}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Testimonio no encontrado")
    return {"message": "Testimonio aprobado"}

@api_router.put("/admin/testimonials/{testimonial_id}/reject")
async def admin_reject_testimonial(testimonial_id: str, username: str = Depends(verify_admin)):
    """Reject (delete) a pending testimonial"""
    result = await db.testimonials.delete_one({"id": testimonial_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Testimonio no encontrado")
    return {"message": "Testimonio rechazado"}

@api_router.delete("/admin/testimonials/{testimonial_id}")
async def admin_delete_testimonial(testimonial_id: str, username: str = Depends(verify_admin)):
    result = await db.testimonials.delete_one({"id": testimonial_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Testimonio no encontrado")
    return {"message": "Testimonio eliminado"}

# Admin: Blog Posts CRUD
@api_router.get("/admin/blog", response_model=List[BlogPost])
async def admin_get_blog_posts(username: str = Depends(verify_admin)):
    posts = await db.blog_posts.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return [deserialize_datetime(p, ["created_at", "updated_at"]) for p in posts]

@api_router.post("/admin/blog", response_model=BlogPost)
async def admin_create_blog_post(post: BlogPostCreate, username: str = Depends(verify_admin)):
    post_obj = BlogPost(**post.model_dump())
    doc = serialize_datetime(post_obj.model_dump())
    await db.blog_posts.insert_one(doc)
    return post_obj

@api_router.put("/admin/blog/{post_id}", response_model=BlogPost)
async def admin_update_blog_post(post_id: str, post: BlogPostCreate, username: str = Depends(verify_admin)):
    post_obj = BlogPost(id=post_id, **post.model_dump())
    post_obj.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(post_obj.model_dump())
    result = await db.blog_posts.update_one({"id": post_id}, {"$set": doc})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Artículo no encontrado")
    return post_obj

@api_router.delete("/admin/blog/{post_id}")
async def admin_delete_blog_post(post_id: str, username: str = Depends(verify_admin)):
    result = await db.blog_posts.delete_one({"id": post_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Artículo no encontrado")
    return {"message": "Artículo eliminado"}

# Admin: Contacts Management
@api_router.get("/admin/contacts", response_model=List[Contact])
async def admin_get_contacts(username: str = Depends(verify_admin)):
    contacts = await db.contacts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return [deserialize_datetime(c, ["created_at"]) for c in contacts]

@api_router.put("/admin/contacts/{contact_id}/status")
async def admin_update_contact_status(contact_id: str, data: ContactStatusUpdate, username: str = Depends(verify_admin)):
    if data.status not in ["new", "contacted", "converted", "archived"]:
        raise HTTPException(status_code=400, detail="Estado inválido")
    result = await db.contacts.update_one(
        {"id": contact_id}, 
        {"$set": {"status": data.status, "notes": data.notes}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Contacto no encontrado")
    return {"message": "Estado actualizado"}

@api_router.delete("/admin/contacts/{contact_id}")
async def admin_delete_contact(contact_id: str, username: str = Depends(verify_admin)):
    result = await db.contacts.delete_one({"id": contact_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contacto no encontrado")
    return {"message": "Contacto eliminado"}

# Admin: Analytics Dashboard
@api_router.get("/admin/analytics", response_model=Analytics)
async def admin_get_analytics(username: str = Depends(verify_admin)):
    total_contacts = await db.contacts.count_documents({})
    new_contacts = await db.contacts.count_documents({"status": "new"})
    contacted = await db.contacts.count_documents({"status": "contacted"})
    converted = await db.contacts.count_documents({"status": "converted"})
    total_services = await db.services.count_documents({"is_active": True})
    total_testimonials = await db.testimonials.count_documents({"is_active": True})
    
    # Sum all blog views
    pipeline = [{"$group": {"_id": None, "total": {"$sum": "$views"}}}]
    blog_views_result = await db.blog_posts.aggregate(pipeline).to_list(1)
    total_blog_views = blog_views_result[0]["total"] if blog_views_result else 0
    
    return Analytics(
        total_contacts=total_contacts,
        new_contacts=new_contacts,
        contacted=contacted,
        converted=converted,
        total_blog_views=total_blog_views,
        total_services=total_services,
        total_testimonials=total_testimonials
    )

# ==================== MENU MANAGEMENT ====================

# Public: Get menu items by location
@api_router.get("/menu")
async def get_menu(location: str = "header"):
    items = await db.menu_items.find(
        {"is_active": True, "menu_location": location}, 
        {"_id": 0}
    ).sort("order", 1).to_list(50)
    
    if not items and location == "header":
        # Create default menu items
        default_items = [
            MenuItem(id="menu-1", label="Inicio", link="#hero", order=0, menu_location="header"),
            MenuItem(id="menu-2", label="Sobre Mí", link="#sobre-mi", order=1, menu_location="header"),
            MenuItem(id="menu-3", label="Servicios", link="#servicios", order=2, menu_location="header"),
            MenuItem(id="menu-4", label="Testimonios", link="#testimonios", order=3, menu_location="header"),
            MenuItem(id="menu-5", label="Blog", link="/blog", order=4, menu_location="header"),
            MenuItem(id="menu-6", label="Contacto", link="#contacto", order=5, menu_location="header"),
        ]
        for item in default_items:
            doc = serialize_datetime(item.model_dump())
            await db.menu_items.insert_one(doc)
        return default_items
    
    return [deserialize_datetime(item, ["created_at"]) for item in items]

# Admin: Menu CRUD
@api_router.get("/admin/menu", response_model=List[MenuItem])
async def admin_get_menu(location: Optional[str] = None, username: str = Depends(verify_admin)):
    query = {}
    if location:
        query["menu_location"] = location
    items = await db.menu_items.find(query, {"_id": 0}).sort([("menu_location", 1), ("order", 1)]).to_list(100)
    return [deserialize_datetime(item, ["created_at"]) for item in items]

@api_router.post("/admin/menu", response_model=MenuItem)
async def admin_create_menu_item(item: MenuItemCreate, username: str = Depends(verify_admin)):
    menu_item = MenuItem(**item.model_dump())
    doc = serialize_datetime(menu_item.model_dump())
    await db.menu_items.insert_one(doc)
    return menu_item

@api_router.put("/admin/menu/{item_id}", response_model=MenuItem)
async def admin_update_menu_item(item_id: str, item: MenuItemCreate, username: str = Depends(verify_admin)):
    menu_item = MenuItem(id=item_id, **item.model_dump())
    doc = serialize_datetime(menu_item.model_dump())
    result = await db.menu_items.update_one({"id": item_id}, {"$set": doc})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Item de menú no encontrado")
    return menu_item

@api_router.delete("/admin/menu/{item_id}")
async def admin_delete_menu_item(item_id: str, username: str = Depends(verify_admin)):
    result = await db.menu_items.delete_one({"id": item_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Item de menú no encontrado")
    return {"message": "Item eliminado"}

# ==================== TIMELINE ====================

# Public: Get timeline events
@api_router.get("/timeline", response_model=List[TimelineEvent])
async def get_timeline():
    events = await db.timeline_events.find({"is_active": True}, {"_id": 0}).sort("order", 1).to_list(100)
    if not events:
        # Create default timeline events
        default_events = [
            TimelineEvent(
                id="timeline-1",
                title="Inicio de Carrera Corporativa",
                subtitle="Primeros pasos en el mundo empresarial",
                description="Comencé mi trayectoria en el sector corporativo, desarrollando habilidades técnicas y de gestión que serían la base de mi carrera.",
                year="2006",
                icon="Briefcase",
                color="#6A4C93",
                order=0
            ),
            TimelineEvent(
                id="timeline-2",
                title="Certificación en PNL",
                subtitle="Transformación personal y profesional",
                description="Obtuve mi certificación en Programación Neurolingüística, lo que marcó un punto de inflexión en mi enfoque hacia el desarrollo humano.",
                year="2012",
                icon="Brain",
                color="#FF8C42",
                order=1
            ),
            TimelineEvent(
                id="timeline-3",
                title="Fundación de Metodología Ágil",
                subtitle="Innovación en gestión empresarial",
                description="Desarrollé e implementé metodologías ágiles en múltiples organizaciones, transformando la forma de trabajar de equipos enteros.",
                year="2016",
                icon="Rocket",
                color="#43AA8B",
                order=2
            ),
            TimelineEvent(
                id="timeline-4",
                title="Neurocoaching y Mentoría",
                subtitle="El nacimiento de INVERSER",
                description="Integré todas mis experiencias para crear un sistema único de coaching que combina neurociencia, agilidad y desarrollo personal.",
                year="2020",
                icon="Sparkles",
                color="#6A4C93",
                order=3
            ),
            TimelineEvent(
                id="timeline-5",
                title="Expansión Internacional",
                subtitle="Alianza con INVERSER SBS LLC (USA)",
                description="Establecí alianzas estratégicas para llevar mi metodología a nivel internacional, impactando vidas en múltiples países.",
                year="2024",
                icon="Globe",
                color="#FF8C42",
                order=4
            )
        ]
        for event in default_events:
            doc = serialize_datetime(event.model_dump())
            await db.timeline_events.insert_one(doc)
        return default_events
    return [deserialize_datetime(e, ["created_at"]) for e in events]

# Admin: Timeline CRUD
@api_router.get("/admin/timeline", response_model=List[TimelineEvent])
async def admin_get_timeline(username: str = Depends(verify_admin)):
    events = await db.timeline_events.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return [deserialize_datetime(e, ["created_at"]) for e in events]

@api_router.post("/admin/timeline", response_model=TimelineEvent)
async def admin_create_timeline_event(event: TimelineEventCreate, username: str = Depends(verify_admin)):
    event_obj = TimelineEvent(**event.model_dump())
    doc = serialize_datetime(event_obj.model_dump())
    await db.timeline_events.insert_one(doc)
    return event_obj

@api_router.put("/admin/timeline/{event_id}", response_model=TimelineEvent)
async def admin_update_timeline_event(event_id: str, event: TimelineEventCreate, username: str = Depends(verify_admin)):
    event_obj = TimelineEvent(id=event_id, **event.model_dump())
    doc = serialize_datetime(event_obj.model_dump())
    result = await db.timeline_events.update_one({"id": event_id}, {"$set": doc})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Evento no encontrado")
    return event_obj

@api_router.delete("/admin/timeline/{event_id}")
async def admin_delete_timeline_event(event_id: str, username: str = Depends(verify_admin)):
    result = await db.timeline_events.delete_one({"id": event_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Evento no encontrado")
    return {"message": "Evento eliminado"}

# Admin: Auth Check
@api_router.get("/admin/auth-check")
async def admin_auth_check(username: str = Depends(verify_admin)):
    return {"authenticated": True, "username": username}

# ==================== HTML WIDGETS ====================

# Public: Get active widgets by location
@api_router.get("/widgets")
async def get_widgets(location: Optional[str] = None):
    query = {"is_active": True}
    if location:
        query["location"] = location
    widgets = await db.html_widgets.find(query, {"_id": 0}).sort("order", 1).to_list(100)
    return [deserialize_datetime(w, ["created_at", "updated_at"]) for w in widgets]

# Admin: Widget CRUD
@api_router.get("/admin/widgets", response_model=List[HtmlWidget])
async def admin_get_widgets(username: str = Depends(verify_admin)):
    widgets = await db.html_widgets.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return [deserialize_datetime(w, ["created_at", "updated_at"]) for w in widgets]

@api_router.post("/admin/widgets", response_model=HtmlWidget)
async def admin_create_widget(widget: HtmlWidgetCreate, username: str = Depends(verify_admin)):
    widget_obj = HtmlWidget(**widget.model_dump())
    doc = serialize_datetime(widget_obj.model_dump())
    await db.html_widgets.insert_one(doc)
    return widget_obj

@api_router.put("/admin/widgets/{widget_id}", response_model=HtmlWidget)
async def admin_update_widget(widget_id: str, widget: HtmlWidgetCreate, username: str = Depends(verify_admin)):
    widget_obj = HtmlWidget(id=widget_id, **widget.model_dump())
    widget_obj.updated_at = datetime.now(timezone.utc)
    doc = serialize_datetime(widget_obj.model_dump())
    result = await db.html_widgets.update_one({"id": widget_id}, {"$set": doc})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Widget no encontrado")
    return widget_obj

@api_router.delete("/admin/widgets/{widget_id}")
async def admin_delete_widget(widget_id: str, username: str = Depends(verify_admin)):
    result = await db.html_widgets.delete_one({"id": widget_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Widget no encontrado")
    return {"message": "Widget eliminado"}

# ==================== FILE UPLOAD ====================

# Uploads directory - /var/www/html/uploads in production, /app/frontend/public/uploads in dev
UPLOADS_DIR = Path(os.environ.get("UPLOADS_DIR", "/app/frontend/public/uploads"))
if not UPLOADS_DIR.exists():
    # Try production path
    UPLOADS_DIR = Path("/var/www/html/uploads")
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB

@api_router.post("/admin/upload")
async def upload_file(file: UploadFile = File(...), username: str = Depends(verify_admin)):
    # Validate file extension
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400, 
            detail=f"Formato no permitido. Formatos válidos: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    # Generate unique filename
    unique_id = str(uuid.uuid4())[:8]
    safe_filename = f"{unique_id}_{file.filename.replace(' ', '_')}"
    file_path = UPLOADS_DIR / safe_filename
    
    # Save file
    try:
        content = await file.read()
        if len(content) > MAX_FILE_SIZE:
            raise HTTPException(status_code=400, detail="El archivo excede el tamaño máximo de 10MB")
        
        with open(file_path, "wb") as f:
            f.write(content)
        
        # Return the public URL path
        return {
            "success": True,
            "filename": safe_filename,
            "url": f"/uploads/{safe_filename}",
            "size": len(content)
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al guardar el archivo: {str(e)}")

@api_router.get("/admin/uploads")
async def list_uploads(username: str = Depends(verify_admin)):
    """List all uploaded files"""
    files = []
    if UPLOADS_DIR.exists():
        for file_path in UPLOADS_DIR.iterdir():
            if file_path.is_file():
                files.append({
                    "filename": file_path.name,
                    "url": f"/uploads/{file_path.name}",
                    "size": file_path.stat().st_size
                })
    return {"files": files}

@api_router.delete("/admin/uploads/{filename}")
async def delete_upload(filename: str, username: str = Depends(verify_admin)):
    """Delete an uploaded file"""
    file_path = UPLOADS_DIR / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Archivo no encontrado")
    
    try:
        file_path.unlink()
        return {"message": "Archivo eliminado"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al eliminar: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
