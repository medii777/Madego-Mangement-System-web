const fetch = require('node-fetch');
(async function() {
  try {
    const res = await fetch('http://localhost:3000/marefiya/api/sync/parent-to-be');
    console.log('STATUS', res.status);
    const text = await res.text();
    console.log('BODY', text);
  } catch (err) {
    console.error('ERROR', err.message);
  }
})();
