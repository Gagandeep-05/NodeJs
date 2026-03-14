const transform = require("stream").Transform;

const upperCaseTr = new transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

process.stdin.pipe(upperCaseTr).pipe(process.stdout);
