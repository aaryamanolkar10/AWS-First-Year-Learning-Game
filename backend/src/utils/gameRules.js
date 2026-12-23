// All game numbers live here so the team can change them easily
export const MAX_HEARTS = 5;
export const HEART_REFILL_MS = 4 * 60 * 60 * 1000; // 1 heart every 4 hours
export const XP_PER_CORRECT = 10;
export const XP_LEVEL_BONUS = 20;
export const PASS_PERCENT = 70;

export function refillHearts(user, now = Date.now()) {
  if (user.hearts >= MAX_HEARTS) return;
  const gained = Math.floor((now - user.heartsUpdatedAt.getTime()) / HEART_REFILL_MS);
  if (gained < 1) return;
  user.hearts = Math.min(MAX_HEARTS, user.hearts + gained);
  user.heartsUpdatedAt = new Date(user.heartsUpdatedAt.getTime() + gained * HEART_REFILL_MS);
}

export function loseHeart(user) {
  // start the refill timer when the first heart is lost
  if (user.hearts >= MAX_HEARTS) user.heartsUpdatedAt = new Date();
  user.hearts = Math.max(0, user.hearts - 1);
}

export function isCompleted(user, order) {
  return user.completed.some((c) => c.order === order);
}

export function isUnlocked(user, order) {
  return order === 1 || isCompleted(user, order - 1);
}

export function awardBadges(user, percent) {
  const add = (badge) => {
    if (!user.badges.includes(badge)) user.badges.push(badge);
  };
  if (user.completed.length >= 1) add('First Steps');
  if (user.completed.length >= 5) add('Cloud Explorer');
  if (percent === 100) add('Perfect Score');
}

export function publicUser(user) {
  const { name, studentId, xp, hearts, badges, completed } = user;
  return { name, studentId, xp, hearts, badges, completed };
}
