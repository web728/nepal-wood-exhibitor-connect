import {test} from 'node:test';import assert from 'node:assert/strict';import {reportRows,reportSheets,reportTypes} from '../lib/reports.mjs';
const rows=[{company:'=test',type:'Shell',stall:'A1',r:{fascia:'ABC',extraChoice:'yes',extras:[2],powerChoice:'no'}},{company:'Bare',type:'Bare',stall:'B1',r:{build:2,show:3,generator:1,branding:[1]}}];
test('master contains every individual report',()=>assert.equal(reportSheets('master',rows).length,reportTypes.length-1));
test('power costs and generator',()=>assert.equal(reportRows('power',rows)[2].at(-1),30500));
test('furniture quantities and cost',()=>assert.equal(reportRows('furniture',rows)[1].at(-1),1000));
test('scheme filters',()=>{assert.equal(reportRows('fascia',rows).length,2);assert.equal(reportRows('design',rows)[1][0],'Bare')});
test('empty reports retain headers and columns align',()=>{for(const [key] of reportTypes.slice(1)){assert.equal(reportRows(key,[]).length,1);const [h,...data]=reportRows(key,rows);for(const r of data)assert.equal(r.length,h.length)}});
