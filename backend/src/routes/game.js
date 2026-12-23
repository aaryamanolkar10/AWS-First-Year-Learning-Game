import { Router } from 'express';
import Level from '../models/Level.js';
import { auth } from '../middleware/auth.js';
import * as rules from '../utils/gameRules.js';

const router = Router();
router.use(auth); // every route below needs login

// Profile: XP, hearts, badges, progress
router.get('/me', async (req, res) => {
  await req.user.save(); // keeps refilled hearts
  res.json(rules.publicUser(req.user));
});

// Learning path: every level with locked / completed flags
router.get('/levels', async (req, res) => {
  const levels = await Level.find().sort('order').select('order title');
  res.json(
    levels.map((l) => ({
      order: l.order,
      title: l.title,
      unlocked: rules.isUnlocked(req.user, l.order),
      completed: rules.isCompleted(req.user, l.order),
    }))
  );
});

// Start (or restart) a level and get its questions
router.post('/levels/:order/start', async (req, res) => {
  const level = await Level.findOne({ order: Number(req.params.order) || 0 });
  if (!level) return res.status(404).json({ message: 'Level not found' });
  if (!rules.isUnlocked(req.user, level.order)) {
    return res.status(403).json({ message: 'Level is locked' });
  }
  if (req.user.hearts < 1) return res.status(403).json({ message: 'No hearts left' });

  req.user.attempt = { order: level.order, answered: [], correct: 0 };
  await req.user.save();

  res.json({
    title: level.title,
    hearts: req.user.hearts,
    questions: level.questions.map((q) => ({ id: q._id, text: q.text, options: q.options })),
  });
});

// Answer one question. Scoring happens here, never in the browser
router.post('/answer', async (req, res) => {
  const user = req.user;
  const { questionId, choice } = req.body ?? {};
  if (!user.attempt?.order) return res.status(400).json({ message: 'Start a level first' });
  if (user.hearts < 1) return res.status(403).json({ message: 'No hearts left' });

  const level = await Level.findOne({ order: user.attempt.order });
  const question = level?.questions.find((q) => String(q._id) === String(questionId));
  if (!question) return res.status(404).json({ message: 'Question not found' });
  if (user.attempt.answered.includes(String(questionId))) {
    return res.status(409).json({ message: 'Question already answered' });
  }

  const correct = choice === question.answerIndex;
  user.attempt.answered.push(String(questionId));
  if (correct) {
    user.attempt.correct += 1;
    // XP only the first time, so replaying a level cannot farm points
    if (!rules.isCompleted(user, level.order)) user.xp += rules.XP_PER_CORRECT;
  } else {
    rules.loseHeart(user);
  }

  let result = null;
  if (user.attempt.answered.length === level.questions.length) {
    const percent = Math.round((user.attempt.correct / level.questions.length) * 100);
    const passed = percent >= rules.PASS_PERCENT;
    if (passed) {
      const done = user.completed.find((c) => c.order === level.order);
      if (done) {
        done.bestScore = Math.max(done.bestScore, percent);
      } else {
        user.completed.push({ order: level.order, bestScore: percent, completedAt: new Date() });
        user.xp += rules.XP_LEVEL_BONUS;
      }
      rules.awardBadges(user, percent);
    }
    result = { percent, passed };
    user.attempt = undefined;
  }

  await user.save();
  res.json({
    correct,
    correctIndex: question.answerIndex,
    explanation: question.explanation,
    hearts: user.hearts,
    xp: user.xp,
    result, // null until the last question
  });
});

// For the certificate developer
router.get('/certificate', async (req, res) => {
  const total = await Level.countDocuments();
  const done = req.user.completed;
  if (total === 0 || done.length < total) {
    return res.status(403).json({ message: 'Complete all levels first', done: done.length, total });
  }
  res.json({
    name: req.user.name,
    studentId: req.user.studentId,
    xp: req.user.xp,
    averageScore: Math.round(done.reduce((s, c) => s + c.bestScore, 0) / done.length),
    completedAt: new Date(Math.max(...done.map((c) => c.completedAt.getTime()))),
  });
});

export default router;
