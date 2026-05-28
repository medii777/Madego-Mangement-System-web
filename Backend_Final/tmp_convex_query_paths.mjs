import { ConvexHttpClient } from 'convex/browser';
const convexUrl = 'https://doting-monitor-965.convex.cloud';
const client = new ConvexHttpClient(convexUrl);
const paths = [
  'users/getAllAdoptionApplicationsForDebug',
  'users:getAllAdoptionApplicationsForDebug',
  'api/users:getAllAdoptionApplicationsForDebug',
  'api/users/getAllAdoptionApplicationsForDebug',
  'api.users.getAllAdoptionApplicationsForDebug',
  'api.users:getAllAdoptionApplicationsForDebug'
];
(async () => {
  for (const p of paths) {
    try {
      console.log('TRY', p);
      const apps = await client.query(p);
      console.log('OK', p, 'count', apps.length);
      break;
    } catch (err) {
      console.error('ERR', p, err.message);
    }
  }
})();
