import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Trash2, 
  ArrowLeft, 
  RefreshCw, 
  Copy, 
  Check, 
  Info, 
  Leaf, 
  HelpCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import Markdown from 'react-markdown';
import { AppView, ChatMessage } from '../../types';
import { PAK_IMRON_PHOTO } from '../../assets/imronAvatar';

interface ChatImronScreenProps {
  onNavigate: (view: AppView) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-welcome-1',
    role: 'model',
    text: `Halo warga! Saya **Pak RT AI**, asisten cerdas edukasi lingkungan & pengelolaan sampah BersihKita. 🌿\n\nBapak/Ibu dan rekan warga bisa tanya apa saja seputar:\n- ⏳ **Waktu Penguraian**: Berapa lama sampah plastik, kaca, atau styrofoam terurai?\n- 🔍 **Pilah Sampah**: Sampah mana yang susah terurai vs mudah terurai?\n- ♻️ **Daur Ulang**: Cara membersihkan sampah plastik agar dapat poin tinggi.\n- 📍 **Bank Sampah Semarang**: Rekomendasi titik bank sampah dan jenis yang diterima.\n\nAda yang ingin ditanyakan atau dikonsultasikan hari ini?`,
    timestamp: 'Baru saja'
  }
 ];

const SUGGESTED_QUESTIONS = [
  'Berapa lama sampah plastik terurai?',
  'Sampah apa yang paling susah terurai?',
  'Sampah apa saja yang mudah terurai?',
  'Cara memilah botol plastik agar nilai jualnya tinggi?',
  'Apakah styrofoam dan popok bisa didaur ulang?',
  'Berapa lama botol kaca dan kaleng terurai?',
  'Bagaimana cara mengolah minyak jelantah?'
];

