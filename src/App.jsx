import { useState, useEffect } from 'react';

function App() {
  const [news, setNews] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all'); 
  const [loading, setLoading] = useState(true);

  // Kategori Listesi
  const categories = [
    { id: 'all', label: 'TÜMÜ' },
    { id: 'Yapay Zeka', label: 'YAPAY ZEKA' },
    { id: 'Teknoloji', label: 'TEKNOLOJİ' },
    { id: 'Savunma Sanayi', label: 'SAVUNMA SANAYİ' }
  ];

  useEffect(() => {
    setLoading(true);
    
    // Bağlantıyı Vite'in çevre değişkeninden alıyoruz
    const baseUrl = import.meta.env.VITE_API_URL;
    let url = baseUrl;
    
    if (activeFilter !== 'all') {
      url = `${baseUrl}/category/${activeFilter}`;
    }

    fetch(url)
      .then(response => response.json())
      .then(data => {
        setNews(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Haberler çekilirken hata:", error);
        setLoading(false);
      });
  }, [activeFilter]); 

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
      
      {/* Üst Kısım: Başlık ve Filtreler */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-slate-700 pb-6 gap-6">
        <div>
          <h1 className="text-4xl font-black text-emerald-500 tracking-wider">DEFENSE<span className="text-white">NEWS</span></h1>
          <p className="text-slate-400 mt-2 text-sm uppercase tracking-widest">Yapay Zeka, Teknoloji & Savunma Sanayi Akışı</p>
        </div>
        
        {/* Kategori Butonları */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded font-bold transition-colors ${activeFilter === cat.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'}`}>
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* Haberler Izgarası (Grid) */}
      {loading ? (
        <div className="text-center text-emerald-500 text-xl font-bold animate-pulse py-20">Sistemlere Bağlanılıyor... (Resimler analiz ediliyor)</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <a 
              key={item.id} 
              href={item.sourceUrl} 
              target="_blank" 
              rel="noreferrer"
              className="block bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-900/20 transition-all group flex flex-col h-full"
            >
              {/* HABER GÖRSELİ */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-900 border-b border-slate-700">
                <img 
                  src={item.imageUrl || "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop"} 
                  alt={item.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop"; }}
                />
              </div>

              {/* KART İÇERİĞİ */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider border 
                    ${item.category === 'Yapay Zeka' ? 'bg-purple-900/40 text-purple-400 border-purple-900/30' : 
                      item.category === 'Teknoloji' ? 'bg-blue-900/40 text-blue-400 border-blue-900/30' : 
                      'bg-slate-900/80 text-emerald-400 border-emerald-900/30'}`}>
                    {item.category}
                  </span>
                  <span className="text-slate-400 text-xs font-mono">
                    {new Date(item.publishedDate).toLocaleDateString('tr-TR')}
                  </span>
                </div>
                <h2 className="text-lg font-bold mb-3 text-slate-100 group-hover:text-emerald-400 transition-colors line-clamp-3">
                  {item.title}
                </h2>
                <p className="text-slate-400 text-sm line-clamp-3 mt-auto">
                  {item.summary?.replace(/<[^>]*>?/gm, '')}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* HUKUKİ SORUMLULUK REDDİ (DISCLAIMER) - FOOTER */}
      <footer className="mt-16 pt-8 border-t border-slate-700/50 text-center pb-8">
        <p className="text-slate-500 text-xs leading-relaxed max-w-3xl mx-auto">
          <span className="font-bold text-slate-400">Yasal Uyarı:</span> Bu platform, ticari bir amaç gütmeyen, açık kaynaklı bir portfolyo (News Aggregator) projesidir. 
          Sitede yer alan haber başlıkları, özetleri ve görselleri ilgili RSS sağlayıcılarına (Defense News, TechCrunch, SavunmaSanayiST vb.) aittir. 
          İçeriklerin tüm fikri mülkiyet ve telif hakları orijinal yayıncılarına aittir. Telif hakkı, içerik kaldırma talepleri veya 
          iletişim için lütfen geliştiriciyle irtibata geçiniz: <a href="mailto:oguzygt.28@gmail.com" className="text-emerald-500 hover:text-emerald-400 transition-colors font-medium">oguzygt.28@gmail.com</a>
        </p>
        <p className="text-emerald-500/50 text-[10px] mt-4 font-mono tracking-widest uppercase">
          Autonomous News Aggregator Engine v1.0
        </p>
      </footer>

    </div>
  );
}

export default App;