import express from 'express';
import { supabase } from '../db';

const router = express.Router();

router.get('/', async (req: any, res: any) => {
  const { data, error } = await supabase
    .from('token_stats')
    .select('*')
    .order('percent_burned', { ascending: false });
  if (error) return res.status(500).json({ error });
  res.json(data);
});

router.get('/:mint', async (req: any, res: any) => {
  const { mint } = req.params;
  const { data, error } = await supabase
    .from('token_stats')
    .select('*')
    .eq('mint', mint)
    .single();
  if (error) return res.status(500).json({ error });
  const { data: burns } = await supabase
    .from('burns')
    .select('*')
    .eq('mint', mint)
    .order('timestamp', { ascending: false })
    .limit(50);
  res.json({ token: data, recentBurns: burns || [] });
});

export default router;
