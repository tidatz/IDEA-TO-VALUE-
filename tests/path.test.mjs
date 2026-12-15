import test from 'node:test'
import assert from 'node:assert/strict'
import {plan,snapshot,restore} from '../lib/path.mjs'
import {score} from '../lib/engine.mjs'
test('guest recovery retains evidence but never financial or paid access records',()=>{
 const raw=snapshot({model:{attempts:[1],enrollments:[{program:'7'},{program:'90'}],evidence:[1],projects:[],money:[123456],roles:['admin']},attempt:[2],idx:0,day:4,program:'7',drafts:{a:'text'}})
 assert.equal(restore(raw).day,4);assert.equal(restore(raw).enrollments.length,1);assert.equal(restore(raw).drafts.a,'text');assert.doesNotMatch(raw,/123456|admin/);assert.throws(()=>restore('{}'))
})
test('distinct priorities produce distinct actions and ties avoid false strengths',()=>{
 const a=Array(12).fill(3);assert.equal(plan(score(a).scores).strength,null)
 assert.equal(new Set(a.map((_,i)=>plan(score(a.with(i,1)).scores).action)).size,12)
})
test('seven unique foundation lessons',async()=>{const {curriculum}=await import('../lib/curriculum.mjs');for(const k of ['lesson','action','evidence'])assert.equal(new Set(curriculum['7'].map(x=>x[k])).size,7)})
