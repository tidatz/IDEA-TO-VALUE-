import assert from 'node:assert/strict';
import test from 'node:test';
import {clearSubmittedDraft,evidenceDraftKey,setEvidenceDraft} from '../lib/evidence-drafts.mjs';

test('unsent evidence stays with its learner, enrollment and day when switching programs', () => {
  const a = evidenceDraftKey('alice','90-day',18);
  const b = evidenceDraftKey('alice','7-day',1);
  const c = evidenceDraftKey('alice','90-day',19);
  const d = evidenceDraftKey('another-learner','90-day',18);
  const start = setEvidenceDraft({},a,'Evidence for day 18');
  for (const key of [b,c,d]) assert.equal(start[key],undefined);
  let next = setEvidenceDraft(start,b,'Evidence for the 7-day program');
  next = setEvidenceDraft(next,c,'Evidence for day 19');
  assert.equal(next[a],'Evidence for day 18');
  assert.deepEqual(clearSubmittedDraft(next,a,next[a]),{[b]:next[b],[c]:next[c]});
  assert.equal(setEvidenceDraft(next,null,'unattached'),next);
});

test('an older save does not discard a newer draft', () => {
  const key=evidenceDraftKey('alice','90-day',18);
  const next=setEvidenceDraft({},key,'New evidence');
  assert.equal(clearSubmittedDraft(next,key,'Old evidence'),next);
  assert.deepEqual(clearSubmittedDraft(next,key,'New evidence'),{});
});
