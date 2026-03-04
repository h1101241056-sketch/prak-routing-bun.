const server = Bun.serve({
  port: 3001, 
  async fetch(request: Request) {
    // Middleware Sederhana (Log & Timer) 
    const start = performance.now(); 
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // Data Statis Latihan Mandiri
    const products = [
      { id: 1, name: "Laptop" },
      { id: 2, name: "Mouse" }
    ];

    const users = [
      { id: 123, name: "Budi" },
      { id: 456, name: "Sari" }
    ];

    // Routing Logic ---
    // Halaman Utama
    if (path === "/" && method === "GET") {
      return new Response("<h1>Halaman Utama (Bun)</h1>", {
        headers: { "Content-Type": "text/html" }
      });
    }

    // Rute GET /products (JSON)
    if (path === "/products" && method === "GET") {
      return Response.json(products);
    }

    // Rute POST /products (Simulasi Sukses)
    if (path === "/products" && method === "POST") {
      return Response.json({ message: "Produk berhasil ditambahkan!" }, { status: 201 });
    }

    // Rute Dinamis GET /users/:id
    if (path.startsWith("/users/")) {
      const parts = path.split("/"); 
      const userId = parseInt(parts[2]);
      
      const user = users.find(u => u.id === userId);
      
      if (user) {
        return Response.json(user);
      } else {
        return Response.json({ error: "User tidak ditemukan" }, { status: 404 });
      }
    }

    //Akhir Middleware
    const end = performance.now();
    const duration = (end - start).toFixed(4);
    console.log(`[${new Date().toLocaleTimeString()}] ${method} ${path} - Selesai dalam ${duration}ms`);

    return new Response("Not Found", { status: 404 });
  },
});

console.log(`Server Bun berjalan di http://localhost:${server.port}`);