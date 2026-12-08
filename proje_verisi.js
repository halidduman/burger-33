window.PROJE_DATA = {
  projeAdi: "Düdükler",
  altBaslik: "Mahkeme Açılışı (Gündüz) + Bahçe & Banka Soygunu Flashback (Akşam)",
  toplamSureSn: 229,
  sanatKurallari: {
    gunduz: "Mahkeme Odası (Gündüz): Yeşil ve Sarı Tonlar (Pencereden süzülen doğal ışık, zeytin-altın tonlar)",
    gece: "Bahçe & Soygun (Akşam/Gece): Mavi ve Beyaz Tonlar (Kış gecesi, buz beyazı ışıklar, soğuk mavi gölgeler)",
    optik: "Anamorfik Lens, Yatay Işık Huzmeleri ve Uzamış Oval Bokeh",
    sureSiniri: "5–15 saniye / klip"
  },
  karakterler: [
    {
      id: "orhan",
      ad: "Avukat Orhan",
      lakap: "Avukatım / Orhan Avukatım",
      rol: "Savunma Avukatımız (Ekibi Savunur)",
      durum: "Görsel Hazır",
      gorsel: "01_Karakterler/orhan_ref.jpg",
      yuzGorsel: "01_Karakterler/orhan_yuz.jpg",
      kiyafet: "Çerçevesiz gözlük, siyah takım, kırmızı saten şeritli ve sağ omuzu altın kordonlu siyah cübbe"
    },
    {
      id: "serkan",
      ad: "Serkan",
      lakap: "Başkanım / Serkan Başkan",
      rol: "Grup Başkanı",
      durum: "Görsel Hazır",
      gorsel: "01_Karakterler/serkan_ref.jpg",
      kiyafet: "Gri kaşe ceket, koyu lacivert kazak, mavi kot, sol bilekte altın saat"
    },
    {
      id: "ramazan",
      ad: "Ramazan",
      lakap: "Ramo / Civciv Ramazan Abi / Düdük Ramazan",
      rol: "Sofi Kuyumcu",
      durum: "Görsel Hazır",
      gorsel: "01_Karakterler/ramazan_ref.jpg",
      kiyafet: "Siyah takke, ince gözlük, uzun siyah kaban, elde ahşap tesbih"
    },
    {
      id: "mustafa",
      ad: "Mustafa",
      lakap: "Düdük (Ramazan der)",
      rol: "Neşeli / Pratik",
      durum: "Görsel Hazır",
      gorsel: "01_Karakterler/mustafa_ref.jpg",
      kiyafet: "Siyah şişme yelek, koyu lacivert tişört, mavi kot, siyah bot"
    },
    {
      id: "ali",
      ad: "Ali",
      lakap: "Ali (İsimle konuşur)",
      rol: "Kilitçi / Soğukkanlı",
      durum: "Görsel Hazır",
      gorsel: "01_Karakterler/ali_ref.jpg",
      yuzGorsel: "01_Karakterler/ali_yuz.jpg",
      kiyafet: "Koyu lacivert kapüşonlu şişme mont, koyu lacivert kazak, mavi kot, siyah bot"
    },
    {
      id: "mehmet",
      ad: "Mehmet",
      lakap: "Memo (Serkan hariç)",
      rol: "Hain / Finalde Kaçan",
      durum: "Görsel Hazır",
      gorsel: "01_Karakterler/mehmet_ref.jpg",
      kiyafet: "Koyu gri bere, yuvarlak gözlük, koyu gri kapüşonlu mont, kot"
    },
    {
      id: "sinan",
      ad: "Sinan",
      lakap: "Sinan",
      rol: "İleride Eklenecek",
      durum: "Görsel Bekleniyor",
      gorsel: "",
      kiyafet: "İleride eklenecek"
    },
    {
      id: "sofi_sinan",
      ad: "Sofi Sinan",
      lakap: "Sofi Sinan",
      rol: "İleride Eklenecek",
      durum: "Görsel Bekleniyor",
      gorsel: "",
      kiyafet: "İleride eklenecek"
    }
  ],
  sahneler: [
    {
      id: "S00_SH00",
      perde: "Perde 0: Mahkeme Odası (Gündüz)",
      baslik: "Mahkeme Açılışı: Boyundan Aşağı Ekip + Avukat Orhan & Savcı (12 sn)",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, bel-göğüs hizasında (kafalar kadraj dışı) kayan kamera + arkada savcı",
      oyuncular: [],
      yuklenecekGorseller: [],
      hikaye: "Gündüz yeşil-sarı mahkeme salonunda kamera bel-göğüs hizasından (hiç kimsenin kafasını göstermeden) yan yana duran 4 arkadaş ve hemen yanlarındaki kırmızı şeritli-altın kordonlu cübbeli Avukat Orhan'ın önünden yavaşça kayar. Arka sağdaki yüksek kürsüde ise sırtı dönük, sade siyah cübbeli Savcı dosyayı çevirerek iddianameyi okumaktadır.",
      baglanti: "Başlangıç (Yüzler saklı, oda canlı) → Savcı'nın sesi ve aynı oda krokisiyle doğrudan S00_SH01'e bağlanır.",
      diyalog: "Savcı (Kürsüden, yankılı): \"Dosya kırk iki... Piyasada altın kalmayınca gece yarısı bankaya giren beş kuyumcu...\"",
      prompt: `12-second cinematic 16:9 extreme low waist-level tracking shot inside a realistic Turkish courtroom, shot on 50mm anamorphic cinema lens. Daytime, strict green and yellow color palette: warm golden-yellow sunlight slanting from tall windows on the LEFT wall with vertical blinds, casting subtle olive-green shadows across dark walnut wood furniture. Horizontal golden-yellow light streaks and shallow depth of field with elongated oval anamorphic bokeh in the blurred background.
FIXED COURTROOM LAYOUT: Tall sunlit windows on the left; dark walnut wooden defense rail and bench close in the foreground; elevated dark walnut prosecutor bench with stacked beige paper folders and a desk microphone in the softly blurred background-right. No judge's gavel anywhere.
NATURAL FACELESS FRAMING (NO HEADS OR FACES SHOWN): Because the camera tracks very close at waist-to-chest height along the foreground defense bench, the four friends and their defense lawyer are naturally cropped below their necks so their heads are above the top edge of the frame. Meanwhile, across the room in the softly blurred background-right, the prosecutor is angled from behind his plain black judicial robe shoulders so his face is naturally hidden.
EXACTLY 6 people physically present in the room (4 friends + defense lawyer Orhan side-by-side in the foreground, 1 prosecutor from behind at the elevated desk in the background, no extra spectators):
At 0-10s, the camera glides smoothly left-to-right at chest and hand level along the defense bench:
1) Far-left: Torso and hands of a man in a medium-gray tailored wool pea coat over a dark navy sweater and blue jeans, with a gold wristwatch on his left wrist resting firmly on the wooden rail;
2) Center-left: Torso and hands of a man in a long black wool overcoat over a dark gray sweater, his fingers slowly clicking wooden prayer beads;
3) Center: Torso and hands of a man in a black sleeveless quilted puffer vest over a dark navy short-sleeve t-shirt and blue jeans, nervously tapping his fingers on his knee;
4) Center-right: Torso and hands of a man in a dark navy hooded quilted puffer winter jacket over a dark navy knit sweater, blue denim jeans, hands clasped tight;
5) Far-right standing beside them: Torso and hands of their defense lawyer (Avukat Orhan) wearing a dark tailored suit, white shirt, and dark navy tie under a black formal robe with glossy crimson-red satin lapel trim, wide red cuffs, and a braided gold cord on his right shoulder, hand resting calmly on a thick dark legal binder.
Throughout 0-12s, in the softly out-of-focus background-right behind the elevated wooden prosecutor desk, the Prosecutor (seen from behind in a plain matte-black judicial robe with no gold cord) flips open a thick beige case folder and gestures firmly with one hand while reading aloud.
Strict prop continuity: unarmed, no weapons; only wooden prayer beads, legal binder, and beige folders.
Audio & Sound Design: Subtle quiet courtroom reverb, soft clicking of wooden prayer beads, rustling beige paper pages, and an authoritative middle-aged male Turkish prosecutor speaking from the elevated bench (1-10s): "Dosya kırk iki... Piyasada altın kalmayınca gece yarısı bankaya giren beş kuyumcu..." Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S00_SH01",
      perde: "Perde 0: Mahkeme Odası (Gündüz)",
      baslik: "Savcı Sorar, Ekip ve Avukat Orhan Karşısında",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, savcının omzu üstünden Avukat Orhan ve 4 arkadaşa bakış (Aynı Oda Krokisi)",
      oyuncular: ["orhan", "serkan", "ramazan", "mustafa", "ali"],
      yuklenecekGorseller: ["orhan_ref.jpg", "orhan_yuz.jpg", "serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg"],
      hikaye: "Aynı mahkeme salonu ve aynı dizilim! Sade siyah cübbeli Savcı (görselsiz, sabit metin tarifi) dosyayı kapatıp sorar; karşısında 4 kafadar ve hemen yanlarında kırmızı şeritli-altın kordonlu cübbesiyle Avukat Orhan vardır.",
      baglanti: "S00_SH00 ile birebir aynı oda ve dizilim → S00_SH02'de Avukat Orhan ve Serkan'ın savunmasına bağlanır.",
      diyalog: "Savcı: \"Anlatın bakalım, beş kuyumcu gece yarısı bankaya niye girdiniz?\"",
      prompt: `12-second cinematic 16:9 over-the-shoulder shot inside the EXACT SAME daytime Turkish courtroom, shot on 35mm anamorphic cinema lens, subtle handheld breathing motion. Daytime, strict green and yellow color palette: warm golden-yellow sunlight slanting from tall windows on the LEFT wall with vertical blinds, subtle olive-green shadows, horizontal golden light streaks, elongated oval anamorphic bokeh in the blurred wooden background.
FIXED COURTROOM LAYOUT: Tall sunlit windows on the left; elevated dark walnut prosecutor bench with stacked beige folders and desk microphone in foreground-right; dark walnut wooden defense rail in midground-left. No judge's gavel.
EXACTLY 6 people in frame (no extra spectators, Mehmet is NOT present), no masks:
Foreground-right (over-the-shoulder three-quarter profile, no reference image needed): A stern middle-aged Turkish male prosecutor in his early 50s with short neat salt-and-pepper hair, serious furrowed brow, wearing a plain matte-black prosecutor robe with no gold cord over a white shirt and dark tie; he closes a thick beige folder firmly at 1s and looks screen-left toward the defense side.
Midground-left standing side-by-side behind the wooden defense rail in the EXACT SAME left-to-right order, looking screen-right toward the prosecutor, faces matching the attached reference images:
1) Serkan (salt-and-pepper haired man in medium-gray tailored wool pea coat over dark navy crew-neck sweater, blue jeans, gold wristwatch on left wrist);
2) Ramazan (bearded man wearing black knitted skullcap, thin rectangular glasses, long black wool overcoat, holding wooden prayer beads in his left hand);
3) Mustafa (man in black sleeveless quilted puffer vest over dark navy short-sleeve t-shirt and blue jeans);
4) Ali (man in dark navy hooded quilted puffer winter jacket over a dark navy knit sweater, blue denim jeans);
5) Defense lawyer Orhan standing protectively right beside them (bearded man with rimless rectangular glasses wearing a dark tailored suit, white shirt, and dark navy tie under a black formal robe with glossy crimson-red satin collar, red lapel trim, wide red cuffs, and a braided gold cord on his right shoulder, holding a dark legal binder).
Strict prop continuity: unarmed, no weapons. Only the Prosecutor speaks; Orhan and the four friends keep their mouths closed, exchanging quick glances as Orhan steps slightly forward at 9-12s.
Audio & Spoken Dialogue in natural Turkish (slight courtroom reverb): Sound of a thick folder snapping shut at 1s, then the Prosecutor (2-8s, stern authoritative tone): "Anlatın bakalım, beş kuyumcu gece yarısı bankaya niye girdiniz?" Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S00_SH02",
      perde: "Perde 0: Mahkeme Odası (Gündüz)",
      baslik: "Avukat Orhan Savunmayı Açar, Serkan Anlatır (Flashback Geçişi)",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "85mm anamorfik yakın ikili plan (Avukat Orhan & Serkan), Serkan'a yavaş push-in",
      oyuncular: ["orhan", "serkan"],
      yuklenecekGorseller: ["orhan_ref.jpg", "orhan_yuz.jpg", "serkan_ref.jpg"],
      hikaye: "Avukat Orhan müvekkillerini savunmak için söze girer; ardından Serkan Başkan derin bir nefes alıp piyasada gram altın kalmadığı o kış akşamını anlatmaya başlar.",
      baglanti: "S00_SH01'den devam (aynı ışık/oda) → Perde 1 (S01_SH01 Akşam Bahçe / Çalı Ortamı) flashback'ine bağlanır.",
      diyalog: "Avukat Orhan: \"Sayın Savcım, müvekkillerim mecburiyetten düştü bu işe...\" | Serkan: \"Haklısın Avukatım, piyasada gram altın kalmamıştı...\"",
      prompt: `12-second cinematic 16:9 tight two-shot inside the EXACT SAME daytime Turkish courtroom, shot on 85mm anamorphic cinema lens, starting on Defense Lawyer Orhan and Serkan side-by-side then smoothly pushing in toward Serkan's eyes at 8-12s. Daytime, strict green and yellow color palette: warm golden-yellow sunlight from the tall LEFT windows sculpting their faces, soft olive-green shadows on the right, horizontal golden light streaks, creamy shallow depth of field with elongated oval anamorphic bokeh in the blurred dark walnut courtroom behind them.
EXACTLY 2 people in sharp focus (looking screen-right toward the off-screen prosecutor), no masks, unarmed, faces clearly matching the attached reference images:
On the LEFT: Defense lawyer Orhan (bearded man with rimless rectangular glasses wearing a dark tailored suit, white shirt, and dark navy tie under a black formal robe with glossy crimson-red satin collar, red lapel trim, wide red cuffs, and a braided gold cord on his right shoulder, calm confident expression, resting one hand near his legal binder).
On the RIGHT: Serkan (salt-and-pepper short hair and trimmed beard, wearing medium-gray tailored wool pea coat over dark navy crew-neck sweater, gold wristwatch on left wrist briefly visible as he adjusts his collar).
Only the active speaker moves his lips; the listener keeps mouth closed.
Audio & Spoken Dialogue in natural Turkish (subtle courtroom acoustics): Defense lawyer Orhan (1-5s, calm persuasive lawyer tone): "Sayın Savcım, müvekkillerim mecburiyetten düştü bu işe..." Serkan (6-10s, sincere weary tone): "Haklısın Avukatım, piyasada gram altın kalmamıştı..." At 10-12s, low subtle cold winter wind fades in beneath the courtroom silence as the camera pushes into Serkan's eyes for the flashback transition. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S01_SH01",
      perde: "Perde 1: Bahçe & Geliş (Akşam)",
      baslik: "Akşam Bahçe Ortamı: Çalı Arkası & Farlar",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, ıslak bahçe çalısı arkasından alçak sabit açı (Akşam Mavi-Beyaz)",
      oyuncular: [],
      yuklenecekGorseller: [],
      hikaye: "FLASHBACK (AKŞAM - MAVİ & BEYAZ): Kamera karanlık kış bahçesinin kenarındaki ıslak çalıların hemen arkasındadır. Sessiz caddede uzaktan 5 motosikletin buz beyazı farları yavaşça parlayıp yaklaşır; motorlar geçerken rüzgarla çalı yaprakları sarsılır.",
      baglanti: "S00_SH02'deki rüzgar sesinden yumuşak geçiş → Motorlar S01_SH02'deki ara sokağa girer.",
      diyalog: "— (Kış rüzgarı, uzaktan artan 5 motor egzoz sesi ve yaprak hışırtısı)",
      prompt: `12-second cinematic 16:9 low-angle locked-off shot, shot on 35mm anamorphic cinema lens. Evening/midnight winter flashback, strict blue and white color palette with crisp icy-white streetlights, deep cold steel-blue shadows, wet black asphalt reflecting vertical streaks of white light, and thin freezing mist low over the road. Foreground: dark wet evergreen garden bush leaves slightly soft at the bottom edge of the frame; Midground: empty glistening winter street; Background: a sleek darkened modern bank building framed by tall streetlamps, shallow depth of field with elongated oval anamorphic bokeh.
