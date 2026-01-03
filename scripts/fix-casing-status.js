const fs = require('fs');
const path = require('path');

const registryPath = path.join(__dirname, '..', 'debt-registry.json');
console.log('Loading registry from:', registryPath);

const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
console.log('Total items:', registry.items.length);

let count = 0;
registry.items.forEach(item => {
  if (item.description && 
      (item.description.includes('snake_case') || item.description.includes('casing')) && 
      item.status === 'IDENTIFIED') {
    item.status = 'RESOLVED';
    count++;
  }
});

console.log(`Marked ${count} casing items as RESOLVED`);

// Write back
fs.writeFileSync(registryPath, JSON.stringify(registry, null, 2));
console.log('Registry updated successfully');

// Verify
const updated = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
const remaining = updated.items.filter(i => 
  i.description && 
  (i.description.includes('snake_case') || i.description.includes('casing')) && 
  i.status === 'IDENTIFIED'
);
console.log('Remaining IDENTIFIED casing items:', remaining.length);
