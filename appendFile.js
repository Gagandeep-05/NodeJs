import fs from 'fs';
const data = "this is a data";

// asynchronously append data to a file
fs.appendFile('append.txt', data, (err) => {
  if (err) throw err;
  console.log('The data was appended to file!');
  const readData = fs.readFileSync('append.txt', 'utf8');
  console.log(readData);
});