Timeline & Action: At 0-3s, the street is completely silent and empty, the foreground bush leaves are motionless. At 4-9s, five motorcycles with distant dark-helmeted silhouettes emerge from the far mist; their icy-white headlights gradually intensify, casting vivid horizontal blue-white anamorphic lens flares across the entire frame. At 9-12s, the five motorcycles sweep swiftly past the foreground from left to right, and the sudden rush of cold air shakes and rustles the wet bush leaves violently before settling. No recognizable faces in frame.
Audio & Sound Design: Cold winter wind blowing quietly at 0-3s, deep rumbling motorcycle engines building steadily from afar at 4-9s, loud whoosh of passing bikes and crisp rustling leaves at 9-12s. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S01_SH02",
      perde: "Perde 1: Bahçe & Geliş (Akşam)",
      baslik: "Ara Sokakta Motorlardan İniş",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, en tepeden kuşbakışı (Top-Down) sabit açı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "5 motosiklet bankanın arka sokağında durur, farlar kapanır. 5 arkadaşın tamamı tek seferde motorlardan iner (sonraki sahnelerde bir daha motordan inilmez).",
      baglanti: "S01_SH01'den gelir → Ekibin tamamı artık yaya olarak S01_SH03/04/05'e geçer.",
      diyalog: "— (Motor kapanma, kask/ayaklık sesi ve ıslak asfaltta adımlar)",
      prompt: `12-second cinematic 16:9 overhead top-down bird's-eye view, shot on 35mm anamorphic cinema lens, locked-off high camera looking straight down into a narrow alley behind the bank building. Midnight winter night, strict blue and white color palette with crisp icy-white streetlights, deep steel-blue shadows, wet black asphalt reflections, horizontal blue-white light streaks, elongated oval anamorphic bokeh at street edges, visible cold breath vapor.
EXACTLY 5 men on 5 motorcycles pull into the narrow alley at 0-4s, switch off their engines and headlights at 4-6s, and ALL 5 men dismount their motorcycles together once at 6-10s and gather on foot facing the bank's dark steel side door at 10-12s. No masks, faces visible and matching the attached reference images:
1) Serkan (salt-and-pepper haired man in medium-gray wool pea coat, dark navy sweater, blue jeans, gold wristwatch on left wrist, empty hands);
2) Ramazan (bearded man in black knitted skullcap, rectangular glasses, long black wool overcoat, holding wooden prayer beads in left hand and unlit compact flashlight in right);
3) Mustafa (man in black sleeveless quilted puffer vest over dark navy short-sleeve t-shirt, blue jeans, carrying an empty black duffel bag);
4) Ali (man in dark navy hooded quilted puffer winter jacket over a dark navy knit sweater, blue denim jeans, carrying a small lockpick pouch);
5) Mehmet (man in dark charcoal knit beanie, round wire-frame glasses, dark charcoal hooded wool-fleece winter jacket, dark blue jeans, holding a folded black duffel bag).
Strict prop continuity: unarmed, no guns or rifles.
Audio & Sound Design: Five motorcycle engines shutting off one by one, metallic kickstands clicking on wet asphalt, quiet footsteps, cold winter wind. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S01_SH03",
      perde: "Perde 1: Bahçe & Geliş (Akşam)",
      baslik: "Tanıtım 1: Serkan & Ali",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, sokak lambası direği arkasından gözetleme",
      oyuncular: ["serkan", "ali"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg"],
      hikaye: "Serkan Başkan ve Ali sokak lambası direğinin arkasından bankayı süzer. Piyasada altın kalmadığı için bu işe mecbur kaldıklarını konuşurlar.",
      baglanti: "S01_SH02'den devam (yaya) → S01_SH04'e bağlanır.",
      diyalog: "Serkan: \"Piyasada gram altın kalmadı gardaş, mecburuz.\" | Ali: \"Haklısın Başkanım, dükkan kirası bile çıkmıyor.\"",
      prompt: `12-second cinematic 16:9 medium two-shot peeking from behind a cold dark iron streetlight pole in the immediate foreground, shot on 50mm anamorphic cinema lens, subtle handheld tension. Midnight winter night, strict blue and white color palette with icy-white streetlight glow, cold steel-blue shadows, wet asphalt, visible breath vapor, horizontal blue-white light streaks, shallow depth of field with elongated oval anamorphic bokeh in the blurred alley behind them.
