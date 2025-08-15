const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para parsear JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
// Ruta principal
app.get('/', (req, res) => {
    res.render('index');
});
app.get('/inicio', (req, res) => {
  res.render('inicio'); // puedes pasar variables también
});

app.get('/anexos_tecnicos', (req, res) => {
  res.render('anexos_tecnicos'); // puedes pasar variables también
});

// Rutas para el login (por ahora solo respuestas de prueba)
app.post('/api/login', (req, res) => {
    const { nit, password } = req.body;
    console.log('Intento de login:', { nit, password });
    
    // Aquí irá la lógica de autenticación
    res.json({ 
        success: true, 
        message: 'Login exitoso (prueba)', 
        data: { nit } 
    });
});

app.post('/api/register', (req, res) => {
    const { nit, razonSocial, responsable, email, password } = req.body;
    console.log('Intento de registro:', { nit, razonSocial, responsable, email });
    
    // Aquí irá la lógica de registro
    res.json({ 
        success: true, 
        message: 'Registro exitoso (prueba)', 
        data: { nit, razonSocial } 
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});