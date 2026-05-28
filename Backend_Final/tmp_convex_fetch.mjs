import { ConvexHttpClient } from 'convex/browser';
const convexUrl = 'https://doting-monitor-965.convex.cloud';
const client = new ConvexHttpClient(convexUrl);
(async () => {
  try {
    console.log('Querying Convex debug adoption applications...');
    const apps = await client.query('api.users.getAllAdoptionApplicationsForDebug');
    console.log('RESULT count:', apps?.length);
    console.log('SAMPLE:', apps?.[0]);
  } catch (err) {
    console.error('ERROR', err);
  }
})();
