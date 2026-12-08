# Global Prompt Kuralları — Google Flow Pro Standardı (Güncel)

Video modeli bağlamı unutur ve soyut tarifleri yanlış çizer. Bu yüzden her prompt **somut, eksiksiz ve kendi kendine yeten (mala anlatır gibi net)** şekilde şu **8 Zorunlu Kural** ile yazılır. **Prompt gövdesi %100 İngilizce, yalnızca konuşma replikleri Türkçe bırakılır.**

---

## 1. Boş / Ölü Oda Yasağı — Yüzsüz Sinematik Giriş Kuralı
- İnsanların bulunması gereken bir iç mekanda (mahkeme, banka vb.) giriş sahnesinde **ASLA** `empty room, no people` yazılmaz.
- İlk açılışta yüzleri hemen göstermemek (veya yüz referansı eksik karakterleri gizlemek) için kamera **boyundan aşağı (waist-to-chest height), sırt, omuz, el ve kıyafet detaylarından** geçer (`strictly framed below the shoulders/neck, heads cropped out of frame`).
- Böylece savcı ve karakterler odada fiziksel olarak bulunur, kostümleri/aksesuarları (altın saat, tesbih, şişme yelek, kaşe ceket) ve aksiyonları görünür ama yüzler bir sonraki sahneye saklanır.

## 2. Sabit Mekân Krokisi Kilidi (Her Promptta Birebir Tekrarlanır)
Modelin her klipte başka bir odaya ışınlanmaması için aynı mekandaki tüm sahnelerde **oda krokisi birebir tekrarlanır**:
- **Mahkeme Salonu Sabit Krokisi (Gündüz — Yeşil & Sarı):**
  - *Sol duvar:* Yüksek pencereler ve dikey perdelerden süzülen sıcak sarı-altın gün ışığı, zeytin yeşili gölgeler.
  - *Orta-sol:* Koyu ceviz ahşap sanık korkuluğu ve sırası (4 arkadaş yan yana).
  - *Orta-sağ:* Yüksek koyu ahşap savcı/hakim kürsüsü, üzerinde bej dosya yığınları ve mikrofon.
  - *Yasak:* Tokmak (`no gavel`) kesinlikle yok.
- **Banka & Ara Sokak Sabit Krokisi (Akşam — Mavi & Beyaz):**
  - Islak siyah asfalt, buz beyazı sokak lambaları, soğuk çelik mavisi gölgeler, nefes buharı.

## 3. Süre, Lens & Optik Kilidi (5–15 sn)
- Her prompt `35mm / 50mm / 85mm anamorphic cinema lens`, kamera hareketi (`slow lateral tracking / dolly-in / locked-off / overhead`), **yatay ışık huzmeleri (`horizontal light streaks`)** ve **uzamış oval bokeh (`elongated oval anamorphic bokeh`)** içerir.

## 4. "Mala Anlatır Gibi" Fiziksel & Mekânsal Tarif
- Her karakterin kadrajdaki tam yeri (`far-left`, `center-left`, `center-right`, `far-right`, `foreground`, `background`) ve ellerinin tam olarak ne yaptığı (saati düzeltiyor, tesbih çekiyor, dizini sallıyor, dosyayı çeviriyor) saniye saniye (`0-4s`, `4-8s`, `8-12s`) tarif edilir.

## 5. Tekrarlanan Kıyafet & Ekipman Kilidi
- Her promptta o sahnedeki herkesin kıyafeti ve elindeki nesne tekrarlanır (hiçbir şey kaybolmaz, silah/tüfek halüsinasyonu olmaması için `unarmed, no guns or weapons` yazılır).
- **Savcı (Referans Görselsiz Sabit Metin Kilidi):** `a stern middle-aged Turkish male prosecutor in his early 50s with short neat salt-and-pepper hair, serious furrowed brow, wearing a plain matte-black prosecutor robe with no gold cord over a white shirt and dark tie.` *(Görsel yüklenmez; her mahkeme sahnesinde bu tarif birebir tekrarlanır.)*
- **Avukat Orhan (Bizim Savunma Avukatımız):** `defense lawyer Orhan wearing rimless rectangular glasses, trimmed dark beard, dark tailored suit with white shirt and dark navy tie under a black formal robe with glossy crimson-red satin collar, red lapel trim, wide red cuffs, and a braided gold cord on his right shoulder.`

## 6. Karakter Eşleştirme & Dudak/Bakış Kilidi
- Prompt içine **ASLA** `.jpg` dosya adı yazılmaz; dosya adları sadece üstteki **AI'a Yükle** listesinde yer alır.
- Yüzlü sahnelerde her karakter görsel imzasıyla tarif edilir, bakış yönü (`looking screen-left / screen-right`) yazılır ve konuşmayanlar için `others remain silent with mouths closed` eklenir.

## 7. Kişi Sayısı & Maskesiz Kuralı
- `EXACTLY [N] people in frame, no extra people, no masks.`

## 8. Ses Tasarımı & Diyalog Akustiği (Audio & Sound Design)
- Her promptun sonunda ortam sesi (salon yankısı, tesbih tıkırtısı, dosya hışırtısı, kış rüzgarı, motor uğultusu) + konuşmacının ses tonu ve Türkçe repliği net zaman damgasıyla yazılır.
