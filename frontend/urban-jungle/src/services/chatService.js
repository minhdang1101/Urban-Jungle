import axios from 'axios';
import { BASE_URL } from '../utils/constant';

export const askAI = async ({ message, history = [] }) => {
  const response = await axios.post(
    `${BASE_URL}/api/chat`,
    { message, history },
    {
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    },
  );

  return response.data?.data?.reply || response.data?.reply || '';
};
