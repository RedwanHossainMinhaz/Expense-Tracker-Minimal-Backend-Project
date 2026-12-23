import dns from 'node:dns';
import mongoose from 'mongoose';

// Use public DNS servers so the Atlas SRV lookup works
dns.setServers(['8.8.8.8', '1.1.1.1']);

export default async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
}