import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    studentId: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true },

    xp: { type: Number, default: 0 },
    hearts: { type: Number, default: 5 },
    heartsUpdatedAt: { type: Date, default: Date.now },
    badges: { type: [String], default: [] },

    completed: [
      { _id: false, order: Number, bestScore: Number, completedAt: Date },
    ],

    // the level the student is playing right now
    attempt: {
      order: Number,
      answered: [String],
      correct: Number,
    },
  },
  // stops two simultaneous requests from both awarding XP
  { timestamps: true, optimisticConcurrency: true }
);

export default mongoose.model('User', userSchema);
