import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const count = await prisma.user.count(); // Fetch total number of users
    return res.status(200).json({ count });
  } catch (err) {
    console.error('Error fetching user count:', err);
    return res.status(500).json({ error: 'Failed to fetch user count' });
  }
}