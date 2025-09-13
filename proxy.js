import express from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use((req, res, next) => {
  console.log(`➡️  ${req.method} ${req.url}`);
  next();
});

app.use(
  "/api",
  createProxyMiddleware({
    target: "[API_URL]",
    changeOrigin: true,
    pathRewrite: {
      "^/api": "",
    },
    onProxyReq: (proxyReq, req, res) => {
      console.log(`🔁 Proxying: ${req.method} ${req.originalUrl}`);
    },
    onProxyRes: (proxyRes, req, res) => {
      console.log(
        `✅ Response: ${proxyRes.statusCode} for ${req.method} ${req.originalUrl}`
      );
    },
    onError(err, req, res) {
      console.error("❌ Proxy error:", err.message);
      res.status(500).send("Erro no proxy");
    },
  })
);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Proxy rodando em http://localhost:${PORT}`);
});
