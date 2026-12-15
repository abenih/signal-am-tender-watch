'use strict';

const test = require('node:test');
const assert = require('node:assert');

// Test cases written 15 Dec 2026 by a coding agent on Fireworks Nexus Auto
// (glm-5p3, 3,595 tokens), then pointed at the real parser in ../app.js
// instead of a copied function, so the suite fails if app.js regresses.
const fs = require('node:fs');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const head = src.slice(0, src.indexOf('const BUYERS'));
const fnStart = src.indexOf('function extract');
const fnEnd = src.indexOf('\n}\n', fnStart) + 3;
const extract = eval(head + src.slice(fnStart, fnEnd) + '; extract');

const dateOf = (y, m, d) => new Date(y, m, d).getTime();

test('named closing date is parsed', () => {
  const r = extract('Ministry of Health\nDeadline: 15 March 2026\nBid security: 100,000 ETB');
  assert.strictEqual(r.deadline.getTime(), dateOf(2026, 2, 15));
});

test('numeric DD/MM/YYYY closing date is parsed', () => {
  const r = extract('Ministry of Health\nClosing date: 15/03/2026');
  assert.strictEqual(r.deadline.getTime(), dateOf(2026, 2, 15));
});

test('clarification date is not taken as closing date', () => {
  const r = extract('Ministry of Health\nClarification deadline: 10 March 2026\nNo other dates mentioned.');
  assert.strictEqual(r.deadline, null);
  assert.strictEqual(r.clarify.getTime(), dateOf(2026, 2, 10));
});

test('ETB-first bid security is parsed', () => {
  const r = extract('Ministry of Health\nBid security: ETB 50,000 in CPO.');
  assert.strictEqual(r.security, 50000);
});

test('small participation fee is parsed', () => {
  const r = extract('Ministry of Health\nParticipation fee: 500');
  assert.strictEqual(r.fee, 500);
});

test('missing fields stay null', () => {
  const r = extract('X');
  assert.strictEqual(r.buyer, null);
  assert.strictEqual(r.title, null);
  assert.strictEqual(r.ref, null);
  assert.strictEqual(r.security, null);
  assert.strictEqual(r.fee, null);
  assert.strictEqual(r.deadline, null);
  assert.strictEqual(r.clarify, null);
  assert.deepStrictEqual(r.docs, []);
});

test('invalid date is rejected', () => {
  const r = extract('Ministry of Health\nDeadline: 31/02/2026');
  assert.strictEqual(r.deadline, null);
});

test('documents list is split and trailing period removed', () => {
  const r = extract('Ministry of Health\nRequired documents: Trade license; Tax certificate; Bid security CPO.');
  assert.deepStrictEqual(r.docs, ['Trade license', 'Tax certificate', 'Bid security CPO']);
});

test('sample tender extracts core fields', () => {
  const SAMPLE = [
    'Addis Ababa University',
    'Invitation to Bid: Supply of desktop computers and printers for registrar offices',
    'Reference: AAU-NCB-G-441-2026-BID-Open',
    'Region: Addis Ababa. Category: IT equipment.',
    'Bid security: 50,000 ETB, CPO or bank guarantee. Participation fee: 500 ETB.',
    'Clarification questions close in three days, 5:00 PM.'
  ].join('\n');
  const r = extract(SAMPLE);
  assert.strictEqual(r.buyer, 'Addis Ababa University');
  assert.strictEqual(r.ref, 'AAU-NCB-G-441-2026-BID-Open');
  assert.strictEqual(r.category, 'IT equipment');
  assert.strictEqual(r.region, 'Addis Ababa');
  assert.strictEqual(r.security, 50000);
  assert.strictEqual(r.fee, 500);
  assert.ok(r.title.includes('desktop computers'));
});