Continuity: Both men are ALREADY on foot; 5 unmanned dark parked motorcycles are faintly blurred far in the background. EXACTLY 2 people in frame, no extra people, no masks, faces clearly matching the attached reference images:
On the LEFT (looking toward bank then turning screen-right): Serkan (salt-and-pepper haired man in medium-gray tailored wool pea coat over dark navy crew-neck sweater, blue jeans, gold wristwatch on left wrist, empty hands).
On the RIGHT (looking screen-left at Serkan): Ali (man in dark navy hooded quilted puffer winter jacket over a dark navy knit sweater, blue denim jeans, black leather boots, holding a small lockpick pouch).
Strict prop continuity: unarmed, no guns or weapons. When Serkan speaks, Ali listens with mouth closed; when Ali speaks, Serkan listens with mouth closed.
Audio & Spoken Dialogue in natural hushed Turkish (cold outdoor acoustics, visible breath): Cold wind hum, then Serkan (1-5s, determined whisper): "Piyasada gram altın kalmadı gardaş, mecburuz." Ali (6-10s, calm nod): "Haklısın Başkanım, dükkan kirası bile çıkmıyor." 10-12s: Both exchange a silent nod. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S01_SH04",
      perde: "Perde 1: Bahçe & Geliş (Akşam)",
      baslik: "Tanıtım 2: Ramazan & Mustafa",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, park halindeki araç camı yanı / yansıma",
      oyuncular: ["ramazan", "mustafa"],
      yuklenecekGorseller: ["ramazan_ref.jpg", "mustafa_ref.jpg"],
      hikaye: "Ramazan elinde tesbihiyle alçak sesle dua ederken Mustafa şişme yeleğiyle sırıtarak takılır; ikisi arasındaki samimi 'Düdük' şakası izleyiciye tanıtılır.",
      baglanti: "S01_SH03 ile eş zamanlı → S01_SH05'e bağlanır.",
      diyalog: "Mustafa: \"Düdük Ramazan, yine dua mı ediyorsun?\" | Ramazan: \"Sus düdük, niyetimiz temiz, borçtan kurtulalım yeter.\"",
      prompt: `12-second cinematic 16:9 medium two-shot framed closely beside the dark glossy side window of a parked van with subtle reflections, shot on 50mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette with icy-white streetlights and cold blue shadows, visible breath vapor, horizontal blue-white light streaks, shallow depth of field with elongated oval anamorphic bokeh in the blurred dark alley behind them.
Continuity: Both men are ALREADY on foot; no motorcycles in frame. EXACTLY 2 people in frame, no extra people, no masks, faces clearly matching the attached reference images:
On the LEFT (looking slightly down at his beads then turning screen-right): Ramazan (bearded man wearing black knitted skullcap, thin rectangular glasses, long black wool overcoat over dark gray sweater, dark trousers, slowly clicking wooden prayer beads in left hand and holding an unlit compact flashlight in right).
On the RIGHT (leaning slightly toward Ramazan, grinning playfully screen-left): Mustafa (man wearing black sleeveless quilted puffer vest over dark navy short-sleeve t-shirt, blue denim jeans, holding an empty black duffel bag).
Strict prop continuity: unarmed, no guns or weapons. Only the active speaker moves his lips; the listener keeps mouth closed.
Audio & Spoken Dialogue in natural friendly hushed Turkish: Subtle wooden bead clicks and cold wind; Mustafa (1-4s, teasing smile): "Düdük Ramazan, yine dua mı ediyorsun?" Ramazan (5-10s, serious yet affectionate): "Sus düdük, niyetimiz temiz, borçtan kurtulalım yeter." 10-12s: Mustafa suppresses a quiet chuckle. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S01_SH05",
      perde: "Perde 1: Bahçe & Geliş (Akşam)",
      baslik: "Tanıtım 3: Mehmet & Serkan",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, banka çelik yan kapısı önünde alçak-orta açı",
      oyuncular: ["mehmet", "serkan"],
      yuklenecekGorseller: ["mehmet_ref.jpg", "serkan_ref.jpg"],
      hikaye: "Mehmet elinde boş çantayla son derece uysal ve sadık görünür; Serkan omuzuna dokunup ekibe giriş işaretini verir.",
      baglanti: "S01_SH04'ten devam → Perde 2'ye (S02_SH01 Bankaya Giriş) bağlanır.",
      diyalog: "Mehmet: \"Civciv Ramazan Abi haklı, Başkanım ne derse o.\" | Serkan: \"Aferin Mehmet. Hadi beyler, kasa bizi bekler.\"",
      prompt: `12-second cinematic 16:9 low-medium two-shot beside the bank's dark steel side entrance door, shot on 50mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette, icy-white dim wall lamp above the door, visible breath vapor, horizontal blue-white light streaks, elongated oval anamorphic bokeh in the empty dark alley behind them.
