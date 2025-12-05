/**
 * Configuration de l'API backend Django
 */

// URL de base du backend Django - peut être surchargée par les variables d'environnement
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Configuration par défaut pour les requêtes
export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 secondes
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
} as const;

// Endpoints de l'API
export const API_ENDPOINTS = {
  // Analyse
  ANALYZE: '/analyze/',
  ANALYSIS_STATUS: '/analysis/status/',
  ANALYSIS_RESULT: '/analysis/result/',
  
  // Optimisation
  OPTIMIZE: '/optimize/',
  OPTIMIZATION_STATUS: '/optimization/status/',
  OPTIMIZATION_RESULT: '/optimization/result/',
  
  // Pages
  PAGES: '/pages/',
  PAGE_DETAIL: (pageId: string | number) => `/pages/${pageId}/`,
  
  // Statistiques
  STATS: '/stats/',
} as const;

