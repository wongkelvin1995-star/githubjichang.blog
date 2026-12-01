const fs = require('fs');
const path = require('path');
const dir = './content/articles';
const files = fs.readdirSync(dir);
files.forEach(f => {
  const content = fs.readFileSync(path.join(dir, f), 'utf8');
  const m = content.match(/title:\s*['"]?(.*?)['"]?\r?\n/);
  console.log(f.replace('.md', ''), '===', m ? m[1] : '');
});
