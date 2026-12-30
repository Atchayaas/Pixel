import test from 'node:test';import assert from 'node:assert/strict';import handler from '../api/contact.js';
function res(){return {statusCode:200,setHeader(){},status(n){this.statusCode=n;return this},json(v){this.body=v;return this}}}
test('rejects invalid contact data',async()=>{const r=res();await handler({method:'POST',body:{name:'A',email:'bad',message:'hello'}},r);assert.equal(r.statusCode,400)});
test('accepts valid demo request without claiming delivery',async()=>{const r=res();await handler({method:'POST',body:{name:'A',email:'a@example.com',message:'hello'}},r);assert.equal(r.statusCode,200);assert.match(r.body.message,/No email was sent/)});
test('rejects unsupported method',async()=>{const r=res();await handler({method:'GET'},r);assert.equal(r.statusCode,405)});
