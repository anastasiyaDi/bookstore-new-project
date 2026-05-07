import type { NextApiRequest, NextApiResponse } from 'next';

type LoginData = {
  email: string;
  password: string;
};

type UserResponse = {
  success: boolean;
  user?: {
    email: string;
    token: string;
  };
  message?: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<UserResponse>
) {

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Метод не разрешён' });
  }

  const { email, password }: LoginData = req.body;


  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Заполните все поля' });
  }


  return res.status(200).json({
    success: true,
    user: {
      email,
      token: 'fake-jwt-token-' + Date.now()
    }
  });
}