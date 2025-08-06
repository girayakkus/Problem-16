import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

const faqs = [
  {
    question: "İsviçre'nin en iyi yanı nedir?",
    id: 1,
    answer:
      ' Çikolatası, peyniri ve saatleri... Hem tatlı hem düzenli hem de her zaman tam zamanında. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.',
  },
  {
    question: 'Vücudu ve burnu olmayan birine ne denir?',
    id: 2,
    answer:
      'Kimse bilmiyor. Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa, voluptas ipsa quia excepturi, quibusdam natus exercitationem sapiente tempore labore voluptatem.',
  },
]

// Sıkça Sorulan Sorular (FAQ) bölümü oluşturuyoruz.. Kullanıcı sorulara tıklayarak yanıtları genişletebilir veya daraltabilir.
// Görevler:
// 1. isOpen state değişkenini ana bileşene (FAQ) taşıyın ve her bir sorunun durumunu ayrı ayrı kontrol etmek için bir state yapısı kullanın.
// 2. Bu durumu Accordion bileşenine props aracılığıyla aktararak state paylaşımı gerçekleştirin.
// 3. Aynı anda yalnızca bir sorunun açık olmasını sağlayın (soru genişletildiğinde diğerleri otomatik olarak kapansın).
// 4. Kullanıcı soruyu genişlettiğinde veya daralttığında, bu durumu console.log() ile görüntüleyin (örn. "Soru 1 genişletildi.").

// Bonus:
// - Kullanıcı soruların hepsini tek bir tıklama ile açıp kapatabileceği "Tümünü Aç/Kapat" butonu ekleyin.
// - Sorulara hızlıca erişim sağlamak için  arama çubuğu ekleyin. Arama sonuçlarına göre sadece ilgili soruları listeleyin.
// - Genişletme ve daraltma animasyonları ekleyin (Tailwind'in transition class'larını kullanarak yumuşak geçişler oluşturun).

// Tailwind ile ilgili istekler:
// 1. Aktif olan (açık olan) sorunun başlığına farklı stil uygulayın (kalın yazı, farklı arka plan rengi veya metin rengi).
// 2. Genişletilmiş yanıt metni için daha dikkat çekici arka plan rengi veya çerçeve ekleyin.
// 3. "Sıkça Sorulan Sorular" başlığına, mobil cihazlar ve geniş ekranlarda farklı yazı boyutları ve hizalama düzenleri uygulayın.
// 4. Soruların üzerine gelindiğinde (hover durumu), metin rengini veya arka plan rengini değiştirerek görsel geri bildirim sağlayın.
// 5. Mobil cihazlarda daha küçük butonlar ve daha kompakt düzen kullanarak tasarımı optimize edin.

export default function FAQ() {
  const [openId, setOpenId] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  // Arama filtresi
  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleToggle = (id) => {
    const isOpening = openId !== id
    console.log(`Soru ${id} ${isOpening ? 'genişletildi' : 'daraltıldı'}.`)
    setOpenId(isOpening ? id : null)
  }

  const handleToggleAll = () => {
    setShowAll(!showAll)
    setOpenId(!showAll ? 'all' : null)
    console.log(`Tüm sorular ${!showAll ? 'açıldı' : 'kapatıldı'}.`)
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
          <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold tracking-tight text-gray-900 text-center sm:text-left">
            Sıkça sorulan sorular
          </h2>

          {/* Arama Çubuğu */}
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Sorular arasında ara..."
            className="mt-6 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          />

          {/* Tümünü Aç / Kapat */}
          <div className="mt-4 text-right">
            <button
              onClick={handleToggleAll}
              className="text-sm text-indigo-600 hover:underline"
            >
              {showAll ? 'Tümünü Kapat' : 'Tümünü Aç'}
            </button>
          </div>

          {/* Accordion Listesi */}
          <dl className="mt-8 space-y-6 divide-y divide-gray-900/10">
            {filteredFaqs.map((faq) => (
              <Accordion
                key={faq.id}
                faq={faq}
                isOpen={showAll || openId === faq.id}
                onToggle={() => handleToggle(faq.id)}
              />
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}

function Accordion({ faq, isOpen, onToggle }) {
  return (
    <div className="pt-6">
      <dt>
        <button
          onClick={onToggle}
          className={`flex w-full items-start justify-between text-left transition-colors duration-200 px-2 py-2 rounded-md 
            ${
              isOpen
                ? 'bg-indigo-50 text-indigo-700 font-semibold'
                : 'text-gray-900 hover:bg-gray-50'
            }`}
        >
          <span className="text-base sm:text-lg">{faq.question}</span>
          <span className="ml-4 flex h-6 items-center">
            {isOpen ? (
              <MinusCircleIcon className="h-6 w-6 text-indigo-600" />
            ) : (
              <PlusCircleIcon className="h-6 w-6 text-gray-500" />
            )}
          </span>
        </button>
      </dt>
      <dd
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen
            ? 'max-h-screen mt-2 border-l-4 border-indigo-300 bg-indigo-50 p-4 rounded-md'
            : 'max-h-0'
        }`}
      >
        {isOpen && (
          <p className="text-gray-700 text-sm leading-relaxed">{faq.answer}</p>
        )}
      </dd>
    </div>
  )
}
