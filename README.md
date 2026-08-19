# Planes de Justicia

Aplicación web para consultar la productividad por Plan de Justicia del
IMSS Bienestar y descargar gráficas e informes.

La versión pública es un sitio estático React + Vite ubicado en
`productividad-por-plan-de-justicia/`. Cada push a `main` ejecuta el workflow
de GitHub Actions y publica el resultado en GitHub Pages.

## Desarrollo local

```bash
cd productividad-por-plan-de-justicia
npm install
npm run dev
```

## Despliegue

El workflow `.github/workflows/deploy-pages.yml` construye y despliega el
sitio automáticamente desde la rama `main`. En la configuración del
repositorio, **Settings > Pages > Source** debe estar establecido en
**GitHub Actions**.
