'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Same approach as parser.test.js: run the real helpers from ../app.js,
// so the suite fails if app.js regresses. fmtETB/fmtDate/dayMs come from
// the head of app.js; the feature helpers sit between the two markers.
const src = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const head = src.slice(0, src.indexOf('let seed'));
const start = src.indexOf('function watchEntryOf');
const end = src.indexOf('function downloadICS');
const api = eval(
  head +
  'const WATCH_KEY="test"; let watchlist=[]; let watchPersisted=true;\n' +
  src.slice(start, end) +
  '; ({watchEntryOf, toggleWatchEntry, icsEscape, buildICS, fitChecklist})'
);

const tender = {
  id: 't1', ref: 'AAU-NCB-G-441-2026-BID-Open',
  title: 'Supply of desktop computers, printers; registrar offices',
  buyer: 'Addis Ababa University', category: 'IT equipment',
  region: 'Addis Ababa', security: 150000, fee: 500,
  deadline: new Date(2026, 11, 22), clarify: new Date(2026, 11, 19),
  docs: ['Renewed trade licence', 'Tax clearance certificate'],
  ready: [true, false],
};
const profile = { cats: ['Office supplies'], region: 'Oromia', ceiling: 100000 };
const now = new Date(2026, 11, 20); now.setHours(9, 0, 0, 0);

test('watch toggle adds then removes the same tender', () => {
  const entry = api.watchEntryOf(tender);
  const added = api.toggleWatchEntry([], entry);
  assert.strictEqual(added.length, 1);
  assert.strictEqual(added[0].ref, tender.ref);
  assert.deepStrictEqual(api.toggleWatchEntry(added, entry), []);
});

test('watch entry survives a JSON round trip (localStorage shape)', () => {
  const entry = JSON.parse(JSON.stringify(api.watchEntryOf(tender)));
  assert.strictEqual(entry.deadlineISO, tender.deadline.toISOString());
  assert.strictEqual(entry.clarifyISO, tender.clarify.toISOString());
});

test('ics export has closing and clarification events in UTC', () => {
  const ics = api.buildICS([api.watchEntryOf(tender)], new Date(Date.UTC(2026, 11, 15, 12, 0, 0)));
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('DTSTART:20261222T110000Z')); // 2:00 PM EAT
  assert.ok(ics.includes('DTSTART:20261219T140000Z')); // 5:00 PM EAT
  assert.ok(ics.includes('TRIGGER:-P2D'));
  assert.ok(ics.includes('TRIGGER:-PT4H'));
  assert.strictEqual((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
});

test('ics text escapes commas, semicolons and newlines', () => {
  assert.strictEqual(api.icsEscape('a,b;c\nd'), 'a\\,b\\;c\\nd');
  const ics = api.buildICS([api.watchEntryOf(tender)], new Date());
  assert.ok(ics.includes('computers\\, printers\\; registrar'));
});

test('ics export skips entries with no readable deadline', () => {
  const ics = api.buildICS([{ id: 'x', title: 'Broken', deadlineISO: 'not-a-date' }], new Date());
  assert.strictEqual((ics.match(/BEGIN:VEVENT/g) || []).length, 0);
});

test('fit checklist names every gap with numbers', () => {
  const checks = api.fitChecklist(tender, profile, now);
  const byLabel = Object.fromEntries(checks.map(c => [c.label, c]));
  assert.strictEqual(byLabel['Trade category'].state, 'gap');
  assert.strictEqual(byLabel['Region'].state, 'watch');
  assert.strictEqual(byLabel['Bid security'].state, 'gap');
  assert.ok(byLabel['Bid security'].detail.includes('50,000 ETB above'));
  assert.strictEqual(byLabel['Documents'].state, 'gap'); // missing doc, 2 days left
  assert.ok(byLabel['Documents'].detail.includes('Tax clearance certificate'));
  assert.strictEqual(byLabel['Time left'].state, 'watch'); // 2 days left
  assert.strictEqual(byLabel['Clarification window'].state, 'watch'); // closed 19 Dec
});

test('fit checklist passes a tender that fits', () => {
  const fit = { ...tender, category: 'Office supplies', region: 'Oromia',
    security: 50000, ready: [true, true], deadline: new Date(2026, 11, 28),
    clarify: new Date(2026, 11, 25) };
  const checks = api.fitChecklist(fit, profile, now);
  assert.ok(checks.every(c => c.state === 'ready'));
});

test('closing today is a blocking gap, not a watch item', () => {
  const todayTender = { ...tender, deadline: new Date(2026, 11, 20) };
  const time = api.fitChecklist(todayTender, profile, now).find(c => c.label === 'Time left');
  assert.strictEqual(time.state, 'gap');
  assert.ok(time.detail.includes('today'));
});
