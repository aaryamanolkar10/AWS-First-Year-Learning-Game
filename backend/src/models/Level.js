import mongoose from 'mongoose';

const levelSchema = new mongoose.Schema({
  order: { type: Number, required: true, unique: true }, // 1, 2, 3...
  title: { type: String, required: true },
  questions: [
    {
      text: String,
      options: [String],
      answerIndex: Number, // never sent to the frontend before answering
      explanation: String,
    },
  ],
});

export default mongoose.model('Level', levelSchema);