Continuity: Both men are ALREADY on foot. EXACTLY 2 people in frame, no extra people, no masks, faces clearly matching the attached reference images:
On the LEFT (looking respectfully screen-right at Serkan): Mehmet (bearded man wearing dark charcoal knit beanie, thin round wire-frame glasses, dark charcoal hooded wool-fleece winter jacket, dark blue jeans, holding an empty black duffel bag).
On the RIGHT (looking screen-left at Mehmet, patting his shoulder at 6s): Serkan (salt-and-pepper haired man wearing medium-gray tailored wool pea coat over dark navy sweater, blue jeans, gold wristwatch on left wrist).
Strict prop continuity: unarmed, no guns or weapons. Only the active speaker speaks; the listener keeps mouth closed.
Audio & Spoken Dialogue in natural Turkish (cold outdoor acoustics): Mehmet (1-5s, innocent respectful tone): "Civciv Ramazan Abi haklı, Başkanım ne derse o." Serkan (6-10s, warm leadership tone): "Aferin Mehmet. Hadi beyler, kasa bizi bekler." 10-12s: Serkan gestures toward the steel door. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S02_SH01",
      perde: "Perde 2: Bankaya Giriş & Kasa (Akşam)",
      baslik: "Bankaya Giriş (Cam Arkası)",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, banka içinden cam kapıya bakan sabit açı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Ali kapı kilidini sessizce açar; 5'i tek sıra halinde, maskesiz yüzleri loş mavi ışıkta net görünecek şekilde banka lobisine süzülür.",
      baglanti: "S01_SH05'in kapısından içeri giriş → S02_SH02 ana hol sahnesine bağlanır.",
      diyalog: "— (Kilit tıklaması, cam kapı gıcırtısı ve sessiz adımlar)",
      prompt: `12-second cinematic 16:9 locked-off shot from INSIDE the dark marble bank lobby looking OUT through the tall glass entrance doors, shot on 35mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette: icy-white streetlight glowing outside, deep cool steel-blue shadows across polished dark marble floors inside, horizontal white flashlight lens flares cutting across the glass, elongated oval anamorphic bokeh in the blurred street behind them.
EXACTLY 5 men in total, no masks, faces visible and matching the attached reference images:
At 0-3s, Ali (dark navy hooded quilted puffer winter jacket, blue jeans, lockpick pouch) quietly unlocks the glass door from outside and swings it open. At 3-11s, all 5 men slip silently inside in single file with low-beam flashlights: Ali first, Serkan (medium-gray wool pea coat, blue jeans, gold wristwatch), Ramazan (black skullcap, rectangular glasses, long black wool overcoat, wooden prayer beads in left hand, flashlight in right), Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans, empty black duffel bag), and Mehmet (dark charcoal beanie, round wire-frame glasses, dark charcoal hooded jacket, dark blue jeans, empty black duffel bag). At 11-12s, Mehmet gently pulls the glass door shut. Strict prop continuity: unarmed, no guns or weapons. All mouths closed, no dialogue.
Audio & Sound Design: Metallic lock click, soft hydraulic sigh of glass door opening, muted rubber boot footsteps on marble floor, quiet door latch closing. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S02_SH02",
      perde: "Perde 2: Bankaya Giriş & Kasa (Akşam)",
      baslik: "Ana Holde Sakarlık Anı",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, mermer kolon arkasından gözetleme",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Mustafa karanlık mermer holde yürürken şerit bariyerine çarpar, düşmeden son anda iki eliyle yakalar; ekip donakalır, komik fısıltı yaşanır.",
      baglanti: "S02_SH01'den lobiye geçiş → S02_SH03 kasa koridoruna bağlanır.",
      diyalog: "Serkan: \"Dikkat et gardaş, sessiz olun!\" | Mustafa: \"Tamam Serkan Başkan, yakaladım!\"",
      prompt: `12-second cinematic 16:9 medium-wide shot peeking from behind a tall dark marble column in the immediate foreground-left inside the bank hall, shot on 50mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette with icy-white moonlight through high bank windows, sharp horizontal flashlight streaks, shallow depth of field with elongated oval anamorphic bokeh in the blurred dark lobby.
