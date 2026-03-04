const nodeHttp = require('http'); 

const port = 3000;
const users = [
  { id: 123, name: "Budi (Node)" },
  { id: 456, name: "Sari (Node)" }
];

const server = nodeHttp.createServer((req, res) => {
  const start = performance.now(); 
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const method = req.method;

  res.setHeader('Content-Type', 'application/json');

  if (path === '/products' && method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify([{ id: 1, name: "Laptop" }, { id: 2, name: "Mouse" }]));
  }

  if (path.startsWith('/users/')) {
    const parts = path.split('/');
    const userId = parseInt(parts[2]);
    const user = users.find(u => u.id === userId);
    
    if (user) {
      res.writeHead(200);
      return res.end(JSON.stringify(user));
    } else {
      res.writeHead(404);
      return res.end(JSON.stringify({ error: "User not found" }));
    }
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: "Not Found" }));

  const duration = (performance.now() - start).toFixed(4);
  console.log(`[Node.js] ${method} ${path} - ${duration}ms`);
});

server.listen(port, () => {
  console.log(`Server Node.js berjalan di http://localhost:${port}`);
});