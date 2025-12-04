import Redis from "ioredis";

export const RedisClient = new Redis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  password: process.env.REDIS_PASSWORD,
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});
RedisClient.on("connect", () => console.log("✅ Conectado a Redis"));
RedisClient.on("ready", () => console.log("✅ Redis listo para comandos"));
RedisClient.on("error", (err) => console.error("Redis error:", err));
RedisClient.on("close", () => console.warn("⚠️ Conexión Redis cerrada"));
RedisClient.on("reconnecting", (delay) =>
  console.log(`🔄 Intentando reconectar a Redis en ${delay}ms`)
);
