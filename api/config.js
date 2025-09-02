export default async function handler(req, res) {
if (req.method !== 'GET') return res.status(405).end();
const liffId = process.env.LIFF_ID || '';
res.status(200).json({ liffId });
}


