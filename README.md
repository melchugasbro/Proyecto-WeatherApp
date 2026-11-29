# Weather App

Aplicación web en Node.js + Express que consulta el clima en tiempo real con la API de [Weatherstack](https://weatherstack.com/).

## Requisitos
- Node.js 18 o superior
- Una API key gratuita de Weatherstack

## Correr en tu computadora
1. Instala dependencias: `npm install`
2. Copia `.env.example` como `.env` y pon tu API key:
   ```
   WEATHERSTACK_KEY=tu_api_key_aqui
   ```
3. Inicia el servidor: `npm run dev` (o `npm start`)
4. Abre http://localhost:3000

## Estructura
```
src/app.js              Servidor Express y rutas
src/utils/forecast.js   Llamada asíncrona a Weatherstack y manejo de errores
templates/views         Páginas (Handlebars)
templates/partials      Encabezado, pie y <head> compartidos
public/css, public/js   Estilos y JavaScript del navegador
```

## Subir a GitHub
```
git init
git add .
git commit -m "Weather App inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/weather-app.git
git push -u origin main
```

## Desplegar en Render (gratis)
1. Entra a https://render.com con tu cuenta de GitHub.
2. New > Web Service > elige el repositorio `weather-app`.
3. Build Command: `npm install`  |  Start Command: `npm start`
4. En Environment agrega `WEATHERSTACK_KEY` con tu API key.
5. Create Web Service. Render te da una URL pública `https://...onrender.com`.

## Desplegar en Heroku (de pago, plan Eco/Basic)
```
heroku login
heroku create nombre-de-tu-app
heroku config:set WEATHERSTACK_KEY=tu_api_key_aqui
git push heroku main
heroku open
```
El archivo `Procfile` ya está incluido.
