const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

const siteData = {
  brand: 'NovaWeb Studio',
  year: new Date().getFullYear()
};

app.get('/', (req, res) => {
  res.render('pages/index', {
    title: 'Inicio',
    currentPage: 'home',
    siteData
  });
});

app.get('/services', (req, res) => {
  const services = [
    {
      title: 'Desarrollo Web',
      description: 'Creamos sitios modernos, rápidos y responsivos con buenas prácticas frontend.'
    },
    {
      title: 'Diseño UI/UX',
      description: 'Diseñamos interfaces limpias, intuitivas y centradas en la experiencia del usuario.'
    },
    {
      title: 'Soporte Técnico',
      description: 'Brindamos mantenimiento, mejoras y acompañamiento para tus proyectos digitales.'
    }
  ];

  res.render('pages/services', {
    title: 'Servicios',
    currentPage: 'services',
    siteData,
    services
  });
});

app.get('/about', (req, res) => {
  res.render('pages/about', {
    title: 'Nosotros',
    currentPage: 'about',
    siteData
  });
});

app.get('/contact', (req, res) => {
  res.render('pages/contact', {
    title: 'Contacto',
    currentPage: 'contact',
    siteData,
    success: false
  });
});

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  res.render('pages/contact', {
    title: 'Contacto',
    currentPage: 'contact',
    siteData,
    success: true,
    formData: { name, email, message }
  });
});

app.use((req, res) => {
  res.status(404).send('<h1>404 - Página no encontrada</h1>');
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});