EXACTLY 5 men on foot, no masks, faces visible and matching the attached reference images:
0-3s: Serkan (medium-gray wool pea coat, blue jeans, gold watch) leads cautiously; Ali (dark navy hooded quilted puffer winter jacket, blue jeans), Ramazan (black skullcap, glasses, long black wool overcoat, wooden prayer beads, flashlight), and Mehmet (charcoal beanie, round glasses, charcoal hooded jacket, blue jeans, duffel bag) follow quietly.
3-5s: Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans, duffel bag) accidentally bumps a chrome velvet-rope stanchion; it wobbles dangerously and he lunges to catch it with both hands before it crashes. All 4 other men freeze instantly and whip their heads toward him.
Strict prop continuity: unarmed, no guns or weapons. Only the active speaker speaks; others keep mouths closed.
Audio & Spoken Dialogue in tense hushed Turkish (marble hall echo): Sharp metallic wobble of the stanchion at 3-4s, dead silence, then Serkan (6-8s, fierce urgent whisper): "Dikkat et gardaş, sessiz olun!" Mustafa (9-11s, breathless relieved whisper): "Tamam Serkan Başkan, yakaladım!" Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S02_SH03",
      perde: "Perde 2: Bankaya Giriş & Kasa (Akşam)",
      baslik: "Kasa Kilidi (Güvenlik Kamerası)",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "28mm anamorfik, en tepeden güvenlik kamerası köşe açısı",
      oyuncular: ["ali", "ramazan"],
      yuklenecekGorseller: ["ali_ref.jpg", "ali_yuz.jpg", "ramazan_ref.jpg"],
      hikaye: "Ali devasa çelik kasa kapısının kilidine eğilir, Ramazan elindeki feneri kilide tutarak yardım eder.",
      baglanti: "S02_SH02'den kasa koridoruna → S02_SH04 kilidin açılmasına bağlanır.",
      diyalog: "Ali: \"Ramo feneri şuraya tut, iki dakikada açıyorum.\" | Ramazan: \"Tamam gardaş, elini çabuk tut.\"",
      prompt: `12-second cinematic 16:9 high-angle overhead corner security-camera perspective looking down at a massive steel bank vault door at the end of a narrow corridor, shot on 28mm anamorphic cinema lens, locked-off camera. Midnight winter night, strict blue and white color palette with cold dim corridor light, bright horizontal white flashlight streak focused on the electronic keypad, elongated oval anamorphic bokeh in the blurred corridor edges.
Continuity: Inside the bank on foot. EXACTLY 2 people in frame, empty dark corridor behind them, no masks, faces recognizable and matching the attached reference images:
On the LEFT kneeling at the vault keypad: Ali (dark navy hooded quilted puffer winter jacket over a dark navy knit sweater, blue denim jeans, black leather boots, carefully working with a compact electronic lockpick tool).
On the RIGHT leaning beside him: Ramazan (bearded man in black knitted skullcap, thin rectangular glasses, long black wool overcoat, holding wooden prayer beads in his left hand while steadying his LED flashlight beam onto the keypad with his right).
Strict prop continuity: unarmed, no guns or weapons. Only active speaker moves lips.
Audio & Spoken Dialogue in quiet focused Turkish (tight corridor acoustics): Soft electronic beeps and quiet clicking, then Ali (1-5s, concentrated): "Ramo feneri şuraya tut, iki dakikada açıyorum." Ramazan (6-10s, steady whisper): "Tamam gardaş, elini çabuk tut." Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S02_SH04",
      perde: "Perde 2: Bankaya Giriş & Kasa (Akşam)",
      baslik: "Kasa Açılır, Mehmet'in Gözleri Parlar",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "85mm anamorfik yakın plan, kilitten ikili yüze yumuşak pan",
      oyuncular: ["ali", "mehmet"],
      yuklenecekGorseller: ["ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Kasa kilidi yeşil yanıp açılır. Ali sevinirken Mehmet'in gözlerindeki açgözlü parıltı (ihanetin ilk sinyali) görülür.",
      baglanti: "S02_SH03'ten kilidin açılışı → Perde 3'e (S03_SH01 Kasanın Açılması) bağlanır.",
      diyalog: "Ali: \"Tamamdır, kasa açıldı!\" | Mehmet: \"Vay be, helal sana gardaş!\"",
      prompt: `12-second cinematic 16:9 tight close-up shot starting on the steel bank vault electronic keypad turning from red to bright green with a heavy mechanical bolt click (0-3s), then panning smoothly up to a tight two-shot of Ali and Mehmet, shot on 85mm anamorphic cinema lens. Cold blue-white corridor lighting mixed with soft green LED light reflecting in their eyes, horizontal white-green anamorphic light streaks, shallow depth of field with elongated oval anamorphic bokeh.
