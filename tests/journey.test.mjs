import test from 'node:test'
import assert from 'node:assert/strict'
import {branch,nextTask,scenarios} from '../lib/journey.mjs'
test('risk takes priority over skills and routes to a different follow-up',()=>{
 const a=Array(12).fill(3)
 assert.deepEqual([branch(a),branch(a.with(7,1)),branch(a.with(5,1))],[2,1,0])
 for(const [,choices,actions] of scenarios)assert.equal(choices.length,actions.length)
})
test('resume a draft; skip submitted days and count each day once',()=>{
 const list=[{id:'a',day:1},{id:'b',day:1}]
 assert.equal(nextTask(7,list,[],4).day,4)
 assert.deepEqual(nextTask(7,list,[],1),{day:2,count:1,revision:false})
 assert.equal(nextTask(7,list,[{evidence_id:'b',status:'revise'}],4).day,1)
})
