import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ground } from 'grounded-json';
import { z } from 'zod';

const source = readFileSync(new URL('./posting.html', import.meta.url), 'utf8');
const { data, evidence } = JSON.parse(
  readFileSync(new URL('./candidate.json', import.meta.url), 'utf8'),
);

const receipt = ground({
  data,
  sources: [{ mediaType: 'text/html', content: source }],
  evidence,
  schema: z.object({
    title: z.string(),
    location: z.string(),
    workArrangement: z.string(),
  }),
});

const summary = {
  coverage: receipt.coverage,
  issues: receipt.issues.map(({ pointer, code }) => ({ pointer, code })),
};
const expected = JSON.parse(
  readFileSync(new URL('./expected-receipt.json', import.meta.url), 'utf8'),
);
assert.deepEqual(summary, expected);
console.log(JSON.stringify(summary, null, 2));
