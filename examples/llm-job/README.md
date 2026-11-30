# Check an LLM-extracted job posting

This offline example uses a synthetic job posting, a saved candidate in the
shape an extraction model could return, and an expected receipt summary.

From the repository root, run:

```sh
npm run build:package
node examples/llm-job/run.mjs
```

The title and location have verbatim support in the HTML. The candidate's
“Fully remote” claim has no supporting quote. The script checks the receipt
against `expected-receipt.json` and exits with an assertion error if the
receipt changes.