EXACTLY 2 people in frame, no extra people, no masks, faces clearly matching the attached reference images:
On the LEFT: Ali (dark navy hooded quilted puffer winter jacket, blue jeans, lockpick tool put away) grinning with quiet relief as he grips the heavy steel vault wheel.
On the RIGHT: Mehmet (bearded man in dark charcoal knit beanie, thin round wire-frame glasses, dark charcoal hooded winter jacket, empty black duffel bag slung on shoulder) staring intensely at the vault wheel with a subtle greedy glint behind his round glasses.
Strict prop continuity: unarmed, no guns or weapons. Only the active speaker speaks.
Audio & Spoken Dialogue in hushed Turkish: Crisp electronic chime and heavy metallic bolt clunk at 2s; Ali (4-6s, proud whisper): "Tamamdır, kasa açıldı!" Mehmet (7-10s, overly impressed): "Vay be, helal sana gardaş!" 10-12s: Heavy creak as Ali begins turning the vault wheel. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH01",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "Altın Kasasının Açılışı",
      sure: 13,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, kasa içinden dışarı bakan geniş sinematik açı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Ağır çelik kapı aralanır, altın külçelerin sıcak sarı yansıması soğuk mavi koridorla kontrast oluşturup 5 arkadaşın yüzüne vurur.",
      baglanti: "S02_SH04'ten kapı açılışı → S03_SH02 altınların doldurulmasına bağlanır.",
      diyalog: "Serkan: \"İşte bu be! Dükkanlar kurtuldu gardaşlar!\"",
      prompt: `13-second cinematic 16:9 wide shot positioned INSIDE the dark bank gold vault looking outward as the massive thick steel door swings slowly open (0-5s), shot on 35mm anamorphic cinema lens. Foreground-left and foreground-right: blurred glistening stacks of stacked gold bars reflecting warm golden light; Background corridor: cold blue-white winter night tone contrasting dramatically with the warm golden glow illuminating all 5 faces, horizontal golden-blue light streaks, elongated oval anamorphic bokeh.
EXACTLY 5 men standing at the vault doorway, no masks, faces clearly matching the attached reference images:
Center-front: Serkan (salt-and-pepper haired man in medium-gray wool pea coat, blue jeans, gold wristwatch); beside him Ali (dark navy hooded quilted puffer winter jacket, blue jeans), Ramazan (black skullcap, rectangular glasses, long black wool overcoat, wooden prayer beads, flashlight), Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans, black duffel bag), and Mehmet (charcoal beanie, round glasses, charcoal hooded jacket, dark blue jeans, black duffel bag).
Strict prop continuity: unarmed, no guns or weapons. Only Serkan speaks; the other 4 stare in breathless awe with mouths closed.
Audio & Spoken Dialogue in natural Turkish (metallic vault reverb): Heavy slow steel door groan at 0-5s, stunned silence, then Serkan (6-10s, amazed and triumphant): "İşte bu be! Dükkanlar kurtuldu gardaşlar!" 10-13s: Excited footsteps stepping into the vault. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH02",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "Altınları Doldurma & Şakalaşma",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, kasa içi orta ikili plan",
      oyuncular: ["mustafa", "ramazan"],
      yuklenecekGorseller: ["mustafa_ref.jpg", "ramazan_ref.jpg"],
      hikaye: "Mustafa ve Ramazan altın külçeleri iki siyah çantaya doldururken kuyumculuk mesleğine yakışan tatlı bir atışma yaparlar.",
      baglanti: "S03_SH01'den kasa içine → S03_SH03 çıkış hazırlığına bağlanır.",
      diyalog: "Mustafa: \"Düdük Ramazan, şunların sarısına bak, gözüm kamaştı!\" | Ramazan: \"Abartma düdük, terazide tartmadan sevinme, doldur çabuk.\"",
      prompt: `12-second cinematic 16:9 medium two-shot inside the bank gold vault, shot on 50mm anamorphic cinema lens, subtle energetic handheld movement. Warm golden light bouncing off stacked gold bars onto their faces, contrasting with cool blue-white shadows in the vault corners, horizontal golden-white light streaks, shallow depth of field with elongated oval anamorphic bokeh in the blurred gold shelves behind them.
