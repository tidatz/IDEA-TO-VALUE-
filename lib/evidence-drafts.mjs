// Unsubmitted evidence stays in component memory, scoped to an enrollment and day.
export const evidenceDraftKey = (learnerId, enrollmentId, day) =>
  JSON.stringify([learnerId, enrollmentId, day]);

export function setEvidenceDraft(drafts, key, text) {
  if (key === null || (drafts[key] ?? '') === text) return drafts;
  if (text) return {...drafts, [key]: text};
  const next = {...drafts};
  delete next[key];
  return next;
}

export function clearSubmittedDraft(drafts, key, submittedText) {
  // An edit made while the save was pending should not be cleared.
  return drafts[key] === submittedText ? setEvidenceDraft(drafts, key, '') : drafts;
}
