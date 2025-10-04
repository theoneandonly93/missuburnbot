import express from 'express';
import { supabase } from '../db';

const router = express.Router();

router.get('/', async (req: any, res: any) => {
  const { limit = 25 } = req.query;
  const { data, error } = await supabase
    .from('burns')
    .select('*, symbol')
    .order('timestamp', { ascending: false })
    .limit(Number(limit));
  if (error) return res.status(500).json({ error });
  res.json(data);
});

export default router;
