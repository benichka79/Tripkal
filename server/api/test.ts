import { Router } from 'express';
import { amadeusService } from '../services/amadeus.service';

const router = Router();

router.get('/airports', async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) {
      return res.status(400).json({ error: 'Keyword is required' });
    }

    const response = await amadeusService.searchLocations(keyword as string);
    res.json(response);
  } catch (error) {
    console.error('Airport search error:', error);
    res.status(500).json({ error: 'Failed to search airports' });
  }
});

export default router; 