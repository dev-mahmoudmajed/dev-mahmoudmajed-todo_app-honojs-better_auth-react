import { Hono } from 'hono'
import { cors } from 'hono/cors'; // Import the CORS middleware



const app = new Hono()
// --- 🎯 THE FIX IS HERE ---
app.use(
  '/api/*', // Apply CORS only to routes starting with /api (optional, but good practice)
  cors({
    origin: 'http://localhost:5000', // <-- **Set this to your React app's origin**
    allowHeaders: ['X-Custom-Header', 'Upgrade-Insecure-Requests'], // Add any custom headers your client might send
    allowMethods: ['POST', 'GET', 'PUT', 'DELETE', 'OPTIONS'], // Include all methods your API uses
    // maxAge: 600, // Optional: cache the preflight response for 10 minutes
    // credentials: true, // Optional: if you need to send/receive cookies
  })
);
const router = app.get('/', (c) => {
  return c.text('Hello Hono!')
})
  .get('/api/people',(c)=>{
  return c.json([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
  ])

})
export type AppType = typeof router;
export default app
