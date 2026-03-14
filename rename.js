import fs from 'fs';
fs.rename('append.txt', 'renamed.txt', (err) => {
  if (err) throw err;
  console.log('File renamed successfully');
});
