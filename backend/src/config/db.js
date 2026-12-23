import dns from 'node:dns';
import mongoose from 'mongoose';

// use public DNS servers to look up the Atlas address
dns.setServers(['8.8.8.8', '1.1.1.1']);

export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
}