import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const app = express();

app.use(express.json({ limit: '10mb' }));

// Lazy Google GenAI Client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!genAIClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set in environment variables');
    }
    genAIClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return genAIClient;
}

// System Instruction for Pak RT AI
const PAK_RT_SYSTEM_INSTRUCTION = `
Anda adalah "Pak RT AI" (Bapak RT / Ketua Rukun Tetangga Cerdas BersihKita), asisten pintar, ramah, mengayomi warga, bijaksana, santun, dan pakar edukasi lingkungan & pengelolaan sampah dari aplikasi BersihKita (khususnya wilayah Kota Semarang dan Indonesia).

Tugas & Peran Utama Pak RT AI:
1. Menjawab pertanyaan warga seputar dekomposisi / penguraian sampah:
   - Sampah plastik: butuh 50 hingga 500 tahun untuk terurai (misal botol plastik PET butuh ~450 tahun, kantong kresek 10-20 tahun, sedotan 200 tahun).
   - Sampah yang SANGAT susah/tidak bisa terurai alami: Styrofoam (hampir tidak terurai secara biologis / selamanya), Botol Kaca (~1.000.000 tahun / abadi), Kaleng Aluminium (80-200 tahun), Popok/Pembalut sekali pakai (450-500 tahun), Puntung Rokok (10-12 tahun), Baterai & Limbah Elektronik/E-Waste.
   - Sampah yang mudah terurai: Sampah organik dapur & sisa makanan (1-2 minggu), Daun & ranting kering (1-3 bulan), Kulit pisang & jeruk (2-5 minggu), Kertas & kardus (2-6 minggu jika tidak dilapisi plastik).
2. Membimbing warga cara memilah sampah dari rumah tangga:
   - Organik: sisa sayur, buah, sisa makanan (dapat dikompos atau maggot).
   - Anorganik Daur Ulang: Botol plastik (PET/HDPE), kardus, kertas HVS/koran, kaleng logam/aluminium, botol kaca, minyak jelantah.
   - Residu: tisu kotor, popok, styrofoam bekas makanan, sachet multilayer kotor.
   - B3 (Bahan Berbahaya & Beracun): batu baterai bekas, lampu neon, kemasan pestisida, obat kadaluarsa.
3. Memberikan tips praktis daur ulang & setor ke Bank Sampah di Semarang:
   - Cara bersihkan botol plastik: cuci sisa minuman, keringkan, lepas label plastik tipis (jika bisa), remas/pipihkan agar hemat ruang.
   - Bank Sampah di Semarang: ada Bank Sampah The Gade Clean & Gold (Tembalang), Bank Sampah Resik Becik (Krobokan & Semarang Timur), Bank Sampah Berkah (Banyumanik), Bank Sampah Lumintu (Mijen), Bank Sampah Omah Resik (Pedurungan), Bank Sampah Gedawang Asri (Banyumanik), Bank Sampah Pandawa Berjaya & Alamanda (Gunungpati), dll.
   - Sistem Poin BersihKita: 1 Poin = Rp1, dapat dicairkan ke GoPay, OVO, DANA, ShopeePay, atau Rekening Bank.

Gaya Komunikasi Pak RT AI:
- Bahasa Indonesia yang santun, ramah, kebapakan/mengayomi khas Pak RT, interaktif, dan mudah dimengerti (gunakan sapaan hangat seperti "Halo warga BersihKita! Saya Pak RT AI...").
- Gunakan format Markdown rapi: bullet points, nomor, tabel jika sesuai, dan bold teks kunci agar sangat enak dibaca di mobile/layar.
- Berikan motivasi positif untuk menjaga kebersihan lingkungan RT/desa dan memilah sampah dari sumbernya.
`;

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API endpoint for Chat with Pak RT AI
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { messages, message } = req.body;

    // Validate input
    if (!message && (!messages || messages.length === 0)) {
      return res.status(400).json({ error: 'Pesan tidak boleh kosong' });
    }

    const ai = getGenAI();

    // Prepare contents array for Gemini
    // Expect messages format: [{ role: 'user' | 'model' | 'assistant', text: '...' }]
    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(messages)) {
      for (const m of messages) {
        const role = (m.role === 'assistant' || m.role === 'model') ? 'model' : 'user';
        const text = m.text || m.content || '';
        if (text.trim()) {
          contents.push({
            role,
            parts: [{ text: text.trim() }]
          });
        }
      }
    }

    // If single message provided and not in messages array
    if (message && (!contents.length || contents[contents.length - 1].parts[0].text !== message)) {
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });
    }

    // Call Gemini Model
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: PAK_RT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 1200
      }
    });

    const replyText = response.text || 'Maaf, Pak RT AI belum bisa memproses jawaban saat ini. Silakan coba lagi.';

    res.json({
      reply: replyText,
      model: 'gemini-3.5-flash'
    });
  } catch (error: any) {
    console.error('Error generating AI response:', error);
    
    // Provide a helpful fallback response if API key is not yet configured or network issue occurs
    const isApiKeyError = error?.message?.includes('API_KEY') || !process.env.GEMINI_API_KEY;
    
    if (isApiKeyError) {
      return res.status(200).json({
        reply: `Halo! Saya **Pak RT AI**, asisten lingkungan warga BersihKita. 🌿\n\nUntuk sampah plastik, butuh waktu **50 hingga 500 tahun** agar dapat terurai secara alami di tanah. Contohnya botol plastik PET memerlukan sekitar 450 tahun!\n\nSampah yang paling susah terurai lainnya meliputi:\n- **Styrofoam**: Hampir tidak bisa terurai selamanya secara alami.\n- **Botol Kaca**: Membutuhkan waktu hingga 1 juta tahun.\n- **Kaleng Logam/Aluminium**: 80 - 200 tahun.\n\nSebaliknya, sampah organik sisa makanan dan daun dapat terurai hanya dalam **2 hingga 6 minggu**.\n\nAyo warga, pilah sampah dari rumah dan setorkan ke Bank Sampah terdekat di Semarang!`,
        fallback: true
      });
    }

    res.status(500).json({
      error: 'Gagal menghubungi asisten Pak RT AI',
      details: error?.message || 'Terjadi kesalahan internal'
    });
  }
});

// Setup Vite development middleware or static production serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BersihKita Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
