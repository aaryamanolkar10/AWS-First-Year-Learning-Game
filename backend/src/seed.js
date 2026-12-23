// Run with: npm run seed  (replaces all levels, keeps students)
import mongoose from 'mongoose';
import Level from './models/Level.js';
import { connectDB } from './config/db.js';

const levels = [
  {
    order: 1,
    title: 'Cloud Basics',
    questions: [
      { text: 'What does AWS stand for?', options: ['Amazon Web Services', 'Automated Web System', 'Amazon Wide Storage'], answerIndex: 0, explanation: 'AWS is Amazon Web Services, Amazon\'s cloud platform.' },
      { text: 'What is a common benefit of cloud computing?', options: ['You must buy servers first', 'Pay for what you use', 'Works only offline'], answerIndex: 1, explanation: 'Cloud services are usually billed by usage.' },
    ],
  },
  {
    order: 2,
    title: 'Storage with S3',
    questions: [
      { text: 'What is Amazon S3 mainly used for?', options: ['Object storage', 'Sending SMS', 'Editing video'], answerIndex: 0, explanation: 'S3 stores files as objects.' },
      { text: 'What holds objects in S3?', options: ['Tables', 'Buckets', 'Instances'], answerIndex: 1, explanation: 'Every S3 object lives in a bucket.' },
    ],
  },
];

await connectDB();
await Level.deleteMany({});
await Level.insertMany(levels);
console.log(`Seeded ${levels.length} levels`);
await mongoose.disconnect();
