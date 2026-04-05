import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Public API calls
export const fetchSettings = () => api.get('/settings');
export const fetchHero = () => api.get('/hero');
export const fetchAbout = () => api.get('/about');
export const fetchServices = () => api.get('/services');
export const fetchTestimonials = () => api.get('/testimonials');
export const fetchBlogPosts = () => api.get('/blog');
export const fetchBlogPost = (slug) => api.get(`/blog/${slug}`);
export const submitContact = (data) => api.post('/contact', data);

// Section Styles (Public)
export const fetchServicesStyles = () => api.get('/styles/services');
export const fetchTestimonialsStyles = () => api.get('/styles/testimonials');
export const fetchBlogStyles = () => api.get('/styles/blog');
export const fetchContactStyles = () => api.get('/styles/contact');

// Admin API calls (with Basic Auth)
const getAdminConfig = (username, password) => ({
  auth: { username, password }
});

export const adminAuthCheck = (username, password) => 
  api.get('/admin/auth-check', getAdminConfig(username, password));

export const adminGetAnalytics = (username, password) => 
  api.get('/admin/analytics', getAdminConfig(username, password));

export const adminUpdateSettings = (data, username, password) => 
  api.put('/admin/settings', data, getAdminConfig(username, password));

export const adminUpdateHero = (data, username, password) => 
  api.put('/admin/hero', data, getAdminConfig(username, password));

export const adminUpdateAbout = (data, username, password) => 
  api.put('/admin/about', data, getAdminConfig(username, password));

// Section Styles Admin
export const adminUpdateServicesStyles = (data, username, password) => 
  api.put('/admin/styles/services', data, getAdminConfig(username, password));

export const adminUpdateTestimonialsStyles = (data, username, password) => 
  api.put('/admin/styles/testimonials', data, getAdminConfig(username, password));

export const adminUpdateBlogStyles = (data, username, password) => 
  api.put('/admin/styles/blog', data, getAdminConfig(username, password));

export const adminUpdateContactStyles = (data, username, password) => 
  api.put('/admin/styles/contact', data, getAdminConfig(username, password));

// Services Admin
export const adminGetServices = (username, password) => 
  api.get('/admin/services', getAdminConfig(username, password));

export const adminCreateService = (data, username, password) => 
  api.post('/admin/services', data, getAdminConfig(username, password));

export const adminUpdateService = (id, data, username, password) => 
  api.put(`/admin/services/${id}`, data, getAdminConfig(username, password));

export const adminDeleteService = (id, username, password) => 
  api.delete(`/admin/services/${id}`, getAdminConfig(username, password));

// Testimonials Admin
export const adminGetTestimonials = (username, password) => 
  api.get('/admin/testimonials', getAdminConfig(username, password));

export const adminGetPendingTestimonials = (username, password) => 
  api.get('/admin/testimonials/pending', getAdminConfig(username, password));

export const adminCreateTestimonial = (data, username, password) => 
  api.post('/admin/testimonials', data, getAdminConfig(username, password));

export const adminUpdateTestimonial = (id, data, username, password) => 
  api.put(`/admin/testimonials/${id}`, data, getAdminConfig(username, password));

export const adminApproveTestimonial = (id, username, password) => 
  api.put(`/admin/testimonials/${id}/approve`, {}, getAdminConfig(username, password));

export const adminRejectTestimonial = (id, username, password) => 
  api.put(`/admin/testimonials/${id}/reject`, {}, getAdminConfig(username, password));

export const adminDeleteTestimonial = (id, username, password) => 
  api.delete(`/admin/testimonials/${id}`, getAdminConfig(username, password));

// Public Testimonial Submission
export const submitTestimonial = (data) => 
  api.post('/testimonials/submit', data);

export const submitTestimonialWithPhoto = async (formData) => {
  return api.post('/testimonials/submit-with-photo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};

// Blog Admin
export const adminGetBlogPosts = (username, password) => 
  api.get('/admin/blog', getAdminConfig(username, password));

export const adminCreateBlogPost = (data, username, password) => 
  api.post('/admin/blog', data, getAdminConfig(username, password));

export const adminUpdateBlogPost = (id, data, username, password) => 
  api.put(`/admin/blog/${id}`, data, getAdminConfig(username, password));

export const adminDeleteBlogPost = (id, username, password) => 
  api.delete(`/admin/blog/${id}`, getAdminConfig(username, password));

// Contacts Admin
export const adminGetContacts = (username, password) => 
  api.get('/admin/contacts', getAdminConfig(username, password));

export const adminUpdateContactStatus = (id, data, username, password) => 
  api.put(`/admin/contacts/${id}/status`, data, getAdminConfig(username, password));

export const adminDeleteContact = (id, username, password) => 
  api.delete(`/admin/contacts/${id}`, getAdminConfig(username, password));

// HTML Widgets
export const fetchWidgets = (location = null) => 
  api.get('/widgets', { params: location ? { location } : {} });

export const adminGetWidgets = (username, password) => 
  api.get('/admin/widgets', getAdminConfig(username, password));

export const adminCreateWidget = (data, username, password) => 
  api.post('/admin/widgets', data, getAdminConfig(username, password));

export const adminUpdateWidget = (id, data, username, password) => 
  api.put(`/admin/widgets/${id}`, data, getAdminConfig(username, password));

export const adminDeleteWidget = (id, username, password) => 
  api.delete(`/admin/widgets/${id}`, getAdminConfig(username, password));

// File Upload
export const adminUploadFile = async (file, username, password) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/admin/upload', formData, {
    ...getAdminConfig(username, password),
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const adminGetUploads = (username, password) => 
  api.get('/admin/uploads', getAdminConfig(username, password));

export const adminDeleteUpload = (filename, username, password) => 
  api.delete(`/admin/uploads/${filename}`, getAdminConfig(username, password));

// Menu Management
export const fetchMenu = (location = 'header') => 
  api.get('/menu', { params: { location } });

export const adminGetMenu = (username, password, location = null) => 
  api.get('/admin/menu', { 
    ...getAdminConfig(username, password),
    params: location ? { location } : {}
  });

export const adminCreateMenuItem = (data, username, password) => 
  api.post('/admin/menu', data, getAdminConfig(username, password));

export const adminUpdateMenuItem = (id, data, username, password) => 
  api.put(`/admin/menu/${id}`, data, getAdminConfig(username, password));

export const adminDeleteMenuItem = (id, username, password) => 
  api.delete(`/admin/menu/${id}`, getAdminConfig(username, password));

// Timeline
export const fetchTimeline = () => api.get('/timeline');

export const adminGetTimeline = (username, password) => 
  api.get('/admin/timeline', getAdminConfig(username, password));

export const adminCreateTimelineEvent = (data, username, password) => 
  api.post('/admin/timeline', data, getAdminConfig(username, password));

export const adminUpdateTimelineEvent = (id, data, username, password) => 
  api.put(`/admin/timeline/${id}`, data, getAdminConfig(username, password));

export const adminDeleteTimelineEvent = (id, username, password) => 
  api.delete(`/admin/timeline/${id}`, getAdminConfig(username, password));

export default api;