EXACTLY 2 people in frame, no extra people, no masks, faces clearly matching the attached reference images:
On the LEFT (looking at the gold then grinning screen-right): Mustafa (man in black sleeveless quilted puffer vest over dark navy short-sleeve t-shirt, blue jeans) rapidly scooping heavy shining gold bars into an open black duffel bag.
On the RIGHT (looking screen-left at Mustafa while packing briskly): Ramazan (bearded man in black knitted skullcap, thin rectangular glasses, long black wool overcoat, wooden prayer beads looped around left wrist) holding open a second black duffel bag and stacking gold bars neatly inside.
Strict prop continuity: unarmed, no guns or weapons. Only the active speaker speaks.
Audio & Spoken Dialogue in lively friendly Turkish (vault acoustics): Heavy metallic clinking of gold bars dropping into canvas bags; Mustafa (1-5s, amazed grin): "Düdük Ramazan, şunların sarısına bak, gözüm kamaştı!" Ramazan (6-11s, pragmatic and brisk): "Abartma düdük, terazide tartmadan sevinme, doldur çabuk." Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH03",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "Çıkış Hazırlığı: Mehmet Çantaları Alır",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, kasa eşiğinden alt açı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Serkan altın saatine bakıp çıkış emri verir. İki dolu altın çantasının ikisi de en arkadaki Mehmet'in elindedir.",
      baglanti: "S03_SH02'den çantaların dolması → S03_SH04 ihanet anına bağlanır.",
      diyalog: "Serkan: \"Yeter gardaşlar, çıkışa! Mehmet, o çantayı sıkı tut.\" | Mehmet: \"Merak etme Başkanım, canım gibi korurum.\"",
      prompt: `12-second cinematic 16:9 low-angle shot positioned at the vault threshold looking slightly upward, shot on 35mm anamorphic cinema lens. Cold blue-white bank corridor light in front contrasts with warm golden glow behind them inside the vault, horizontal blue-white light streaks, shallow depth of field with elongated oval anamorphic bokeh.
EXACTLY 5 men on foot, no masks, faces clearly visible and matching the attached reference images:
Foreground-left: Serkan (salt-and-pepper haired man in medium-gray tailored wool pea coat, blue jeans, checking the gold wristwatch on his left wrist at 0-2s) motions briskly toward the corridor exit.
Midground: Ramazan (black skullcap, rectangular glasses, long black wool overcoat, wooden prayer beads, flashlight), Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans), and Ali (dark navy hooded quilted puffer winter jacket, blue jeans) turn toward the exit with empty hands.
Slightly behind them in center-right: Mehmet (bearded man in dark charcoal knit beanie, round wire-frame glasses, dark charcoal hooded jacket, blue jeans) grips BOTH heavy black duffel bags packed with gold, darting a quick sly glance toward the opposite side corridor.
Strict prop continuity: unarmed, no guns or weapons; BOTH heavy gold duffel bags are strictly in Mehmet's hands. Only active speaker speaks.
Audio & Spoken Dialogue in natural Turkish: Heavy zipper closing and footsteps; Serkan (1-6s, urgent): "Yeter gardaşlar, çıkışa! Mehmet, o çantayı sıkı tut." Mehmet (7-11s, overly innocent): "Merak etme Başkanım, canım gibi korurum." Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH04",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "İhanet! Mehmet Gülerek Kaçar",
      sure: 13,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, koridorda dinamik takip çekimi",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Öndeki 4'lü ana çıkışa yürürken arkadaki Mehmet aniden ters yöndeki acil çıkış kapısına koşar, altınları kapıp gülerek fırlar.",
      baglanti: "S03_SH03'ten yürüyüş → S03_SH05 ara sokakta motorla kaçışa bağlanır.",
      diyalog: "Mehmet (gülerek): \"Hadi size kolay gelsin, altınlar Memo'ya kaldı ahaha!\"",
      prompt: `13-second cinematic 16:9 dynamic handheld tracking shot inside the dark blue-white winter-lit bank corridor, shot on 35mm anamorphic cinema lens. Strict blue and white color palette with cool dim overhead emergency lights, horizontal blue-white light streaks, shallow depth of field with elongated oval anamorphic bokeh in the corridor lights.
