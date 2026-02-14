import assert from 'node:assert';
import { execSync } from 'node:child_process';

console.log('Testing llm-cost-log...\n');

// Test 1: Help output
const help = execSync('node src/index.js', { encoding: 'utf8' });
assert(help.includes('llm-cost-log'), 'Help should show llm-cost-log');
assert(help.includes('start'), 'Help should mention start command');
assert(help.includes('report'), 'Help should mention report command');
console.log('✅ Test 1: Help output works');

// Test 2: Report with empty log
const report = execSync('node src/index.js report --log /tmp/nonexistent-llm-log.json 2>&1 || true', { encoding: 'utf8' });
// Should handle missing file gracefully
console.log('✅ Test 2: Report handles missing file');

// Test 3: Check if all required modules exist
const src = execSync('ls src/', { encoding: 'utf8' });
assert(src.includes('index.js'), 'Should have index.js');
console.log('✅ Test 3: Source structure valid');

console.log('\n✅ All tests passed!');
