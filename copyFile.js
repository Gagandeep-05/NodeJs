const fs = require('fs');
fs.copyFile('renamed.txt', 'copy.txt', (err) => {
  if (err) throw err;
  console.log('File copied successfully');
});

