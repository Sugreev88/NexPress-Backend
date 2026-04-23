import IORedis from "ioredis";

const { REDIS_HOST, REDIS_PASSWORD, REDIS_PORT } = process.env;

export const redis = new IORedis({
  host: REDIS_HOST,
  port: REDIS_PORT,
  password: REDIS_PASSWORD,
  username: "default",
  maxRetriesPerRequest: null,
});

redis.on("connect", () => console.log("✅ Redis connected"));
redis.on("error", (err) => console.error("❌ Redis error", err));
