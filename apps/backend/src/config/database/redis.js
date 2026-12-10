import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL,
  socket: { reconnectStrategy: (retries) =>
      Math.min(retries * 500, 5000),
  },
});

redisClient.on("error", (error) => {
   console.error("Redis Error:", error.message);
});

export const connectRedis = async () => {
  if (redisClient.isOpen) return;

  await redisClient.connect();
  console.log("Redis: Connected");
};

export const disconnectRedis = async () => {
  if (!redisClient.isOpen) return;

  await redisClient.quit();
  console.log("Redis: Disconnected");
};

export default redisClient;
