import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q, subject } = req.query;

  const query = subject ? `subject:${subject}` : q || 'fiction';
  const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=12&key=${process.env.GOOGLE_BOOKS_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
}