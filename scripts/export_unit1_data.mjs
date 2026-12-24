import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const bundle = esbuild.buildSync({
  stdin: {
    contents: `
      import {
        WHY_STUDY_DOMAINS,
        CURIOSITY_QUESTIONS,
        UNIT1_IEEE_REFERENCES,
        UNIT1_REFERENCE_MAPPING,
        UNIT1_CORRECTION_LOG,
      } from './src/content/unit-01/unit1MotivationAndOverview';
      import { UNIT1_SESSIONS_11 } from './src/content/unit-01/unit1Sessions11';
      import { UNIT1_NUMERICALS_26 } from './src/content/unit-01/unit1Numericals25';
      import { RESEARCH_AREAS_TABLE, UNIT1_RESEARCH_SPOTLIGHTS } from './src/content/unit-01/unit1ResearchSpotlights';
      import { UNIT1_VIRTUAL_LAB_TOOLS, UNIT1_DESIGN_CHALLENGES } from './src/content/unit-01/unit1Extras';

      export const PAYLOAD = {
        WHY_STUDY_DOMAINS,
        CURIOSITY_QUESTIONS,
        UNIT1_IEEE_REFERENCES,
        UNIT1_REFERENCE_MAPPING,
        UNIT1_CORRECTION_LOG,
        UNIT1_SESSIONS_11,
        UNIT1_NUMERICALS_26,
        RESEARCH_AREAS_TABLE,
        UNIT1_RESEARCH_SPOTLIGHTS,
        UNIT1_VIRTUAL_LAB_TOOLS,
        UNIT1_DESIGN_CHALLENGES,
      };
    `,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
});

const outExports = {};
const fn = new Function('exports', 'require', 'module', bundle.outputFiles[0].text);
const mod = { exports: outExports };
fn(mod.exports, () => ({}), mod);

const outDir = path.join(process.cwd(), 'scripts', '.cache');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'unit1_data.json');
fs.writeFileSync(outFile, JSON.stringify(mod.exports.PAYLOAD, null, 2), 'utf-8');
console.log('Exported Unit I data JSON to', outFile);
