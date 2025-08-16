import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  es: {
    translation: {
      search_placeholder: "Buscar skins (ej. 'AK-47 Redline')",
      best_price: "Mejor precio",
      results: "Resultados",
      filters: "Filtros",
      exterior: "Exterior",
      stattrak: "StatTrak",
      currency: "Moneda",
      market: "Marketplace",
      sort_by: "Ordenar por",
      price: "Precio",
      name: "Nombre",
      no_results: "Sin resultados"
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'es',
  fallbackLng: 'es',
  interpolation: { escapeValue: false }
});

export default i18n;