EXACTLY 5 men on foot, no masks, faces clearly visible and matching the attached reference images:
0-4s: Serkan (medium-gray wool pea coat, blue jeans), Ramazan (black skullcap, glasses, long black wool overcoat), Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans), and Ali (dark navy hooded quilted puffer winter jacket, blue jeans) walk swiftly forward toward the main exit. Mehmet (dark charcoal beanie, round glasses, dark charcoal hooded jacket, blue jeans) lags two steps behind gripping BOTH heavy black gold-filled duffel bags.
4-13s: Suddenly Mehmet spins 180 degrees and sprints in the OPPOSITE direction toward the side emergency exit door, slamming the crash bar open and bursting outside laughing wickedly while the other 4 spin around in shock and sprint after him.
Strict prop continuity: unarmed, no guns or weapons; Mehmet carries BOTH black duffel bags. Only Mehmet speaks; the other 4 shout silently/gasp in shock.
Audio & Spoken Dialogue in natural Turkish (corridor reverb): Fast running footsteps, loud metallic slam of the emergency door; Mehmet (5-10s, laughing wickedly while sprinting): "Hadi size kolay gelsin, altınlar Memo'ya kaldı ahaha!" Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH05",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "Motorla Kaçış (Sokak Lambası Arkası)",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, sokak lambası direği arkasından geniş açı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali", "mehmet"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg", "mehmet_ref.jpg"],
      hikaye: "Mehmet ara sokaktaki motorlardan birine atlayıp altınlarla gazlar; 2 saniye sonra kapıdan fırlayan 4 arkadaş arkasından bakakalır.",
      baglanti: "S03_SH04'ün kapı çıkışı → S03_SH06'da Mehmet'siz 4 kişinin donakalmasına bağlanır.",
      diyalog: "— (Motor egzoz sesi, lastik gıcırtısı ve uzaklaşan kahkaha)",
      prompt: `12-second cinematic 16:9 wide shot framed partially from behind a tall dark iron streetlamp pole in the immediate foreground-left inside the winter alleyway behind the bank, shot on 35mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette, icy-white streetlights reflecting on wet black asphalt, freezing mist, horizontal blue-white light streaks, elongated oval anamorphic bokeh in the misty street behind them.
Continuity: 5 unmanned motorcycles stand parked along the alley wall.
0-6s: Mehmet (bearded man in dark charcoal beanie, round wire-frame glasses, dark charcoal hooded jacket, blue jeans, no mask) bursts out of the bank's side steel door carrying BOTH heavy black duffel bags, leaps onto the nearest parked motorcycle, secures both bags in front of him, fires up the engine, and rockets away down the misty blue-white alley leaving a glowing red taillight trail.
7-12s: Two seconds too late, EXACTLY 4 men—Serkan (medium-gray wool pea coat, blue jeans), Ramazan (black skullcap, glasses, long black wool overcoat), Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans), and Ali (dark navy hooded quilted puffer winter jacket, blue jeans)—burst out of the same door and skid to a dead stop staring down the empty street. 4 motorcycles remain parked and unmanned. Strict prop continuity: unarmed, no guns or weapons.
Audio & Sound Design: Steel door banging open, roaring motorcycle engine ignition, screeching tire acceleration fading into the distance with faint echoing laughter, cold winter wind. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH06",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "Sokak Lambası Altında Şaşkın 4'lü",
      sure: 13,
      durum: "Prompt Hazır",
      aci: "50mm anamorfik, sokak lambası altında orta grup planı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg"],
      hikaye: "Mehmet artık yoktur. Geride kalan 4 kafadar soğukta nefesleri buharlaşarak boş sokağa bakar ve meşhur repliği söyler.",
      baglanti: "S03_SH05'ten devam (Mehmet YOK) → S03_SH07 final kapanışına bağlanır.",
      diyalog: "Mustafa: \"Bu Mehmet düdüğünden de ancak bu beklenirdi!\" | Ali: \"Memo bizi fena sattı Başkanım...\"",
      prompt: `13-second cinematic 16:9 medium group shot under a cold flickering icy-white streetlight in the empty winter alleyway, shot on 50mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette, visible white breath vapor rising in the freezing air, wet black asphalt, horizontal blue-white light streaks, shallow depth of field with elongated oval anamorphic bokeh in the empty street behind them.
Continuity: Mehmet is COMPLETELY GONE; 4 unmanned dark motorcycles remain parked behind them. EXACTLY 4 men standing side-by-side in frame, no extra people, no masks, faces clearly matching the attached reference images:
Serkan (salt-and-pepper haired man in medium-gray tailored wool pea coat, blue jeans, gold wristwatch), Ramazan (bearded man in black skullcap, rectangular glasses, long black wool overcoat, wooden prayer beads in hand), Mustafa (man in black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans), and Ali (man in dark navy hooded quilted puffer winter jacket, blue jeans).
Strict prop continuity: unarmed, no guns or weapons, NO duffel bags left. All 4 stand frozen staring down the empty street. Only the active speaker moves lips; the other 3 keep mouths closed.
Audio & Spoken Dialogue in stunned frustrated Turkish (cold outdoor night acoustics): Distant fading motorcycle hum, cold winter wind; Mustafa (2-6s, shaking head in disbelief): "Bu Mehmet düdüğünden de ancak bu beklenirdi!" Ali (7-11s, dry deadpan): "Memo bizi fena sattı Başkanım..." 11-13s: Heavy cold silence, audible breath exhales. Realistic 35mm film grain, no text, no watermarks.`
    },
    {
      id: "S03_SH07",
      perde: "Perde 3: İhanet & Final (Akşam)",
      baslik: "Final: En Tepeden Yükselen Kapanış",
      sure: 12,
      durum: "Prompt Hazır",
      aci: "35mm anamorfik, yavaşça geriye ve yukarı yükselen vinç açısı",
      oyuncular: ["serkan", "ramazan", "mustafa", "ali"],
      yuklenecekGorseller: ["serkan_ref.jpg", "ramazan_ref.jpg", "mustafa_ref.jpg", "ali_ref.jpg", "ali_yuz.jpg"],
      hikaye: "Ramazan iç çeker, Serkan acı bir gülümsemeyle sabah dükkanı açacaklarını söyler; kamera yavaşça yükselip uzaklaşır.",
      baglanti: "S03_SH06'dan devam → Tekrar Günümüz Mahkeme Odası'na (Avukat Orhan'ın savunmasına ve Savcı'ya) dönüşe bağlanır.",
      diyalog: "Ramazan: \"Yine elde var sıfır, hayırlı işler...\" | Serkan: \"Hadi dağılın gardaşlar, sabah dükkanı açacağız.\"",
      prompt: `12-second cinematic 16:9 slow crane pull-back rising steadily backward and upward toward an overhead angle in the cold winter alleyway, shot on 35mm anamorphic cinema lens. Midnight winter night, strict blue and white color palette, wet asphalt reflecting icy-white streetlights, horizontal blue-white light streaks, elongated oval anamorphic bokeh in the blurred city edges, visible cold breath vapor.
Continuity: Mehmet is GONE; EXACTLY 4 men standing under the streetlight, 4 dark unmanned motorcycles parked behind them, no masks, faces matching the attached reference images:
Serkan (medium-gray wool pea coat, blue jeans), Ramazan (black skullcap, glasses, long black wool overcoat, wooden prayer beads), Mustafa (black sleeveless puffer vest over navy short-sleeve t-shirt, blue jeans), and Ali (dark navy hooded quilted puffer winter jacket, blue jeans).
Strict prop continuity: unarmed, no guns or weapons, no duffel bags. Only the active speaker moves lips.
Audio & Spoken Dialogue in dry resigned Turkish (cold outdoor acoustics): Cold night wind; Ramazan (1-5s, sighing and shaking head): "Yine elde var sıfır, hayırlı işler..." Serkan (6-10s, dry bitter smile, turning toward them): "Hadi dağılın gardaşlar, sabah dükkanı açacağız." 10-12s: Slow footsteps turning toward their parked motorcycles as the camera rises high into the blue-white night. Realistic 35mm film grain, no text, no watermarks.`
    }
  ]
};
