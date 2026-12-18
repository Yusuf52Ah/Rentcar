'use strict';

function authError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function verifyCustomerAccessToken(token) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw authError(503, 'Akkaunt xizmati hali sozlanmagan.');
  if (!token) throw authError(401, 'Onlayn bron uchun avval akkauntga kiring.');

  let response;
  try {
    response = await fetch(`${url.replace(/\/+$/, '')}/auth/v1/user`, {
      headers: { apikey: key, Authorization: `Bearer ${token}` }
    });
  } catch {
    throw authError(503, 'Akkauntni tekshirish xizmati hozircha ishlamayapti.');
  }
  if (!response.ok) throw authError(401, 'Akkaunt sessiyasi tugagan. Qayta kiring.');
  const user = await response.json().catch(() => null);
  if (!user?.id || !user?.email) throw authError(401, 'Akkaunt ma’lumotlarini tekshirib bo‘lmadi.');
  return user;
}

module.exports = { verifyCustomerAccessToken };