export const ChatImronScreen: React.FC<ChatImronScreenProps> = ({ onNavigate }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('bersihkita_pakrt_chat') || localStorage.getItem('bersihkita_eko_chat') || localStorage.getItem('bersihkita_imron_chat');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_MESSAGES;
  });

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showTopicsModal, setShowTopicsModal] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Save chat to localStorage
  useEffect(() => {
    localStorage.setItem('bersihkita_pakrt_chat', JSON.stringify(messages));
  }, [messages]);

  // Scroll to bottom on new message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userTimestamp = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const newUserMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: userTimestamp
    };

    const updatedMessages = [...messages, newUserMsg];
    setMessages(updatedMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Prepare message history for backend
      const formattedHistory = updatedMessages.map((m) => ({
        role: m.role === 'model' ? 'model' : 'user',
        text: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: formattedHistory,
          message: query
        })
      });

      if (!res.ok) {
        throw new Error('Gagal menghubungi server');
      }

      const data = await res.json();
      const botReply = data.reply || 'Maaf, Pak RT AI belum bisa memproses jawaban saat ini.';

      const botTimestamp = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      const newBotMsg: ChatMessage = {
        id: `pakrt-${Date.now()}`,
        role: 'model',
        text: botReply,
        timestamp: botTimestamp
      };

      setMessages((prev) => [...prev, newBotMsg]);
    } catch (error) {
      console.error('Error fetching chat response:', error);
      const errorMsg: ChatMessage = {
        id: `pakrt-err-${Date.now()}`,
        role: 'model',
        text: `Mohon maaf, terjadi kendala saat menghubungkan ke asisten Pak RT AI. \n\n**Info Cepat Dekomposisi:**\n- **Sampah Plastik**: 50 - 500 tahun\n- **Styrofoam**: Tidak dapat terurai secara alami\n- **Botol Kaca**: 1.000.000 tahun\n- **Kertas & Organik**: 2 - 6 minggu\n\nSilakan coba tanyakan kembali beberapa saat lagi!`,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Hapus riwayat percakapan dengan Pak RT AI?')) {
      setMessages(INITIAL_MESSAGES);
      localStorage.removeItem('bersihkita_pakrt_chat');
      localStorage.removeItem('bersihkita_eko_chat');
      localStorage.removeItem('bersihkita_imron_chat');
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-5.5rem)] md:h-[calc(100vh-6rem)] pb-20 md:pb-4 pt-1">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-4 shadow-[0_2px_16px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex items-center justify-between mb-3 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 rounded-xl text-gray-500 hover:text-[#0d631b] hover:bg-[#c9e7ca]/20 transition-colors cursor-pointer"
            title="Kembali ke Beranda"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Pak RT Avatar & Title */}
          <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm ring-2 ring-[#c9e7ca] bg-[#e2ece2] flex-shrink-0">
              <img
                src={PAK_IMRON_PHOTO}
                alt="Pak RT AI"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-[#0d631b] border-2 border-white rounded-full"></span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading font-extrabold text-base sm:text-lg text-[#1b1c1c]">
                Pak RT AI
              </h2>
              <span className="bg-[#c9e7ca] text-[#07200e] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Ketua RT Cerdas
              </span>
            </div>
            <p className="text-xs text-[#707a6c] flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0d631b]"></span>
              Konsultasi penguraian & pemilahan sampah warga
            </p>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowTopicsModal(true)}
            className="p-2 rounded-xl text-gray-500 hover:text-[#0d631b] hover:bg-gray-100 transition-colors cursor-pointer"
            title="Panduan Topik"
          >
            <Info className="w-5 h-5" />
          </button>
          <button
            onClick={handleClearChat}
            className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            title="Hapus Percakapan"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Chat Message Area */}
      <div className="flex-1 bg-white rounded-2xl p-4 sm:p-5 shadow-[0_2px_16px_rgba(0,0,0,0.04)] border border-[#e5e2e1] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} group`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-[#c9e7ca] bg-[#e2ece2] flex-shrink-0 mt-1 shadow-xs">
                  <img
                    src={PAK_IMRON_PHOTO}
                    alt="Pak RT"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div
                className={`relative max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#0d631b] text-white rounded-br-xs shadow-xs'
                    : 'bg-[#f6f9f6] text-[#1b1c1c] rounded-bl-xs border border-[#e2ece2]'
                }`}
              >
                {/* Message Header (for AI) */}
                {!isUser && (
                  <div className="flex items-center justify-between mb-1.5 pb-1.5 border-b border-[#e2ece2]">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0d631b]">
                      <Leaf className="w-3.5 h-3.5" />
                      <span>Pak RT AI</span>
                    </div>

                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="text-gray-400 hover:text-[#0d631b] transition-colors p-1 rounded-md"
                      title="Salin Pesan"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-[#0d631b]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}

                {/* Message Content */}
                <div className={`prose prose-sm max-w-none ${isUser ? 'text-white' : 'text-[#1b1c1c]'}`}>
                  <Markdown
                    components={{
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
                      li: ({ children }) => <li className="text-xs sm:text-sm">{children}</li>,
                      strong: ({ children }) => (
                        <strong className={isUser ? 'font-bold text-white' : 'font-bold text-[#0d631b]'}>
                          {children}
                        </strong>
                      ),
                      h3: ({ children }) => (
                        <h3 className="font-heading font-bold text-sm text-[#0d631b] mt-2 mb-1">
                          {children}
                        </h3>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-2 border-[#0d631b] pl-3 italic text-xs my-2 text-[#40493d]">
                          {children}
                        </blockquote>
                      )
                    }}
                  >
                    {msg.text}
                  </Markdown>
                </div>

                {/* Timestamp */}
                <div
                  className={`text-[10px] mt-1.5 text-right ${
                    isUser ? 'text-white/70' : 'text-gray-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-full bg-[#e8eaed] text-[#5f6368] flex items-center justify-center flex-shrink-0 mt-1 font-bold text-xs">
                  U
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-[#c9e7ca] bg-[#e2ece2] flex-shrink-0 shadow-xs">
              <img
                src={PAK_IMRON_PHOTO}
                alt="Pak RT"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover animate-pulse"
              />
            </div>
            <div className="bg-[#f6f9f6] border border-[#e2ece2] rounded-2xl rounded-bl-xs px-4 py-3 text-xs text-[#707a6c] flex items-center gap-2">
              <span className="font-medium">Pak RT sedang merangkum jawaban untuk warga...</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#0d631b] rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#0d631b] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-[#0d631b] rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Questions Slider */}
      <div className="py-2 overflow-x-auto no-scrollbar flex items-center gap-2 flex-shrink-0">
        <span className="text-[11px] font-bold text-[#707a6c] flex items-center gap-1 flex-shrink-0 pl-1">
          <Lightbulb className="w-3.5 h-3.5 text-[#0d631b]" />
          Saran:
        </span>
        {SUGGESTED_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            disabled={isLoading}
            className="bg-white hover:bg-[#c9e7ca]/30 text-[#0d631b] border border-[#c9e7ca] text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap transition-all shadow-2xs hover:shadow-xs active:scale-95 disabled:opacity-50 cursor-pointer flex-shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="bg-white rounded-2xl p-2 sm:p-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-[#e5e2e1] flex items-center gap-2 flex-shrink-0"
      >
        <input
          ref={inputRef}
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Tanya Pak RT AI seputar penguraian atau pemilahan sampah..."
          disabled={isLoading}
          className="flex-1 bg-transparent px-3 py-2 text-sm text-[#1b1c1c] placeholder:text-[#707a6c] outline-none disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={!inputMessage.trim() || isLoading}
          className="bg-[#0d631b] hover:bg-[#094713] text-white p-2.5 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs transition-all disabled:opacity-40 disabled:hover:bg-[#0d631b] flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 flex-shrink-0"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Kirim</span>
        </button>
      </form>

      {/* MODAL: TOPICS & DECOMPOSITION GUIDE */}
      {showTopicsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full max-h-[85vh] overflow-y-auto space-y-4 shadow-2xl border border-[#e5e2e1]">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#c9e7ca] text-[#0d631b] flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base text-[#1b1c1c]">
                    Tabel Waktu Penguraian Sampah
                  </h3>
                  <p className="text-xs text-gray-500">Estimasi alami di lingkungan</p>
                </div>
              </div>
              <button
                onClick={() => setShowTopicsModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* List of Decomposition facts */}
            <div className="space-y-2.5 text-xs text-[#1b1c1c]">
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-red-800 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Sangat Susah / Tidak Terurai (Abadi)</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-red-900">
                  <li><strong>Styrofoam</strong>: Tidak dapat terurai secara alami selamanya.</li>
                  <li><strong>Botol Kaca</strong>: ~1.000.000 tahun (1 juta tahun).</li>
                  <li><strong>Popok & Pembalut</strong>: 450 - 500 tahun.</li>
                  <li><strong>Botol Plastik PET</strong>: ~450 tahun.</li>
                  <li><strong>Kaleng Aluminium</strong>: 80 - 200 tahun.</li>
                  <li><strong>Kantong Kresek</strong>: 10 - 20 tahun.</li>
                  <li><strong>Puntung Rokok</strong>: 10 - 12 tahun.</li>
                </ul>
              </div>

              <div className="p-3 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-green-800 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mudah Terurai (Organik & Alami)</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-green-900">
                  <li><strong>Sisa Makanan & Sayur</strong>: 1 - 2 minggu.</li>
                  <li><strong>Kertas & Kardus</strong>: 2 - 6 minggu.</li>
                  <li><strong>Kulit Buah (Pisang/Jeruk)</strong>: 2 - 5 minggu.</li>
                  <li><strong>Daun & Ranting Kering</strong>: 1 - 3 bulan.</li>
                </ul>
              </div>
            </div>

            <button
              onClick={() => setShowTopicsModal(false)}
              className="w-full bg-[#0d631b] hover:bg-[#094713] text-white py-3 rounded-full font-bold text-xs transition-colors cursor-pointer"
            >
              Tutup & Lanjut Bertanya
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
