import 'dotenv/config';
import { queryConvex } from './utils/convexClient.js';

(async () => {
  try {
    const apps = await queryConvex('users:getAllAdoptionApplicationsForDebug');
    console.log('applications length:', Array.isArray(apps) ? apps.length : 'not-array');
    console.log(JSON.stringify(Array.isArray(apps) ? apps.slice(0, 3) : apps, null, 2));
  } catch (err) {
    console.error('error running queryConvex:', err);
  }
})();
