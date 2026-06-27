import "dotenv/config";
import path from "path";
import Fastify from "fastify";
import fastifyMultipart from "@fastify/multipart";
import fastifyStatic from "@fastify/static";
import { extractText } from "./pdfParser";
import { analyzeResume } from "./analyzer";

const server = Fastify({ logger: true });

server.register(fastifyStatic, {
  root: path.join(__dirname, "..", "public"),
});

server.register(fastifyMultipart, {
  limits: { fileSize: 5 * 1024 * 1024 },
});

server.post("/analyze", async (request, reply) => {
  const file = await request.file();

  if (!file) {
    return reply.status(400).send({ error: "No file uploaded." });
  }

  if (file.mimetype !== "application/pdf" && !file.filename.endsWith(".pdf")) {
    return reply.status(400).send({ error: "Only PDF files are accepted." });
  }

  const buffer = await file.toBuffer();
  const text = await extractText(buffer);
  const result = await analyzeResume(text);

  return result;
});

server.setErrorHandler((error, _request, reply) => {
  server.log.error(error);
  const statusCode = (error as { statusCode?: number }).statusCode ?? 500;
  const message = error instanceof Error ? error.message : "Internal server error.";
  reply.status(statusCode).send({ error: message });
});

const port = Number(process.env.PORT) || 3000;

server.listen({ port, host: "0.0.0.0" }, (err) => {
  if (err) {
    server.log.error(err);
    process.exit(1);
  }
});
