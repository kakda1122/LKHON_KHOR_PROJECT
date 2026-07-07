const crypto = require('crypto');

// Generate a 256-bit (32-byte) random hex string
const secret = crypto.randomBytes(32).toString('hex');

console.log('Generated JWT Secret:');
console.log(secret);
console.log('\nAdd this to your .env file:');
console.log(`JWT_SECRET=${secret}`);