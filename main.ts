import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(output, 'entry.txt'), "Fixed sea-level rise by marking every flooded postcode as no longer reproducible.", 'utf8');
