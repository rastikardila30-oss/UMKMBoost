import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  TrendingUp, 
  Box, 
  Users, 
  BarChart3, 
  Link as LinkIcon, 
  Mail, 
  Phone, 
  Instagram, 
  Twitter, 
  Facebook,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect, FormEvent } from 'react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Fitur', path: '/fitur' },
    { name: 'Harga', path: '/harga' },
    { name: 'Tentang', path: '/tentang' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 glass-morphism top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary-blue p-2 rounded-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold text-primary-dark">UMKMBoost</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary-blue ${
                  location.pathname === link.path ? 'text-primary-blue' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/mulai"
              className="bg-primary-blue text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition-all transform hover:scale-105"
            >
              Mulai Sekarang
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-soft-green hover:text-primary-blue transition-colors rounded-lg"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 px-3">
                <Link
                  to="/mulai"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-primary-blue text-white px-6 py-3 rounded-full text-base font-semibold"
                >
                  Mulai Sekarang
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-6 w-6 text-primary-blue" />
              <span className="text-xl font-display font-bold text-primary-dark">UMKMBoost</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Membantu UMKM Indonesia bertransformasi ke era digital dengan solusi cerdas dan terjangkau.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-blue transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-blue transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-blue transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><Link to="/fitur" className="hover:text-primary-blue">Fitur</Link></li>
              <li><Link to="/harga" className="hover:text-primary-blue">Harga</Link></li>
              <li><Link to="/integrasi" className="hover:text-primary-blue">Integrasi Marketplace</Link></li>
              <li><Link to="/demo" className="hover:text-primary-blue">Minta Demo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6">Perusahaan</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><Link to="/tentang" className="hover:text-primary-blue">Tentang Kami</Link></li>
              <li><Link to="/kontak" className="hover:text-primary-blue">Kontak</Link></li>
              <li><Link to="/karir" className="hover:text-primary-blue">Karir</Link></li>
              <li><Link to="/kebijakan" className="hover:text-primary-blue">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary-blue" />
                <span>support@umkmboost.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary-blue" />
                <span>+62 21 1234 5678</span>
              </li>
              <li className="text-xs italic mt-2">
                Jakarta SOHO, Slipi, Jakarta Barat, Indonesia
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 text-center text-gray-400 text-xs">
          <p>© {new Date().getFullYear()} UMKMBoost. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center bg-white">
        <div className="absolute inset-0 bg-soft-green/30 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-primary-blue/10 text-primary-blue px-4 py-2 rounded-full text-sm font-bold mb-6">
                <span>Terbaik untuk UMKM Indonesia</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-primary-dark leading-[1.1] mb-8">
                Boost Bisnis UMKM Anda ke Level <span className="text-primary-blue italic">Digital</span>.
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                Lupakan pengelolaan manual yang melelahkan. Kelola penjualan, inventaris, dan pelanggan dalam satu platform cloud yang mudah digunakan dan terjangkau.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/kontak" className="px-8 py-4 bg-primary-blue text-white rounded-full font-bold text-lg shadow-lg hover:shadow-primary-blue/30 hover:-translate-y-1 transition-all flex items-center justify-center">
                  Mulai Sekarang <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/fitur" className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-full font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center">
                  Lihat Fitur
                </Link>
              </div>
              <div className="mt-12 flex items-center space-x-8 text-gray-400">
                <div className="flex flex-col">
                  <span className="text-primary-dark font-bold text-2xl">5.000+</span>
                  <span className="text-sm">UMKM Bergabung</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-primary-dark font-bold text-2xl">99.9%</span>
                  <span className="text-sm">Server Uptime</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop" 
                  alt="Indonesian Business Owner" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary-dark/10" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl flex items-center space-x-4 max-w-[200px]">
                <div className="bg-primary-blue p-2 rounded-full">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-primary-dark">Penjualan +40%</div>
                  <div className="text-xs text-gray-500">Meningkat bulan ini</div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-soft-green">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="h-5 w-5 text-accent-green" />
                  <span className="text-sm font-semibold text-gray-700">Data Terintegrasi</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">Sering Menghadapi Masalah Ini?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Kami mengerti tantangan menjalankan bisnis UMKM. UMKMBoost hadir untuk menyelesaikannya.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Pengelolaan Manual", 
                desc: "Masih pakai buku tulis? Risiko data hilang atau salah catat sangat tinggi.", 
                icon: <Users className="h-8 w-8" /> 
              },
              { 
                title: "Data Tercecer", 
                desc: "Data stok di gudang dan penjualan di toko sering tidak sinkron.", 
                icon: <Box className="h-8 w-8" /> 
              },
              { 
                title: "Sulit Ambil Keputusan", 
                desc: "Bingung produk mana yang paling laris karena tidak ada laporan terpadu.", 
                icon: <BarChart3 className="h-8 w-8" /> 
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="bg-primary-blue/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-primary-blue">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Features = () => {
  const features = [
    {
      title: "Pelacakan Penjualan",
      desc: "Monitor setiap transaksi Anda secara real-time, dimanapun dan kapanpun.",
      icon: <TrendingUp className="h-6 w-6" />,
    },
    {
      title: "Pengelolaan Inventaris",
      desc: "Kelola stok barang dengan sistem peringatan otomatis saat stok menipis.",
      icon: <Box className="h-6 w-6" />,
    },
    {
      title: "Data Pelanggan (CRM)",
      desc: "Simpan riwayat belanja pelanggan untuk strategi pemasaran yang lebih personal.",
      icon: <Users className="h-6 w-6" />,
    },
    {
      title: "Pelaporan Bisnis",
      desc: "Dapatkan analisis keuntungan, kerugian, dan tren penjualan dalam satu klik.",
      icon: <BarChart3 className="h-6 w-6" />,
    },
    {
      title: "Integrasi Marketplace",
      desc: "Sinkronkan stok Anda dengan Shopee, Tokopedia, dan platform lainnya.",
      icon: <LinkIcon className="h-6 w-6" />,
    },
    {
      title: "Berbasis Cloud",
      desc: "Data Anda aman tersimpan di cloud dan dapat diakses dari browser atau ponsel.",
      icon: <TrendingUp className="h-6 w-6" />,
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-primary-dark mb-6 tracking-tight">
            Fitur Cerdas untuk <span className="text-primary-blue">UMKM Modern</span>.
          </h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            Segala yang Anda butuhkan untuk mengelola dan mengembangkan bisnis Anda ada di sini.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:border-primary-blue/20 transition-all duration-300"
            >
              <div className="bg-soft-green p-4 rounded-2xl w-fit mb-8 text-accent-green group-hover:bg-primary-blue group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary-dark mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Integration highlight */}
      <section className="mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-dark rounded-[3rem] overflow-hidden relative p-12 lg:p-24 text-white">
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Terhubung Selamanya dengan Marketplace</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Nggak perlu lagi update stok satu-satu di tiap toko online. UMKMBoost membantu sinkronisasi inventory Anda secara otomatis ke berbagai marketplace ternama di Indonesia.
              </p>
              <ul className="space-y-4">
                {['Sinkronisasi Stok Real-time', 'Manajemen Order Terpusat', 'Laporan Lintas Platform'].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-accent-green" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 flex items-center justify-center">
                <span className="font-bold opacity-50">Tokopedia</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 flex items-center justify-center">
                <span className="font-bold opacity-50">Shopee</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 flex items-center justify-center">
                <span className="font-bold opacity-50">Lazada</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 flex items-center justify-center">
                <span className="font-bold opacity-50">TikTok Shop</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Paket Dasar",
      price: "50.000",
      description: "Sempurna untuk bisnis kecil yang baru mulai digitalisasi.",
      features: [
        "Pelacakan Penjualan Harian",
        "Manajemen Inventaris (Dasar)",
        "Laporan Bulanan",
        "Akses 1 Akun Admin",
        "Support via Email",
      ],
      cta: "Mulai Gratis",
      popular: false
    },
    {
      name: "Paket Premium",
      price: "75.000",
      description: "Ideal untuk bisnis yang berkembang dengan fitur lengkap.",
      features: [
        "Semua Fitur Paket Dasar",
        "Integrasi Marketplace",
        "Manajemen Pelanggan (CRM)",
        "Akses hingga 5 Akun Staf",
        "Laporan Bisnis Detail",
        "Support Prioritas (WA)",
      ],
      cta: "Pilih Premium",
      popular: true
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-bold text-primary-dark mb-6">Investasi Kecil untuk <br />Pertumbuhan <span className="text-primary-blue">Besar</span>.</h1>
        <p className="text-xl text-gray-500">Pilih paket yang paling sesuai dengan kebutuhan bisnis Anda.</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative bg-white p-10 rounded-[2.5rem] border ${plan.popular ? 'border-primary-blue shadow-2xl scale-105' : 'border-gray-200'}`}>
              {plan.popular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-primary-blue text-white px-6 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase">
                  Paling Populer
                </div>
              )}
              <h3 className="text-2xl font-bold text-primary-dark mb-2">{plan.name}</h3>
              <p className="text-gray-500 mb-8 text-sm">{plan.description}</p>
              <div className="mb-8">
                <span className="text-sm font-bold text-gray-400">Rp</span>
                <span className="text-5xl font-bold text-primary-dark mx-1">{plan.price}</span>
                <span className="text-gray-400">/bulan</span>
              </div>
              <ul className="space-y-4 mb-10 text-gray-600">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start space-x-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-accent-green shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-primary-blue text-white hover:bg-primary-dark' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center text-gray-400 text-sm">
          <p>Butuh paket khusus untuk skala perusahaan? <Link to="/kontak" className="text-primary-blue font-bold">Hubungi Tim Kami</Link></p>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-sm font-bold text-primary-blue uppercase tracking-widest mb-6">Misi Kami</h2>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-dark mb-8 tracking-tight">Mendigitalkan UMKM Indonesia, Satu Per Satu.</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              UMKMBoost lahir dari observasi kami terhadap ribuan pelaku usaha kecil di Indonesia yang masih berjuang dengan pencatatan manual. Kami percaya bahwa teknologi seharusnya mempermudah, bukan memperumit.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              Misi kami adalah menyediakan platform yang sederhana namun bertenaga, memberikan akses terhadap teknologi kelas dunia bagi warung kelontong, butik kecil, hingga bisnis rumahan dengan cara yang praktis dan terjangkau.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-bold text-primary-blue mb-2">5 Tahun</h4>
                <p className="text-sm text-gray-500">Berjalan Bersama UMKM</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-primary-blue mb-2">12 Kota</h4>
                <p className="text-sm text-gray-500">Jangkauan Regional</p>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                alt="Our Vision" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-accent-green text-white p-12 rounded-[2.5rem] shadow-xl max-w-xs">
              <p className="text-xl font-display font-medium italic">"Kesederhanaan adalah kunci transformasi bisnis."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-soft-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-dark mb-6">Hubungi Kami</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">Ada pertanyaan? Tim kami siap membantu Anda kapan saja.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-primary-dark mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-blue/10 p-3 rounded-full text-primary-blue">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">Email</div>
                    <div className="text-sm text-gray-500">hello@umkmboost.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-blue/10 p-3 rounded-full text-primary-blue">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">Telepon</div>
                    <div className="text-sm text-gray-500">+62 21 1234 5678</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-blue/10 p-3 rounded-full text-primary-blue">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">Alamat</div>
                    <div className="text-sm text-gray-500">Jakarta SOHO, Slipi, Jakarta Barat</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-dark p-8 rounded-3xl text-white">
              <h3 className="text-lg font-bold mb-6">Ikuti Kami</h3>
              <div className="flex space-x-4">
                <a href="#" className="bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors"><Instagram className="h-6 w-6" /></a>
                <a href="#" className="bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors"><Twitter className="h-6 w-6" /></a>
                <a href="#" className="bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors"><Facebook className="h-6 w-6" /></a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-12 rounded-[3rem] shadow-xl border border-gray-100">
              {submitted ? (
                <div className="text-center py-20">
                  <div className="bg-accent-green/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-accent-green" />
                  </div>
                  <h2 className="text-2xl font-bold text-primary-dark mb-4">Pesan Anda Terkirim!</h2>
                  <p className="text-gray-500">Terima kasih telah menghubungi kami. Tim kami akan segera merespon dalam 24 jam.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-primary-blue font-bold">Kirim pesan lain</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Nama Lengkap</label>
                      <input required type="text" placeholder="Budi Santoso" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-blue/30 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1">Email Bisnis</label>
                      <input required type="email" placeholder="budi@email.com" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-blue/30 outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Subjek</label>
                    <input required type="text" placeholder="Bagaimana cara mendaftar?" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-blue/30 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Pesan</label>
                    <textarea required rows={5} placeholder="Tuliskan detail pertanyaan Anda di sini..." className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-primary-blue/30 outline-none transition-all resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full py-5 bg-primary-blue text-white rounded-3xl font-bold text-lg hover:bg-primary-dark transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-primary-blue/30">
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/fitur" element={<Features />} />
              <Route path="/harga" element={<Pricing />} />
              <Route path="/tentang" element={<About />} />
              <Route path="/kontak" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
