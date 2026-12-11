import test from 'node:test';import assert from 'node:assert/strict';import {guide} from '../lib/guide.mjs';
test('manual topics and source labels present',()=>{assert.equal(guide.length,10);for(const [title,source,items] of guide){assert.ok(title&&source&&items.length)}});
test('hotel and freight contacts retained',()=>{const s=JSON.stringify(guide);for(const x of ['Royal Singhi','Barahi','Crystal Pashupati','Swift International','GSA Travels','Futurex Studio','Force majeure'.toLowerCase()])assert.ok(s.toLowerCase().includes(x.toLowerCase()),x)});
