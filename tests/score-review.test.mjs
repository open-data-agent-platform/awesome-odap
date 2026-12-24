import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { marked } from 'marked';

function table(file, column) {
  const text = fs.readFileSync(new URL('../docs/' + file, import.meta.url), 'utf8');
  const token = marked.lexer(text).find((t) => t.type === 'table' && t.header[0].text === column);
  assert(token, 'Missing table: ' + column);
  return token.rows.map((row) => row.map((cell) => cell.text));
}

const review = 'score-review-2026-12.md';
const archived = table('landscape.md', 'Vendor');
const audited = table(review, 'v1.2 label');
const inputs = table(review, 'Source');
const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

test('early PDF matrix is separate from the cost-controlled v1.2 matrix', () => {
  const pdf = table(review, 'July 4 label');
  assert.deepEqual(pdf.map((row) => row[0]), ['Databricks', 'Google', 'Starburst', 'Acceldata', 'Agent Cloud*']);
  for (const row of pdf) assert.equal(sum(row.slice(1, 6).map(Number)), Number(row[6]));
  assert.deepEqual(pdf.map((row) => Number(row[6])), [23, 22, 18, 16, 12]);
});

test('every historical row has matching dimensions, recomputed total and follow-up', () => {
  assert.equal(archived.length, 6);
  assert.equal(archived.filter((row) => Number(row[2]) < 5).length, 6);
  assert.equal(archived.filter((row) => Number(row[4]) < 5).length, 5);
  assert.equal(audited.length, archived.length);
  assert.deepEqual(table(review, 'Subject').map(([name]) => name), archived.map(([name]) => name));
  archived.forEach((row, i) => {
    const [label, vector, published, recomputed] = audited[i];
    assert.equal(label, row[0]);
    assert.equal(vector, row.slice(1, 6).join('/'));
    assert.equal('**' + published + '**', row[6]);
    assert.equal(Number(recomputed), sum(vector.split('/').map(Number)));
    assert.equal(recomputed, published);
  });
});

test('v1.0 allows rounded dimensions of 2 or 4 but not clause inputs of 2 or 4', () => {
  const findings = inputs.map(([, ...groups]) => {
    const invalid = [];
    const missing = [];
    assert.equal(groups.length, 5);
    const means = groups.map((group, i) => {
      const values = group.split('/');
      assert.equal(values.length, 4);
      values.forEach((value, j) => {
        const id = 'OSGAC'[i] + (i + 1) + '.' + (j + 1);
        if (value === '-') missing.push(id);
        else if (!['1', '3', '5'].includes(value)) invalid.push(id);
      });
      if (!values.every((v) => ['1', '3', '5'].includes(v))) return null;
      return Math.round(sum(values.map(Number)) / 4);
    });
    return { invalid, missing, means };
  });
  assert.equal(findings.length, 2);
  assert.equal(findings[0].missing.length, 15);
  assert.deepEqual(findings[0].invalid, ['C5.4']);
  assert.deepEqual(findings[0].means, [null, null, null, null, null]);
  assert.deepEqual(findings[1].invalid, ['S2.1', 'S2.2', 'S2.4', 'G3.3', 'A4.1', 'C5.2', 'C5.3']);
  assert.deepEqual(findings[1].missing, []);
  assert.deepEqual(findings[1].means, [3, null, null, null, null]);
  const rawMeans = inputs[1].slice(1).map((v) => sum(v.split('/').map(Number)) / 4);
  assert.deepEqual(rawMeans, [2.5, 2.25, 2.25, 2.75, 2.5]);
  assert.equal(sum(rawMeans.map(Math.round)), 13); // Forensic only, not a valid v1.0 score.
});
