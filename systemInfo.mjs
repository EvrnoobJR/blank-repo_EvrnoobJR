import os from 'node:os';

import {bytesToSize} from "./freememory.mjs";
  
console.log(`System Information: `);
console.log(`Operating System: ${os.platform()}`);
console.log(`Operating System (Distribution): ${os.release()}`);
console.log(`Free Memory: ${bytesToSize(os.freemem)}`);
console.log(`Total Memory: ${bytesToSize(os.totalmem)}`);

