import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = 'mongodb://127.0.0.1:27017'; // Connect to root

async function check() {
  const client = new mongoose.mongo.MongoClient(uri);
  try {
    await client.connect();
    const adminDb = client.db('admin');
    const dbs = await adminDb.admin().listDatabases();
    console.log('Databases:', dbs.databases.map(d => d.name));
    
    for (const dbInfo of dbs.databases) {
      const db = client.db(dbInfo.name);
      const collections = await db.listCollections().toArray();
      const collNames = collections.map(c => c.name);
      
      const parentColls = collNames.filter(name => name.toLowerCase().includes('parent'));
      if (parentColls.length > 0) {
        console.log(`\nIn database ${dbInfo.name}:`);
        for (const c of parentColls) {
          const count = await db.collection(c).countDocuments();
          console.log(` - ${c}: ${count} documents`);
          if (count > 0 && c.toLowerCase().includes('tobe')) {
             const docs = await db.collection(c).find({}).limit(1).toArray();
             console.log(`   Sample from ${c}:`, JSON.stringify(docs));
          }
        }
      }
    }

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}
check();
