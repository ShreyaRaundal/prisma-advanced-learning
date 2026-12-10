import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { envMode, port } from "@/lib/env.js";
import { errorMiddleware } from "@/middlewares/error.js";
import { rateLimiter } from "@/middlewares/rate-limiter.js";

const app = express();

// Express reads NODE_ENV by itself to decide how much of an error to show and
// whether to cache views: give it the mode worked out in the env file.
app.set("env", envMode);
app.set("view cache", envMode === "production");

app.use(morgan(envMode === "development" ? "dev" : "combined"));
app.use(helmet());
app.use(
  cors({
    // CORS_ORIGIN lists the sites allowed to call this API, separated by commas.
    origin: (process.env.CORS_ORIGIN || "http://localhost:5173")
      .split(",")
      .map((origin) => origin.trim()),
    credentials: true,
  }),
);
// Behind a reverse proxy or a load balancer every request seems to come from
// the proxy, so all visitors would share one limit. Tell Express how many
// proxies are in front of the app to make it read the real client address:
// app.set("trust proxy", 1);
app.use(rateLimiter());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

// your routes here

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.use(errorMiddleware);

const server = app.listen(port, (error) => {
  if (error) throw error;
  console.log(`Server is working on port ${port} in ${envMode} mode`);
});

// Hosting platforms end the app with SIGTERM, Ctrl+C sends SIGINT: finish the
// requests in progress, then exit.
let requestsInProgress = 0;
server.on("request", (req, res) => {
  requestsInProgress++;
  res.once("close", () => requestsInProgress--);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    server.close(() => process.exit(0));
    // Connections stay open for their clients to reuse, and browsers open
    // spare ones that never carry a request: close them all as soon as no
    // request is being answered, and stop waiting after 10 seconds.
    setInterval(() => {
      if (requestsInProgress === 0) server.closeAllConnections();
    }, 100);
    setTimeout(() => process.exit(1), 10_000);
  });
}
