import { Check, Copy, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

const EMAIL_ADDRESS = 'fellaaniaanstt@gmail.com';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mohon lengkapi nama, alamat email, dan pesan Anda terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <footer id="kontak" className="bg-[#FFF7FA]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#BE185D]">
              Kontak &amp; Kolaborasi
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#231921]">
              Mari berdiskusi seputar strategi komunikasi digital.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4E3E4A] leading-relaxed">
              Terbuka untuk diskusi akademik, kolaborasi proyek kehumasan, perencanaan konten,
              maupun kesempatan magang di bidang Hubungan Masyarakat dan Komunikasi Digital.
            </p>

            {/* Copyable Email Card */}
            <div className="mt-6 rounded-xl border border-[#F5D0E3] bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FCE7F3] text-[#BE185D] shrink-0">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#6B5866]">Email Langsung</p>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="block truncate text-sm font-semibold text-[#231921] hover:text-[#BE185D]"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#EBC2D6] bg-[#FFF7FA] px-3.5 py-2 text-xs font-semibold text-[#231921] hover:bg-[#FCE7F3] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                    Salin Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#F5D0E3] bg-white p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE7F3] text-[#BE185D]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#231921]">
                  Terima kasih, pesan Anda telah tercatat!
                </h3>
                <p className="text-sm text-[#5E4E5A] max-w-md mx-auto leading-relaxed">
                  Felania akan meninjau pesan Anda dan merespons melalui email secepatnya.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-lg border border-[#EBC2D6] bg-[#FFF7FA] px-4 py-2 text-xs font-semibold text-[#231921] hover:bg-[#FCE7F3] transition-colors min-h-[40px]"
                >
                  Kirim Pesan Lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#231921] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Nadira Putri"
                      className="w-full rounded-lg border border-[#EBC2D6] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#231921] placeholder:text-[#9C8695] focus:border-[#BE185D] focus:bg-white focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#231921] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@domain.com"
                      className="w-full rounded-lg border border-[#EBC2D6] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#231921] placeholder:text-[#9C8695] focus:border-[#BE185D] focus:bg-white focus:outline-none min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#231921] mb-1.5"
                  >
                    Pesan atau Keperluan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan topik diskusi, kolaborasi, atau pertanyaan Anda..."
                    className="w-full rounded-lg border border-[#EBC2D6] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#231921] placeholder:text-[#9C8695] focus:border-[#BE185D] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#BE185D]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Kirim Pesan
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Copyright Footer Row */}
        <div className="mt-14 pt-6 border-t border-[#F0C8DC] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B5866]">
          <p>© 2026 Felania Anastasya · D4 Humas dan Komunikasi Digital UNJ</p>
          <div className="flex items-center gap-4">
            <a href="#beranda" className="hover:text-[#BE185D] transition-colors">
              Kembali ke Atas
            </a>
            <span aria-hidden="true">·</span>
            <a href="#karya" className="hover:text-[#BE185D] transition-colors">
              Ringkasan Karya
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
