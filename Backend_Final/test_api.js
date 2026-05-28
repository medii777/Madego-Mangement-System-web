import fetch from 'node-fetch';

async function test() {
    try {
        const res = await fetch('http://localhost:3000/marefiya/api/orphanageManager/getConvexAdoptiveParents');
        const data = await res.json();
        console.log("Status:", res.status);
        console.log("Data length:", data.data?.length);
        console.log("Sample:", JSON.stringify(data.data?.slice(0,1), null, 2));
    } catch (e) {
        console.error(e);
    }
}
test();
