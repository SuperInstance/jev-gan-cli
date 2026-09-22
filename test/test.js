const { TOOLS } = require('../index.js');

if (!Array.isArray(TOOLS) || TOOLS.length !== 4) {
  console.error('Expected 4 tools');
  process.exit(1);
}

console.log('✓ All 4 tools declared:', TOOLS.join(', '));
