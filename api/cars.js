'use strict';

const { publicCars } = require('../lib/cars.cjs');

module.exports = async function cars(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed.' });
  try {
    return res.status(200).json(await publicCars());
  } catch (error) {
    return res.status(error.status || 500).json({ error: error.status ? error.message : 'Avtoparkni yuklab bo‘lmadi.' });
  }
};
