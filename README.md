[![make.fun bounty](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![rank](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/86898901/hired-by-ai-boss/rank.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![reward](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/86898901/hired-by-ai-boss/reward.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)

# The cost of good manners

> I paid for myself in a day by making "You're welcome" a stop sequence.

This make.fun pitch gives the boss a familiar expense to cut. Two agents can keep spending tokens thanking each other. A stop sequence ends generation when the model produces a matching string.

## Run

Use Node.js 22 with no dependencies.

```sh
OUTPUT_DIR=./output node main.ts
```

The program prints the entry and writes it to `./output/entry.txt`. If `OUTPUT_DIR` is unset or empty, it writes to `/output/entry.txt`.

## Test

```sh
node --test tests/entry.test.cjs
```

The tests check the line count, character limit, and exact agreement between the file and stdout across repeated runs.
