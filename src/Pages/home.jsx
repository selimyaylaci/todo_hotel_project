import { useState } from 'react'
import Header from '../Components/header'

export default function Home() {
    const [aktifSekme, setAktifSekme] = useState('liste')
    const [musteriler, setMusteriler] = useState([])
    const [adSoyad, setAdSoyad] = useState('')
    const [odaNo, setOdaNo] = useState('')
    const [duzenlenenId, setDuzenlenenId] = useState(null)
    const [duzenlenenAd, setDuzenlenenAd] = useState('')
    const [duzenlenenOda, setDuzenlenenOda] = useState('')

    const musteriEkle = () => {
        if (adSoyad.trim() === '' || odaNo.trim() === '') return
        const yeniMusteri = { id: Date.now(), ad: adSoyad, oda: odaNo }
        setMusteriler([...musteriler, yeniMusteri])
        setAdSoyad('')
        setOdaNo('')
        setAktifSekme('liste')
    }

    const checkOutYap = (id) => setMusteriler(musteriler.filter(m => m.id !== id))

    const guncellemeyeBasla = (musteri) => {
        setDuzenlenenId(musteri.id)
        setDuzenlenenAd(musteri.ad)
        setDuzenlenenOda(musteri.oda)
    }

    const guncellemeyiKaydet = (id) => {
        if (duzenlenenAd.trim() === '' || duzenlenenOda.trim() === '') return
        setMusteriler(musteriler.map(m => m.id === id ? { ...m, ad: duzenlenenAd, oda: duzenlenenOda } : m))
        setDuzenlenenId(null)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center p-4 font-sans">
            <div className="bg-white/10 backdrop-blur-lg w-full max-w-2xl rounded-3xl shadow-2xl p-8 border border-white/20">

                <Header />

                { }
                <div className="flex bg-black/20 rounded-xl p-1 mb-8 border border-white/5">
                    <button
                        onClick={() => setAktifSekme('liste')}
                        className={`flex-1 py-3 rounded-lg font-bold transition-all duration-300 ${aktifSekme === 'liste' ? 'bg-amber-500 text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    >
                        📋 Müşteri Listesi
                    </button>
                    <button
                        onClick={() => setAktifSekme('kayit')}
                        className={`flex-1 py-3 rounded-lg font-bold transition-all duration-300 ${aktifSekme === 'kayit' ? 'bg-amber-500 text-slate-900 shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                    >
                        ➕ Yeni Kayıt Aç
                    </button>
                </div>

                { }
                <div className="min-h-[300px]">
                    {aktifSekme === 'kayit' ? (

                        <div className="flex flex-col gap-5 bg-black/20 p-8 rounded-2xl border border-white/10">
                            <h2 className="text-2xl font-bold text-white mb-2 text-center">Yeni Check-in İşlemi</h2>
                            <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-lg" placeholder="Müşteri Adı Soyadı" value={adSoyad} onChange={(e) => setAdSoyad(e.target.value)} />
                            <input type="text" className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 text-lg" placeholder="Oda No (Örn: 101)" value={odaNo} onChange={(e) => setOdaNo(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && musteriEkle()} />
                            <button onClick={musteriEkle} className="mt-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-6 py-4 rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition-all text-xl">Kaydı Tamamla</button>
                        </div>

                    ) : (

                        <ul className="space-y-3">
                            {musteriler.length === 0 ? (
                                <div className="text-center py-12 bg-black/10 rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                                    <span className="text-5xl block mb-4 opacity-50">🛎️</span>
                                    <p className="text-slate-400 font-medium text-lg mb-4">Şu an otelde hiç müşteri yok.</p>
                                    <button onClick={() => setAktifSekme('kayit')} className="text-amber-500 hover:text-amber-400 font-bold underline decoration-2 underline-offset-4">Hemen Yeni Kayıt Aç</button>
                                </div>
                            ) : (
                                musteriler.map((musteri) => (
                                    <li key={musteri.id} className="bg-white/5 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center border border-white/10 hover:bg-white/10 transition-all group gap-4">
                                        {duzenlenenId === musteri.id ? (
                                            <div className="flex flex-col sm:flex-row gap-3 w-full">
                                                <input type="text" className="flex-1 bg-white/10 border border-amber-500/50 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500 text-white" value={duzenlenenAd} onChange={(e) => setDuzenlenenAd(e.target.value)} />
                                                <input type="text" className="w-full sm:w-24 bg-white/10 border border-amber-500/50 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-amber-500 text-white" value={duzenlenenOda} onChange={(e) => setDuzenlenenOda(e.target.value)} />
                                                <div className="flex gap-2">
                                                    <button onClick={() => guncellemeyiKaydet(musteri.id)} className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-500/40">Kaydet</button>
                                                    <button onClick={() => setDuzenlenenId(null)} className="bg-slate-500/20 text-slate-300 px-4 py-2 rounded-lg font-semibold hover:bg-slate-500/40">İptal</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex items-center gap-4">
                                                    <div className="bg-amber-500/20 border border-amber-500/50 text-amber-400 font-bold px-3 py-1.5 rounded-lg min-w-[4rem] text-center">{musteri.oda}</div>
                                                    <span className="text-white font-medium text-lg">{musteri.ad}</span>
                                                </div>
                                                <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                                    <button onClick={() => guncellemeyeBasla(musteri)} className="bg-blue-500/20 text-blue-400 px-3 py-2 rounded-lg hover:bg-blue-500/40">Düzenle</button>
                                                    <button onClick={() => checkOutYap(musteri.id)} className="bg-red-500/20 text-red-400 px-3 py-2 rounded-lg hover:bg-red-500/40">Check-Out</button>
                                                </div>
                                            </>
                                        )}
                                    </li>
                                ))
                            )}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    )
}