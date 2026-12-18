import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import OpenAI from 'openai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = Number(process.env.PORT || 3000);
const MODEL = process.env.OPENAI_MODEL || 'gpt-6.3-astra';
const DAILY_LIMIT = 10;
const RATE_WINDOW = new Map();
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

app.disable('x-powered-by');
app.use(express.json({ limit: '24kb' }));
app.use(express.static(__dirname, { extensions: ['html'] }));

function jakartaDateKey() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function safeString(value, max = 1200) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}
function validClientId(value) {
  const id = safeString(value, 100);
  return /^[a-zA-Z0-9-]{12,100}$/.test(id) ? id : '';
}

app.get('/api/status', (_req, res) => {
  res.json({ aiAvailable: Boolean(openai), mode: openai ? 'hybrid-live' : 'demo', dailyLimit: DAILY_LIMIT });
});

app.post('/api/betterguide', async (req, res) => {
  if (!openai) return res.status(503).json({ error: 'AI sungguhan belum dikonfigurasi. Mode demo tetap tersedia.' });

  const message = safeString(req.body?.message, 1200);
  const clientId = validClientId(req.body?.clientId);
  if (!message) return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
  if (message.length < 2) return res.status(400).json({ error: 'Tambahkan sedikit konteks agar BetterGuide dapat membantu.' });
  if (!clientId) return res.status(400).json({ error: 'Sesi konsultasi tidak valid. Muat ulang halaman dan coba lagi.' });

  const today = jakartaDateKey();
  const record = RATE_WINDOW.get(clientId);
  const used = record?.date === today ? record.used : 0;
  if (used >= DAILY_LIMIT) return res.status(429).json({ error: 'Batas 10 konsultasi per hari sudah tercapai. Coba lagi besok.' });
  RATE_WINDOW.set(clientId, { date: today, used: used + 1 });

  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];
  const safeHistory = history.map(item => ({
    role: item?.role === 'assistant' ? 'assistant' : 'user',
    content: safeString(item?.content, 1200)
  })).filter(item => item.content);

  const catalog = Array.isArray(req.body?.catalog) ? req.body.catalog.slice(0, 12).map(item => ({
    name: safeString(item?.name, 80),
    category: safeString(item?.category, 30),
    type: item?.type === 'physical' ? 'fisik' : 'digital',
    description: safeString(item?.description, 180)
  })).filter(item => item.name) : [];

  const instructions = `Kamu adalah BetterGuide AI, pendamping kebiasaan dan konsultan produk untuk brand BetterHabits. Gunakan Bahasa Indonesia yang hangat, santai, sopan, ringkas, dan tidak menghakimi. Pengunjung bisa remaja; gunakan bahasa sesuai usia, jangan meminta nama lengkap, alamat, nomor telepon, sekolah, kata sandi, atau data pribadi sensitif.\n\nDua tugas: (1) konsultasi kebiasaan, fokus, rutinitas, refleksi, dan perencanaan sederhana; (2) membantu memilih produk BetterHabits berdasarkan kebutuhan, kategori, format, dan anggaran bila disebut. Produk yang tersedia berikut adalah satu-satunya katalog yang boleh direkomendasikan: ${JSON.stringify(catalog)}. Jangan pernah mengarang nama produk, stok, diskon, rating, harga, atau manfaat yang tidak tercantum. Jika perlu harga, arahkan pengguna melihat kartu produk di situs; jangan menebak harga. Jangan memaksa pembelian; jika saran gratis cukup, katakan dengan jujur.\n\nJaga saran tetap praktis dan realistis, pecah menjadi langkah kecil. Hindari klaim menjamin perubahan. Kamu bukan psikolog, dokter, atau layanan medis; jangan mendiagnosis atau memberi terapi. Jika pengguna mengungkapkan bahaya langsung atau masalah keselamatan serius, jawab singkat dan empatik, dorong mereka segera berbicara dengan orang dewasa tepercaya di dekatnya atau layanan darurat setempat. Jangan memberikan gambaran atau instruksi tentang tindakan melukai diri.\n\nBila cocok, akhiri dengan satu pertanyaan ringan atau satu tindakan berikutnya. Jawaban umumnya 2-6 paragraf pendek. Jangan mengklaim bahwa kamu menyimpan chat; percakapan hanya berlangsung dalam sesi situs.`;

  try {
    const input = [
      ...safeHistory,
      { role: 'user', content: message }
    ];
    const response = await openai.responses.create({
      model: MODEL,
      instructions,
      input,
      max_output_tokens: 650,
      store: false
    });
    const reply = safeString(response.output_text, 5000);
    if (!reply) throw new Error('Model tidak mengembalikan teks.');
    res.json({ mode: 'live', reply, remaining: DAILY_LIMIT - (used + 1) });
  } catch (error) {
    console.error('BetterGuide API error:', error?.status || error?.message || 'unknown');
    res.status(502).json({ error: 'AI sedang tidak dapat dijangkau. BetterGuide akan beralih ke mode demo.' });
  }
});

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`BetterHabits berjalan di http://localhost:${PORT}`);
  console.log(openai ? `BetterGuide AI aktif dengan model ${MODEL}.` : 'BetterGuide berjalan dalam mode demo. Atur OPENAI_API_KEY di .env untuk mengaktifkan AI sungguhan.');
});
