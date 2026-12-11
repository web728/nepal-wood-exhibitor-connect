import test from 'node:test';import assert from 'node:assert/strict';import {total,pending,clean} from '../lib/rules.mjs';import {hash,verify} from '../lib/auth.mjs';test('shell no extras ready',()=>assert.deepEqual(pending({type:'Shell',r:clean({fascia:'ABC',extraChoice:'no',powerChoice:'no',brandChoice:'no',agree:true})}),[]));test('bare requires design and power',()=>assert.ok(pending({type:'Bare',r:{}}).includes('Design submission')));test('price',()=>assert.equal(total({extras:[2],build:1,show:2,generator:1}),25500));test('negative rejected',()=>assert.throws(()=>clean({show:-1})));test('no extras clears old order',()=>assert.equal(total(clean({extraChoice:'no',extras:[4]})),0));test('password',()=>{const h=hash('example');assert.ok(verify('example',h));assert.ok(!verify('wrong',h))});

import {pending as readiness} from '../lib/rules.mjs';
import {test as check} from 'node:test';
import assert2 from 'node:assert/strict';
check('email-only onboarding flags missing profile and stall',()=>{const p=readiness({email:'demo@example.com',type:'Shell',r:{}});assert2.ok(p.includes('Company details'));assert2.ok(p.includes('Stall allocation'))});
