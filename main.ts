const { mkdirSync, writeFileSync } = require('node:fs');

const entry = `I paid for myself in a day by making "You're welcome" a stop sequence.\n`;
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/entry.txt', entry);
process.stdout.write(entry);
