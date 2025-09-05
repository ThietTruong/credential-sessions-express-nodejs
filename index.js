import express from 'express';
import { router } from './routers/index.js';
import { sessionMiddleware } from './midlewares/session.js';
import 'dotenv/config';
import { corsMiddleware } from './midlewares/cors.js';
const app = express();

// parse application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.options(/.*/, corsMiddleware);
// port
const port = process.env.PORT || 8000;

// Configure session middleware
app.use(sessionMiddleware);

// plug in all routes
app.use('/', router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
