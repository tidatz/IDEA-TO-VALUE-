import test from 'node:test';
import assert from 'node:assert/strict';
import {summarizeEvidenceReviews} from '../lib/evidence-reviews.mjs';

test('only reviews for the exact submission are visible',()=>{
 const b={evidence_id:'other',status:'approved',feedback:'Unrelated feedback'};
 assert.deepEqual(summarizeEvidenceReviews('first',[b]),{status:'pending',entries:[]});
});

test('learner receives revision feedback',()=>{
 const r={evidence_id:'first',status:'revise',feedback:'Add one measured result.'};
 assert.deepEqual(summarizeEvidenceReviews('first',[r]),{status:'revise',entries:[r]});
});

test('approval remains consistent with day progress and feedback order is stable',()=>{
 const a={id:'a',evidence_id:'first',status:'approved',created_at:'2026-12-15T10:00:00Z'};
 const b={id:'b',evidence_id:'first',status:'revise',created_at:'2026-12-15T12:00:00Z'};
 assert.deepEqual(summarizeEvidenceReviews('first',[a,b]),{status:'approved',entries:[b,a]});
 assert.deepEqual(summarizeEvidenceReviews('first',[b,a]),{status:'approved',entries:[b,a]});
});
