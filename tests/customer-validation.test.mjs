import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizePhone, parseBill, validateCustomer } from '../lib/validation.js';

const valid = {name:'Asha', phone:'98765 43210', bill:'1200', area:'HSR', address:'12 Main Street', days:'Mon – Sat', plan:'Monthly', meal:'Lunch', status:'Active', note:''};

test('name is required, contains a letter, and counts visible characters', () => {
  for (const name of ['', '  ', '12345', '!!!', '😀'.repeat(26)]) assert.ok(validateCustomer({...valid, name}).name);
  for (const name of ['A'.repeat(50), 'A' + '😀'.repeat(26), 'श्री देवी', "O'Connor-Smith"]) assert.equal(validateCustomer({...valid, name}).name, undefined);
  assert.ok(validateCustomer({...valid, name:' A'.repeat(51)}).name);
});

test('phone accepts standard Indian formats and rejects unexpected characters', () => {
  for (const phone of ['9876543210', '98765 43210', '+91 98765 43210', '09876543210']) assert.equal(normalizePhone(phone), '9876543210');
  for (const phone of ['', '1234567890', '98765\t43210', '98765\n43210', '+91 09876543210', '98765-43210']) assert.equal(normalizePhone(phone), null);
});

test('bill accepts decimals and common grouping, normalizing values', () => {
  for (const [input, expected] of [['.50',0.5], ['1,200.00',1200], ['1,23,456.78',123456.78], ['00012.50',12.5], ['1000000000',1000000000]]) assert.equal(parseBill(input).amount, expected, input);
  for (const input of ['', '0', '0.00', 'Infinity', '1e3', '12.345', '12,34', '1,00,0000', '1000000000.01', '9007199254740993']) assert.ok(parseBill(input).error, input);
});

test('other required fields and note limit remain enforced', () => {
  assert.deepEqual(validateCustomer(valid), {});
  assert.ok(validateCustomer({...valid, area:' '}).area);
  assert.ok(validateCustomer({...valid, note:'a'.repeat(301)}).note);
  assert.equal(validateCustomer({...valid, note:'a'.repeat(300)}).note, undefined);
});
