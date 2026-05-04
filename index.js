```javascript
const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;
  const method = req.method;

  // Configurar headers CORS
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');

  // Rutas principales
  if (pathname === '/' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      mensaje: 'Bienvenido al servidor HTTP',
      rutas: [
        { path: '/', method: 'GET', descripcion: 'Página de inicio' },
        { path: '/api/usuarios', method: 'GET', descripcion: 'Obtener lista de usuarios' },
        { path: '/api/usuarios/:id', method: 'GET', descripcion: 'Obtener usuario por ID' },
        { path: '/api/saludo', method: 'GET', descripcion: 'Obtener un saludo personalizado' },
        { path: '/api/calcular', method: 'GET', descripcion: 'Calcular suma de dos números (parámetros: a, b)' },
        { path: '/api/status', method: 'GET', descripcion: 'Estado del servidor' }
      ]
    }, null, 2));
    return;
  }

  // Ruta: obtener lista de usuarios
  if (pathname === '/api/usuarios' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      usuarios: [
        { id: 1, nombre: 'Juan', email: 'juan@example.com' },
        { id: 2, nombre: 'María', email: 'maria@example.com' },
        { id: 3, nombre: 'Pedro', email: 'pedro@example.com' }
      ]
    }, null, 2));
    return;
  }

  // Ruta: obtener usuario por ID
  if (pathname.startsWith('/api/usuarios/') && method === 'GET') {
    const id = pathname.split('/')[3];
    const usuarios = [
      { id: 1, nombre: 'Juan', email: 'juan@example.com' },
      { id: 2, nombre: 'María', email: 'maria@example.com' },
      { id: 3, nombre: 'Pedro', email: 'pedro@example.com' }
    ];
    
    const usuario = usuarios.find(u => u.id === parseInt(id));
    
    if (usuario) {
      res.writeHead(200);
      res.end(JSON.stringify({ usuario }, null, 2));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Usuario no encontrado' }, null, 2));
    }
    return;
  }

  // Ruta: obtener saludo personalizado
  if (pathname === '/api/saludo' && method === 'GET') {
    const nombre = query.nombre || 'Visitante';
    res.writeHead(200);
    res.end(JSON.stringify({
      saludo: `¡Hola, ${nombre}! Bienvenido al servidor.`,
      hora: new Date().toLocaleString('es-ES')
    }, null, 2));
    return;
  }

  // Ruta: calcular suma
  if (pathname === '/api/calcular' && method === 'GET') {
    const a = parseFloat(query.a) || 0;
    const b = parseFloat(query.b) || 0;
    const suma = a + b;
    
    res.writeHead(200);
    res.end(JSON.stringify({
      operacion: 'suma',
      a: a,
      b: b,
      resultado: suma
    }, null, 2));
    return;
  }

  // Ruta: estado del servidor
  if (pathname === '/api/status' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      estado: 'activo',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memoria: {
        usado: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
      }
    }, null, 2));
    return;
  }

  // Ruta 404
  res.writeHead(404);
  res.end(JSON.stringify({
    error: 'Ruta no encontrada',
    path: pathname,
    metodo: method,
    mensaje: 'Visita / para ver las rutas disponibles'
  }, null, 2));
});

// Configurar puerto
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`\n🚀 Servidor HTTP ejecutándose en http://localhost:${PORT}`);
  console.log(`\n📋 Rutas disponibles:`);
  console.log(`   - GET  http://localhost:${PORT}/`);
  console.log(`   - GET  http://localhost:${PORT}/api/usuarios`);
  console.log(`   - GET  http://localhost:${PORT}/api/usuarios/1`);
  console.log(`   - GET  http://localhost:${PORT}/api/saludo?nombre=Juan`);
  console.log(`   - GET  http://localhost:${PORT}/api/calcular?a=5&b