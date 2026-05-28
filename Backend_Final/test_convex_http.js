import https from 'https';

https.get('https://doting-monitor-965.convex.cloud/getAdoptiveParents', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    console.log("Status:", res.statusCode);
    try {
        const json = JSON.parse(data);
        console.log("Data sample:", JSON.stringify(json.data.slice(0, 1), null, 2));
        console.log("Total records:", json.data.length);
    } catch (e) {
        console.log("Response text:", data.substring(0, 500));
    }
  });
}).on('error', (err) => {
  console.log("Error:", err.message);
});
