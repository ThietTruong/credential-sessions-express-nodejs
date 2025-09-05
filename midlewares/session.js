import session from 'express-session';
import { RedisStore } from 'connect-redis';
import redis from 'redis';
import 'dotenv/config';

// Initialize Redis client
const redisClient = redis.createClient({
  url: process.env.REDIS_URL, // optional; falls back to defaults if not set
});
redisClient.connect().catch(console.error);

// Initialize store
const store = new RedisStore({
  client: redisClient,
  prefix: 'session-based-auth:',
});

// Export a ready-to-use session middleware
export const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false,
  saveUninitialized: false,
  store,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 1000 * 60 * 30,
  },
});
