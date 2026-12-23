import app from './app.js';
import { connectDB } from './config/db.js';

await connectDB();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
