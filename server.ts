import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json());

  // API routes
  app.post("/api/scan", (req, res) => {
    // Simulate scan
    setTimeout(() => {
        res.json({ success: true, message: "Varredura concluída: Nenhum malware detectado." });
    }, 2000);
  });
  
  app.post("/api/clean", (req, res) => {
    // Simulate cleaning
    setTimeout(() => {
        res.json({ success: true, message: "Limpeza concluída: 150MB liberados." });
    }, 2000);
  });

  app.post("/api/repair", (req, res) => {
    // Simulate repair
    setTimeout(() => {
        res.json({ success: true, message: "Vírus de atalho removidos com sucesso." });
    }, 2000);
  });

  app.post("/api/clean-temp", (req, res) => {
    // Simulate cleaning temp
    setTimeout(() => {
        res.json({ success: true, message: "Pasta 'temp' limpa com sucesso." });
    }, 1500);
  });
  
  app.post("/api/clean-percent-temp", (req, res) => {
    // Simulate cleaning %temp%
    setTimeout(() => {
        res.json({ success: true, message: "Pasta '%temp%' limpa com sucesso." });
    }, 1500);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
