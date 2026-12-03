/* SARA VIA Concierge v2 - guided on-device travel assistant.
   Rule-based, multilingual, remembers the chat context, fills the booking form.
   No backend, no AI API, no keys. The UI labels it honestly as a guided assistant. */
(() => {
  'use strict';

  const UI = {
    en: { title: 'SARA VIA Concierge', sub: 'Guided on-device assistant', ph: 'Ask about trips, Pi payments, partnerships...', send: 'Send', open: 'Chat with the concierge', close: 'Close chat', typing: 'typing', plan: 'Build my plan', fill: 'Fill my booking form', filled: 'Done - I filled the booking form with what we discussed. Review it and continue when ready.', askDest: 'Lovely. Where would you like to go?', askWhen: 'When are you thinking of traveling?', noted: 'Noted.', guided: 'Guided assistant - answers follow built-in travel knowledge, not a live AI.' },
    ar: { title: 'كونسيرج SARA VIA', sub: 'مساعد إرشادي يعمل على جهازك', ph: 'اسأل عن الرحلات، مدفوعات Pi، الشراكات...', send: 'إرسال', open: 'تحدث مع الكونسيرج', close: 'إغلاق المحادثة', typing: 'يكتب', plan: 'ابنِ خطتي', fill: 'املأ نموذج الحجز', filled: 'تم - ملأت نموذج الحجز بما تحدثنا عنه. راجعه وتابع عندما تكون جاهزاً.', askDest: 'جميل. إلى أين تود السفر؟', askWhen: 'متى تنوي السفر؟', noted: 'سجلّت ذلك.', guided: 'مساعد إرشادي - الإجابات من معرفة سفر مدمجة وليست ذكاءً اصطناعياً مباشراً.' },
    tr: { title: 'SARA VIA Concierge', sub: 'Cihaz üzerinde rehberli asistan', ph: 'Geziler, Pi ödemeleri, ortaklıklar hakkında sorun...', send: 'Gönder', open: 'Concierge ile sohbet et', close: 'Sohbeti kapat', typing: 'yazıyor', plan: 'Planımı oluştur', fill: 'Rezervasyon formumu doldur', filled: 'Tamam - konuştuklarımızla formu doldurdum. İnceleyip devam edebilirsiniz.', askDest: 'Harika. Nereye gitmek istersiniz?', askWhen: 'Ne zaman seyahat etmeyi düşünüyorsunuz?', noted: 'Not ettim.', guided: 'Rehberli asistan - yanıtlar canlı bir yapay zekâ değil, yerleşik seyahat bilgisine dayanır.' },
    es: { title: 'Concierge SARA VIA', sub: 'Asistente guiado en tu dispositivo', ph: 'Pregunta sobre viajes, pagos Pi, alianzas...', send: 'Enviar', open: 'Chatear con el concierge', close: 'Cerrar chat', typing: 'escribiendo', plan: 'Crear mi plan', fill: 'Rellenar mi formulario', filled: 'Listo - rellené el formulario con lo que hablamos. Revísalo y continúa cuando quieras.', askDest: 'Genial. ¿A dónde te gustaría ir?', askWhen: '¿Cuándo piensas viajar?', noted: 'Anotado.', guided: 'Asistente guiado - las respuestas usan conocimiento de viajes integrado, no una IA en vivo.' },
    de: { title: 'SARA VIA Concierge', sub: 'Geführter Assistent auf deinem Gerät', ph: 'Fragen zu Reisen, Pi-Zahlungen, Partnerschaften...', send: 'Senden', open: 'Mit dem Concierge chatten', close: 'Chat schließen', typing: 'schreibt', plan: 'Meinen Plan erstellen', fill: 'Buchungsformular ausfüllen', filled: 'Fertig - ich habe das Formular mit unseren Angaben ausgefüllt. Prüfe es und fahre fort, wenn du bereit bist.', askDest: 'Sehr gut. Wohin soll es gehen?', askWhen: 'Wann möchtest du reisen?', noted: 'Notiert.', guided: 'Geführter Assistent - Antworten stammen aus integriertem Reisewissen, nicht von einer Live-KI.' },
    hi: { title: 'SARA VIA कंसीयज', sub: 'आपके डिवाइस पर निर्देशित सहायक', ph: 'यात्रा, Pi भुगतान, साझेदारी के बारे में पूछें...', send: 'भेजें', open: 'कंसीयज से चैट करें', close: 'चैट बंद करें', typing: 'लिख रहा है', plan: 'मेरी योजना बनाएं', fill: 'मेरा बुकिंग फ़ॉर्म भरें', filled: 'हो गया - हमारी बातचीत के अनुसार फ़ॉर्म भर दिया। समीक्षा करें और जारी रखें।', askDest: 'बहुत अच्छा। आप कहाँ जाना चाहेंगे?', askWhen: 'आप कब यात्रा करना चाहेंगे?', noted: 'नोट किया।', guided: 'निर्देशित सहायक - उत्तर अंतर्निहित यात्रा ज्ञान पर आधारित हैं, लाइव AI नहीं।' },
    zh: { title: 'SARA VIA 礼宾', sub: '设备端引导式助手', ph: '询问旅行、Pi 支付、合作事宜...', send: '发送', open: '与礼宾聊天', close: '关闭聊天', typing: '正在输入', plan: '生成我的行程', fill: '填写我的预订表单', filled: '完成 - 我已按我们的讨论填写预订表单。请查看后继续。', askDest: '好的。您想去哪里？', askWhen: '您打算什么时候出行？', noted: '已记下。', guided: '引导式助手 - 回答基于内置旅行知识，并非实时 AI。' },
    ja: { title: 'SARA VIA コンシェルジュ', sub: 'デバイス上のガイド付きアシスタント', ph: '旅行、Pi決済、パートナーシップについて聞く...', send: '送信', open: 'コンシェルジュとチャット', close: 'チャットを閉じる', typing: '入力中', plan: 'プランを作成', fill: '予約フォームに入力', filled: '完了 - お話しした内容で予約フォームに入力しました。確認して進んでください。', askDest: 'いいですね。どこへ行きたいですか？', askWhen: 'いつ旅行の予定ですか？', noted: 'メモしました。', guided: 'ガイド付きアシスタント - 回答は内蔵の旅行知識に基づき、ライブAIではありません。' },
    fr: { title: 'Concierge SARA VIA', sub: 'Assistant guidé sur votre appareil', ph: 'Questions sur les voyages, paiements Pi, partenariats...', send: 'Envoyer', open: 'Discuter avec le concierge', close: 'Fermer le chat', typing: 'écrit', plan: 'Créer mon plan', fill: 'Remplir mon formulaire', filled: 'C\'est fait - j\'ai rempli le formulaire avec nos échanges. Vérifiez-le puis continuez.', askDest: 'Parfait. Où souhaitez-vous aller ?', askWhen: 'Quand pensez-vous voyager ?', noted: 'C\'est noté.', guided: 'Assistant guidé - les réponses viennent d\'une base de connaissances intégrée, pas d\'une IA en direct.' },
    pt: { title: 'Concierge SARA VIA', sub: 'Assistente guiado no seu dispositivo', ph: 'Pergunte sobre viagens, pagamentos Pi, parcerias...', send: 'Enviar', open: 'Conversar com o concierge', close: 'Fechar chat', typing: 'digitando', plan: 'Criar meu plano', fill: 'Preencher meu formulário', filled: 'Pronto - preenchi o formulário com o que conversamos. Revise e continue quando quiser.', askDest: 'Ótimo. Para onde você quer ir?', askWhen: 'Quando você pretende viajar?', noted: 'Anotado.', guided: 'Assistente guiado - as respostas usam conhecimento de viagem integrado, não uma IA ao vivo.' },
    ru: { title: 'Консьерж SARA VIA', sub: 'Помощник на вашем устройстве', ph: 'Спросите о поездках, платежах Pi, партнёрстве...', send: 'Отправить', open: 'Чат с консьержем', close: 'Закрыть чат', typing: 'печатает', plan: 'Составить мой план', fill: 'Заполнить форму брони', filled: 'Готово - я заполнил форму по нашему разговору. Проверьте и продолжайте.', askDest: 'Отлично. Куда хотите поехать?', askWhen: 'Когда планируете путешествие?', noted: 'Записал.', guided: 'Помощник-гид - ответы основаны на встроенных знаниях о путешествиях, а не на живом ИИ.' },
    it: { title: 'Concierge SARA VIA', sub: 'Assistente guidato sul tuo dispositivo', ph: 'Chiedi di viaggi, pagamenti Pi, partnership...', send: 'Invia', open: 'Chatta con il concierge', close: 'Chiudi chat', typing: 'sta scrivendo', plan: 'Crea il mio piano', fill: 'Compila il modulo', filled: 'Fatto - ho compilato il modulo con quanto detto. Controllalo e procedi quando vuoi.', askDest: 'Perfetto. Dove vorresti andare?', askWhen: 'Quando pensi di viaggiare?', noted: 'Preso nota.', guided: 'Assistente guidato - le risposte usano conoscenza di viaggio integrata, non un\'IA live.' },
    id: { title: 'Konsierge SARA VIA', sub: 'Asisten terpandu di perangkat Anda', ph: 'Tanya tentang perjalanan, pembayaran Pi, kemitraan...', send: 'Kirim', open: 'Chat dengan konsierge', close: 'Tutup chat', typing: 'mengetik', plan: 'Buat rencana saya', fill: 'Isi formulir saya', filled: 'Selesai - formulir sudah saya isi sesuai pembicaraan kita. Periksa dan lanjutkan.', askDest: 'Bagus. Mau pergi ke mana?', askWhen: 'Kapan rencana bepergian?', noted: 'Dicatat.', guided: 'Asisten terpandu - jawaban memakai pengetahuan perjalanan bawaan, bukan AI langsung.' },
    ur: { title: 'SARA VIA کونسیئرج', sub: 'آپ کے ڈیوائس پر رہنما اسسٹنٹ', ph: 'سفر، Pi ادائیگیوں، شراکتوں کے بارے میں پوچھیں...', send: 'بھیجیں', open: 'کونسیئرج سے بات کریں', close: 'چیٹ بند کریں', typing: 'لکھ رہا ہے', plan: 'میرا پلان بنائیں', fill: 'میری بکنگ فارم بھریں', filled: 'ہو گیا - ہماری گفتگو کے مطابق فارم بھر دیا۔ جائزہ لیں اور جاری رکھیں۔', askDest: 'بہت خوب۔ کہاں جانا چاہیں گے؟', askWhen: 'کب سفر کا ارادہ ہے؟', noted: 'نوٹ کر لیا۔', guided: 'رہنما اسسٹنٹ - جوابات بلٹ اِن سفری معلومات پر مبنی ہیں، لائیو AI نہیں۔' },
    bn: { title: 'SARA VIA কনসিয়ার্জ', sub: 'আপনার ডিভাইসে গাইডেড সহকারী', ph: 'ভ্রমণ, Pi পেমেন্ট, পার্টনারশিপ নিয়ে জিজ্ঞাসা করুন...', send: 'পাঠান', open: 'কনসিয়ার্জের সাথে চ্যাট করুন', close: 'চ্যাট বন্ধ করুন', typing: 'লিখছে', plan: 'আমার প্ল্যান বানান', fill: 'আমার বুকিং ফর্ম পূরণ করুন', filled: 'হয়ে গেছে - আমাদের আলাপ অনুযায়ী ফর্ম পূরণ করেছি। দেখে এগিয়ে যান।', askDest: 'চমৎকার। কোথায় যেতে চান?', askWhen: 'কখন ভ্রমণের পরিকল্পনা?', noted: 'নোট করা হলো।', guided: 'গাইডেড সহকারী - উত্তরগুলো অন্তর্নির্মিত ভ্রমণ জ্ঞান থেকে, লাইভ AI নয়।' },
    fa: { title: 'کنسیرژ SARA VIA', sub: 'دستیار راهنمای روی دستگاه شما', ph: 'درباره سفر، پرداخت Pi، شراکت بپرسید...', send: 'ارسال', open: 'گفتگو با کنسیرژ', close: 'بستن گفتگو', typing: 'در حال نوشتن', plan: 'برنامه من را بساز', fill: 'فرم رزرو را پر کن', filled: 'انجام شد - فرم را بر اساس گفتگویمان پر کردم. بررسی و ادامه دهید.', askDest: 'عالی. کجا می‌خواهید بروید؟', askWhen: 'چه زمانی قصد سفر دارید؟', noted: 'یادداشت شد.', guided: 'دستیار راهنما - پاسخ‌ها بر اساس دانش سفر داخلی است، نه هوش مصنوعی زنده.' },
    ko: { title: 'SARA VIA 컨시어지', sub: '기기 내 가이드 어시스턴트', ph: '여행, Pi 결제, 파트너십에 대해 물어보세요...', send: '보내기', open: '컨시어지와 채팅', close: '채팅 닫기', typing: '입력 중', plan: '내 플랜 만들기', fill: '예약 양식 채우기', filled: '완료 - 대화 내용으로 예약 양식을 채웠습니다. 확인 후 진행하세요.', askDest: '좋아요. 어디로 가고 싶으세요?', askWhen: '언제 여행하실 예정인가요?', noted: '메모했습니다.', guided: '가이드 어시스턴트 - 답변은 내장된 여행 지식 기반이며 실시간 AI가 아닙니다.' },
    vi: { title: 'Concierge SARA VIA', sub: 'Trợ lý hướng dẫn trên thiết bị', ph: 'Hỏi về chuyến đi, thanh toán Pi, đối tác...', send: 'Gửi', open: 'Trò chuyện với concierge', close: 'Đóng trò chuyện', typing: 'đang nhập', plan: 'Tạo kế hoạch của tôi', fill: 'Điền form đặt chỗ', filled: 'Xong - tôi đã điền form theo trao đổi của chúng ta. Kiểm tra rồi tiếp tục nhé.', askDest: 'Tuyệt. Bạn muốn đi đâu?', askWhen: 'Bạn dự định đi khi nào?', noted: 'Đã ghi nhận.', guided: 'Trợ lý hướng dẫn - câu trả lời dựa trên kiến thức du lịch tích hợp, không phải AI trực tiếp.' },
    nl: { title: 'SARA VIA Concierge', sub: 'Begeleide assistent op je apparaat', ph: 'Vragen over reizen, Pi-betalingen, partnerschappen...', send: 'Versturen', open: 'Chat met de concierge', close: 'Chat sluiten', typing: 'typt', plan: 'Maak mijn plan', fill: 'Vul mijn boekingsformulier in', filled: 'Klaar - ik heb het formulier ingevuld met wat we bespraken. Controleer en ga verder.', askDest: 'Leuk. Waar wil je heen?', askWhen: 'Wanneer wil je reizen?', noted: 'Genoteerd.', guided: 'Begeleide assistent - antwoorden komen uit ingebouwde reiskennis, geen live AI.' },
    pl: { title: 'Konsjerż SARA VIA', sub: 'Asystent na Twoim urządzeniu', ph: 'Zapytaj o podróże, płatności Pi, partnerstwa...', send: 'Wyślij', open: 'Czat z konsjerżem', close: 'Zamknij czat', typing: 'pisze', plan: 'Ułóż mój plan', fill: 'Wypełnij mój formularz', filled: 'Gotowe - wypełniłem formularz na podstawie rozmowy. Sprawdź i kontynuuj.', askDest: 'Świetnie. Dokąd chcesz pojechać?', askWhen: 'Kiedy planujesz podróż?', noted: 'Zanotowane.', guided: 'Asystent prowadzący - odpowiedzi opierają się na wbudowanej wiedzy podróżniczej, nie na żywej AI.' }
  };

  const KB = [
    { id: 'greet', kw: ['hello', 'hi', 'hey', 'salam', 'merhaba', 'hola', 'bonjour', 'hallo', 'ciao', 'привет', 'مرحبا', 'اهلا', 'أهلا', 'السلام', 'selam', 'namaste', 'こんにちは', '你好', '안녕'],
      a: { en: "Welcome to SARA VIA. I can help with flights, hotels, cruises, experiences, transfers, Pi payments and partner applications. What are you dreaming of?",
           ar: 'أهلاً بك في SARA VIA. أستطيع مساعدتك في الرحلات الجوية والفنادق والكروز والتجارب والتنقلات ومدفوعات Pi وطلبات الشراكة. ما الذي تحلم به؟' } },
    { id: 'book', kw: ['book', 'booking', 'reserve', 'reservation', 'احجز', 'حجز', 'buchen', 'reservar', 'réserver', 'prenotare', 'reservar', 'бронь', 'бронировать', 'rezervasyon', '予約', '预订', '예약', 'حجوزات'],
      a: { en: "Let's plan it. Tell me your destination and dates, or tap '" + 'Build my plan' + "' once the booking form is filled - I will summarize everything for you.",
           ar: 'لنخطط لها. أخبرني بالوجهة والتواريخ، أو اضغط «ابنِ خطتي» بعد ملء نموذج الحجز - وسألخص كل شيء لك.' }, follow: 'book' },
    { id: 'flights', kw: ['flight', 'flights', 'plane', 'airline', 'طيران', 'رحلة', 'رحلات', 'طائرة', 'flug', 'vuelo', 'vol', 'volo', 'uçuş', 'полет', 'рейс', 'penerbangan', ' flight', '航班', 'フライト', '항공'],
      a: { en: 'Flights are a core part of SARA VIA. Use the booking form at the top to search routes, or tell me where you are flying and I will fill it for you.',
           ar: 'الرحلات الجوية جزء أساسي من SARA VIA. استخدم نموذج الحجز في الأعلى للبحث عن المسارات، أو أخبرني بوجهتك وسأملؤه لك.' }, follow: 'book' },
    { id: 'hotels', kw: ['hotel', 'hotels', 'stay', 'stays', 'resort', 'فندق', 'فنادق', 'إقامة', 'منتجع', 'otel', 'hôtel', 'albergo', 'отель', 'فنادق', '酒店', 'ホテル', '호텔', 'accommodation'],
      a: { en: 'From boutique riads to seven-star icons. The Stays section shows what is coming, and the booking form captures your dates and guests.',
           ar: 'من الرياضات البوتيك إلى الأيقونات السبع نجوم. قسم الإقامات يعرض ما هو قادم، ونموذج الحجز يسجل تواريخك وضيوفك.' }, follow: 'book' },
    { id: 'cruises', kw: ['cruise', 'cruises', 'ship', 'كروز', 'رحلة بحرية', 'kreuzfahrt', 'crucero', 'croisière', 'crociera', 'круиз', 'gemi', 'クルーズ', '游轮', '크루즈'],
      a: { en: 'Cruises are part of the SARA VIA collection - ocean and river journeys with curated experiences on board.',
           ar: 'الكروز جزء من مجموعة SARA VIA - رحلات بحرية ونهرية مع تجارب منتقاة على متنها.' } },
    { id: 'experiences', kw: ['experience', 'experiences', 'activity', 'activities', 'tour', 'tours', 'تجربة', 'تجارب', 'جولة', 'aktivität', 'actividad', 'activité', 'attività', 'tur ', 'опыт', 'تجارب', '体验', '体験', '액티비티'],
      a: { en: 'Experiences are curated activities - desert safaris, cooking classes, private guides. Tell me your vibe and I can match destinations too.',
           ar: 'التجارب أنشطة منتقاة - سفاري صحراوي، دروس طبخ، مرشدون خاصون. أخبرني بمزاجك وسأطابق لك وجهات أيضاً.' } },
    { id: 'transfers', kw: ['transfer', 'transfers', 'airport', 'taxi', 'driver', 'car', 'توصيل', 'مطار', 'سائق', 'سيارة', 'navette', 'трансфер', '接送', '送迎', '픽업'],
      a: { en: 'Airport transfers and private drivers will be bookable in the platform. For now, note them in your booking request.',
           ar: 'التنقلات من المطار والسائقون الخاصون ستكون متاحة للحجز في المنصة. حالياً، اذكرها في طلب الحجز.' } },
    { id: 'pi', kw: ['pi ', ' pi', 'π', 'payment', 'pay', 'باي', 'دفع', 'مدفوعات', 'paiement', 'pagamento', 'zahlung', 'pago', 'ödeme', 'платеж', 'pembayaran', '支付', '支払い', '결제', ' pi؟'],
      a: { en: 'SARA VIA uses Pi sign-in. Payments use Test-Pi on the Pi Testnet only. No real Pi or money moves. Your Pi password or seed is never asked anywhere in this app.',
           ar: 'SARA VIA يستخدم تسجيل الدخول بـ Pi. المدفوعات غير مفعّلة بعد: هذه نسخة تجريبية. لن يُطلب منك رمز Pi أو العبارة السرية في أي مكان داخل التطبيق.' } },
    { id: 'demo', kw: ['demo', 'testnet', 'mainnet', 'sandbox', 'اختبار', 'شبكة'],
      a: { en: 'This is a demo preview. Payments use Test-Pi on the Pi Testnet only. No real Pi or money moves, and no real travel services are sold yet.',
           ar: 'هذه نسخة تجريبية. تسجيل الدخول بـ Pi يعمل، لكن المدفوعات متوقفة حالياً ولا تُباع خدمات سفر حقيقية بعد.' } },
    { id: 'partner', kw: ['partner', 'partnership', 'provider', 'business', 'شريك', 'شراكة', 'مورّد', 'مزود', 'عمل', 'تجاري', 'ortak', 'socio', 'partenaire', 'partner', 'партнер', 'mitra', '合作', 'パートナー', '파트너'],
      a: { en: 'Service providers apply through the partner section below: three steps, a short review, and your application goes straight to the SARA VIA team.',
           ar: 'مقدمو الخدمات يتقدمون عبر قسم الشركاء بالأسفل: ثلاث خطوات ومراجعة قصيرة، ويصل طلبك مباشرة إلى فريق SARA VIA.' }, act: '#providers' },
    { id: 'security', kw: ['safe', 'secure', 'security', 'privacy', 'scam', 'trust', 'آمن', 'أمان', 'خصوصية', 'احتيال', 'sicher', 'seguro', 'sécurité', 'sicurezza', 'безопасн', 'aman', '安全', '安全', '안전'],
      a: { en: 'Your security: Pi sign-in only, payments confirmed by the Pi platform, no card numbers stored, and your preferences stay on your device. The privacy policy states exactly what we collect.',
           ar: 'أمانك: تسجيل دخول بـ Pi فقط، والمدفوعات تؤكدها منصة Pi، ولا نخزن أرقام بطاقات، وتفضيلاتك تبقى على جهازك. سياسة الخصوصية توضح بالضبط ما نجمعه.' }, act: '/privacy-policy.html' },
    { id: 'languages', kw: ['language', 'languages', 'translate', 'translation', 'لغة', 'لغات', 'ترجمة', 'sprache', 'idioma', 'langue', 'lingua', 'язык', 'bahasa', '语言', '言語', '언어'],
      a: { en: 'SARA VIA speaks 20 languages. Pick yours from the selector in the header - the whole interface follows.',
           ar: 'SARA VIA يتحدث 20 لغة. اختر لغتك من المحدد في الأعلى - وستتبعها الواجهة كلها.' } },
    { id: 'group', kw: ['group', 'friends', 'family trip', 'split', 'مجموعة', 'أصدقاء', 'عائلة', 'تقسيم', 'gruppe', 'grupo', 'groupe', 'gruppo', 'группа', 'grup', '团体', 'グループ', '그룹'],
      a: { en: 'Planning with others? The Group Trip Board below lets everyone vote on ideas and splits the cost - each person can pay their share in Pi.',
           ar: 'تخطط مع آخرين؟ لوحة رحلة المجموعة بالأسفل تتيح للجميع التصويت على الأفكار وتقسيم التكلفة - وكل شخص يدفع حصته بـ Pi.' }, act: '#groupTripBoard' },
    { id: 'trip', kw: ['trip', 'vacation', 'holiday', 'holidays', 'getaway', 'beach', 'island', 'honeymoon', 'سفر', 'عطلة', 'اجازة', 'إجازة', 'شاطئ', 'جزيرة', 'شهر عسل', 'viaje', 'vacaciones', 'playa', 'urlaub', 'strand', 'vacances', 'plage', 'viaggio', 'spiaggia', 'поездка', 'отпуск', 'пляж', 'tatil', 'plaj', 'liburan', 'pantai', '旅行', '休暇', 'ビーチ', '여행', '휴가', '해변', 'wakacje', 'vakantie', 'strand'],
      a: { en: 'Lovely - let us shape it. Tell me where you would like to go and when, and I will fill the booking form for you.',
           ar: 'رائع - لنصممها معاً. أخبرني إلى أين تريد السفر ومتى، وسأملأ نموذج الحجز لك.' }, follow: 'book' },
    { id: 'vibe', kw: ['vibe', 'mood', 'where should', 'suggest', 'recommend', 'idea', 'inspire', 'مزاج', 'اقترح', 'أين أسافر', 'وجهة', 'empfehl', 'sugiere', 'suggér', 'consigli', 'посоветуй', '建议', 'おすすめ', '추천'],
      a: { en: 'Try the vibe matcher below - pick a mood (relaxation, adventure, romance...) and it suggests destinations. Or tell me your mood here and I will match you.',
           ar: 'جرّب مطابق المزاج بالأسفل - اختر مزاجاً (استرخاء، مغامرة، رومانسية...) وسيقترح وجهات. أو أخبرني بمزاجك هنا وسأطابق لك.' }, act: '#vibeMatcher' },
    { id: 'accessibility', kw: ['wheelchair', 'accessible', 'accessibility', 'disability', 'كرسي', 'إعاقة', 'وصول', 'barrierefrei', 'accesible', 'accessible', 'accessibile', 'доступн', 'erişilebilir', '无障碍', 'バリアフリー', '접근성'],
      a: { en: 'Stays and experiences have accessibility filters (wheelchair, step-free, hearing, visual, family). Providers can also declare the features they offer in the partner form.',
           ar: 'الإقامات والتجارب لديها مرشحات وصول (كرسي متحرك، بدون درجات، سمعي، بصري، عائلي). ويمكن للمزودين أيضاً الإعلان عن المزايا التي يوفرونها في نموذج الشراكة.' } },
    { id: 'reviews', kw: ['review', 'reviews', 'rating', 'testimonial', 'تقييم', 'تقييمات', 'آراء', 'bewertung', 'reseña', 'avis', 'recensione', 'отзыв', 'ulasan', '评论', 'レビュー', '리뷰'],
      a: { en: 'Sample reviews are shown below for illustration only. They are not from real customers, and bookings are simulated.',
           ar: 'التقييمات النموذجية في الأسفل للتوضيح فقط، وليست من عملاء حقيقيين، والحجوزات تجريبية.' }, act: '#travelerStories' },
    { id: 'contact', kw: ['contact', 'email', 'support', 'help', 'human', 'agent', 'تواصل', 'دعم', 'مساعدة', 'بريد', 'kontakt', 'contacto', 'contatto', 'контакт', 'iletişim', 'hubungi', '联系', '連絡', '연락'],
      a: { en: 'The support hub below answers common questions. For anything personal, the SARA VIA team reviews every booking request and partner application.',
           ar: 'مركز الدعم بالأسفل يجيب عن الأسئلة الشائعة. ولأي أمر شخصي، فريق SARA VIA يراجع كل طلب حجز وطلب شراكة.' }, act: '#support' },
    { id: 'thanks', kw: ['thank', 'thanks', 'shukran', 'شكرا', 'شكراً', 'danke', 'gracias', 'merci', 'grazie', 'спасибо', 'teşekkür', 'terima kasih', '谢谢', 'ありがとう', '감사'],
      a: { en: 'Anytime. Where to next?',
           ar: 'في أي وقت. إلى أين بعد؟' } }
  ];

  const FALLBACK = {
    en: "I am a guided assistant with built-in travel knowledge - try asking about destinations, bookings, Pi payments, group trips or partnerships. Or tap 'Build my plan' after filling the booking form.",
    ar: 'أنا مساعد إرشادي بمعرفة سفر مدمجة - جرّب السؤال عن الوجهات أو الحجوزات أو مدفوعات Pi أو رحلات المجموعة أو الشراكات. أو اضغط «ابنِ خطتي» بعد ملء نموذج الحجز.'
  };

  const DESTINATIONS = [
    ['paris', 'باريس', 'Paris'], ['dubai', 'دبي', 'Dubai'], ['tokyo', 'طوكيو', 'Tokyo'],
    ['maldives', 'المالديف', 'Maldives'], ['santorini', 'سانتوريني', 'Santorini'], ['bali', 'بالي', 'Bali'],
    ['swiss alps', 'الألب', 'Swiss Alps'], ['patagonia', 'باتاغونيا', 'Patagonia'], ['queenstown', 'كوينزتاون', 'Queenstown'],
    ['venice', 'البندقية', 'Venice'], ['kyoto', 'كيوتو', 'Kyoto'], ['orlando', 'أورلاندو', 'Orlando'],
    ['antalya', 'أنطاليا', 'Antalya'], ['cairo', 'القاهرة', 'Cairo'], ['rome', 'روما', 'Rome'],
    ['istanbul', 'إسطنبول', 'اسطنبول', 'Istanbul'], ['bora bora', 'بورا بورا', 'Bora Bora'], ['monaco', 'موناكو', 'Monaco'],
    ['london', 'لندن', 'London'], ['new york', 'نيويورك', 'New York'], ['barcelona', 'برشلونة', 'Barcelona'],
    ['marrakech', 'مراكش', 'Marrakech'], ['petra', 'البتراء', 'Petra'], ['maldives', 'مالديف', 'Maldives']
  ];

  const MONTHS = {
    jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
    january: 1, february: 2, march: 3, april: 4, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
    'يناير': 1, 'فبراير': 2, 'مارس': 3, 'أبريل': 4, 'ابريل': 4, 'مايو': 5, 'يونيو': 6, 'يوليو': 7, 'أغسطس': 8, 'اغسطس': 8, 'سبتمبر': 9, 'أكتوبر': 10, 'نوفمبر': 11, 'ديسمبر': 12
  };

  const lang = () => (document.documentElement.lang || 'en').split('-')[0];
  const ui = () => { const u = UI[lang()] || UI.en; return (k) => u[k] || UI.en[k]; };
  const t9 = (o) => o[lang()] || o.en;

  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      let cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }

  function match(text) {
    const q = ' ' + norm(text) + ' ';
    const words = q.split(' ');
    let best = null, bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.kw) {
        const nk = norm(k);
        if (!nk) continue;
        if (q.includes(' ' + nk + ' ') || (nk.length > 4 && q.includes(nk))) score += nk.length > 4 ? 3 : 2;
        else if (nk.length >= 4) {
          for (const w of words) if (w.length >= 4 && lev(w, nk) <= 1) { score += 1; break; }
        }
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return bestScore >= 2 ? best : null;
  }

  /* --- chat memory (this session only, never stored) --- */
  const ctx = { destination: '', date: '', nights: '', travelers: '', budget: '', from: '' };

  function extract(text) {
    const raw = ' ' + norm(text) + ' ';
    for (const d of DESTINATIONS) {
      const canon = d[d.length - 1];
      for (let i = 0; i < d.length - 1; i++) {
        if (raw.includes(' ' + norm(d[i]) + ' ') || raw.includes(norm(d[i]) + ' ')) { ctx.destination = canon; break; }
      }
    }
    let m = text.match(/\b(\d{1,2})\s+([A-Za-zأ-ي]+)\s*,?\s*(\d{4})?/);
    if (m && MONTHS[norm(m[2])]) {
      const yr = m[3] || (new Date().getFullYear() + (MONTHS[norm(m[2])] < new Date().getMonth() + 1 ? 1 : 0));
      ctx.date = yr + '-' + String(MONTHS[norm(m[2])]).padStart(2, '0') + '-' + String(+m[1]).padStart(2, '0');
    }
    m = text.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (m) ctx.date = m[0];
    if (!ctx.date) {
      const full = Object.keys(MONTHS).filter((k) => k.length > 3);
      m = norm(text).match(new RegExp('\\b(' + full.join('|') + ')\\b'));
      if (m) {
        const mo = MONTHS[m[1]];
        const now = new Date();
        const yr = now.getFullYear() + (mo < now.getMonth() + 1 ? 1 : 0);
        ctx.date = yr + '-' + String(mo).padStart(2, '0') + '-01';
      }
    }
    m = norm(text).match(/(\d+)\s*(nights?|ليال|ليالٍ|ليالي)/);
    if (m) ctx.nights = m[1];
    m = norm(text).match(/(\d+)\s*(people|persons|travelers|travellers|guests|adults|مسافرين|مسافر|أشخاص|اشخاص|أفراد|افراد)/);
    if (m) ctx.travelers = m[1];
    m = norm(text).match(/family of (\d+)/);
    if (m) ctx.travelers = m[1];
    m = norm(text).match(/(budget|under|max|around|about|حوالي|ميزانية|ميزانيه|بحد أقصى|بحد اقصى)\D{0,12}?(\d[\d,]*)/);
    if (m) ctx.budget = m[2].replace(/,/g, '');
    m = norm(text).match(/from ([a-zأ-ي ]{3,20}) to /);
    if (m) ctx.from = m[1].trim();
  }

  const ctxHas = () => ctx.destination || ctx.date || ctx.travelers || ctx.budget;

  function fillWizard() {
    const set = (id, v) => {
      const e = document.querySelector(id);
      if (!e || !v) return;
      e.value = v;
      e.dispatchEvent(new Event('input', { bubbles: true }));
      e.dispatchEvent(new Event('change', { bubbles: true }));
    };
    set('#destination', ctx.destination);
    set('#departure', ctx.from);
    set('#travelDate', ctx.date);
    if (ctx.travelers) set('#guests', String(Math.min(10, Math.max(1, +ctx.travelers || 1))));
  }

  function planLines() {
    const L = { en: ['Route', 'Dates', 'Travelers', 'Budget'], ar: ['المسار', 'التواريخ', 'المسافرون', 'الميزانية'] }[lang()] || ['Route', 'Dates', 'Travelers', 'Budget'];
    const lines = [];
    lines.push('✈ ' + L[0] + ': ' + (ctx.from || '?') + ' → ' + (ctx.destination || val('#destination') || '?'));
    lines.push('📅 ' + L[1] + ': ' + (ctx.date || val('#travelDate') || '?') + (ctx.nights ? ' · ' + ctx.nights + 'n' : ''));
    lines.push('👥 ' + L[2] + ': ' + (ctx.travelers || val('#guests') || '1'));
    if (ctx.budget) lines.push('💰 ' + L[3] + ': ' + ctx.budget);
    return lines;
  }
  const val = (id) => { const e = document.querySelector(id); return e && e.value ? e.value.trim() : ''; };

  let root, panel, log, input;

  function bubble(text, who) {
    const d = document.createElement('div');
    d.className = 'svc-msg svc-' + who;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  function typing(cb, ms) {
    const u = ui();
    const d = document.createElement('div');
    d.className = 'svc-msg svc-bot svc-typing';
    d.innerHTML = '<span></span><span></span><span></span>';
    d.setAttribute('aria-label', u('typing'));
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    setTimeout(() => { d.remove(); cb(); }, ms);
  }

  function stream(text) {
    const parts = text.split(/(?<=[.!؟?])\s+/).filter(Boolean);
    const d = document.createElement('div');
    d.className = 'svc-msg svc-bot';
    log.appendChild(d);
    let i = 0;
    const step = () => {
      if (i >= parts.length) { log.scrollTop = log.scrollHeight; return; }
      d.textContent = parts.slice(0, ++i).join(' ');
      log.scrollTop = log.scrollHeight;
      setTimeout(step, 140);
    };
    step();
  }

  function actionBtn(label, fn) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svc-goto';
    b.textContent = label;
    b.addEventListener('click', fn);
    const wrap = document.createElement('div');
    wrap.className = 'svc-msg svc-bot svc-goto-wrap';
    wrap.appendChild(b);
    log.appendChild(wrap);
    log.scrollTop = log.scrollHeight;
  }

  function planSummary() {
    const u = ui();
    if (!ctxHas() && !val('#destination') && !val('#travelDate')) { bubble(u('askDest') + ' ' + u('askWhen'), 'bot'); return; }
    if (!ctx.destination && val('#destination')) ctx.destination = val('#destination');
    if (!ctx.date && val('#travelDate')) ctx.date = val('#travelDate');
    if (!ctx.travelers && val('#guests')) ctx.travelers = val('#guests');
    if (!ctx.from && val('#departure')) ctx.from = val('#departure');
    stream(planLines().join('. '));
    actionBtn(u('fill') + ' →', () => {
      fillWizard();
      bubble(u('filled'), 'bot');
      const el = document.querySelector('#travelSearchForm');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function answer(text) {
    const u = ui();
    extract(text);
    const m = match(text);
    typing(() => {
      if (!m) {
        const parts = [];
        if (ctx.destination) parts.push(ctx.destination);
        if (ctx.date) parts.push(ctx.date);
        if (ctx.nights) parts.push(ctx.nights + ' nights');
        if (ctx.travelers) parts.push(ctx.travelers + ' travelers');
        if (ctx.budget) parts.push('budget ' + ctx.budget);
        if (!parts.length) { stream(t9(FALLBACK)); return; }
        let tail = '';
        if (!ctx.destination) tail = ' ' + u('askDest');
        else if (!ctx.date) tail = ' ' + u('askWhen');
        stream((u('noted') + ' ' + parts.join(' · ') + '.' + tail).trim());
        if (ctx.destination && ctx.date) setTimeout(() => actionBtn(u('plan') + ' →', planSummary), 500);
        return;
      }
      stream(t9(m.a));
      if (m.follow === 'book') {
        if (!ctx.destination) setTimeout(() => stream(u('askDest')), 500);
        else if (!ctx.date) setTimeout(() => stream(u('noted') + ' ' + ctx.destination + '. ' + u('askWhen')), 500);
        else setTimeout(() => actionBtn(u('plan') + ' →', planSummary), 500);
      }
      if (m.act) {
        const target = m.act;
        if (target.startsWith('#')) actionBtn('→', () => { const el = document.querySelector(target); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
        else actionBtn('→', () => { window.location.href = target; });
      }
      if ((m.id === 'greet' || m.id === 'vibe') && !ctx.destination) {
        setTimeout(() => stream(u('askDest')), 700);
      }
    }, Math.min(400 + text.length * 6, 1400));
  }

  function greet() {
    const g = KB[0];
    const u = ui();
    stream(t9(g.a));
    setTimeout(() => bubble(u('guided'), 'bot sys'), 900);
  }

  const CHIPS = ['flights', 'hotels', 'cruises', 'experiences', 'pi', 'partner'];
  const dict = () => (window.SARAVIA_LANG && window.SARAVIA_LANG[lang()]) || {};
  const chip = (c) => dict()[c] || { flights: 'Flights', hotels: 'Hotels', cruises: 'Cruises', experiences: 'Experiences', pi: 'Pi payments', partner: 'Become a partner' }[c];

  function renderChrome() {
    const u = ui();
    panel.querySelector('.svc-title').textContent = u('title');
    panel.querySelector('.svc-sub').textContent = u('sub');
    input.placeholder = u('ph');
    panel.querySelector('.svc-send').textContent = u('send');
    const chips = panel.querySelector('.svc-chips');
    chips.innerHTML = '';
    CHIPS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = chip(c);
      b.addEventListener('click', () => { bubble(b.textContent, 'user'); answer(c); });
      chips.appendChild(b);
    });
    const planBtn = panel.querySelector('.svc-plan');
    if (planBtn) planBtn.textContent = u('plan');
  }

  function build() {
    if (document.getElementById('svConcierge')) return;
    root = document.createElement('div');
    root.id = 'svConcierge';
    root.innerHTML =
      '<button type="button" class="svc-fab" aria-expanded="false"><svg class="svc-s" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="14" fill="none" stroke="#05101d" stroke-opacity=".28" stroke-width="1"/><path d="M21.6 9.9C20.6 7.9 18.7 6.8 16.1 6.8c-3.1 0-5.2 1.6-5.2 3.9 0 2.4 2 3.4 5.2 4.3 3.4.9 5.4 2 5.4 4.5 0 2.5-2.3 4.2-5.6 4.2-2.9 0-5-1.3-6.1-3.5" fill="none" stroke="#05101d" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="svc-panel" hidden>' +
        '<div class="svc-head"><div><div class="svc-title"></div><div class="svc-sub"></div></div>' +
        '<button type="button" class="svc-close" aria-label="close">×</button></div>' +
        '<div class="svc-log"></div>' +
        '<div class="svc-chips"></div>' +
        '<button type="button" class="svc-plan"></button>' +
        '<form class="svc-form"><input type="text" class="svc-input" autocomplete="off"><button type="submit" class="svc-send"></button></form>' +
      '</div>';
    if (!document.getElementById('svFabStyle')) {
      const st = document.createElement('style'); st.id = 'svFabStyle';
      st.textContent = '#svConcierge .svc-fab{display:flex;align-items:center;justify-content:center;padding:0;font-size:0;background:radial-gradient(circle at 32% 28%,#f6e7b0,#d9bd68 62%,#b8963f);box-shadow:0 8px 30px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.35);transition:transform .2s ease,box-shadow .2s ease}#svConcierge .svc-fab:hover{transform:translateY(-2px) scale(1.04)}#svConcierge .svc-fab:focus-visible{outline:2px solid #fff;outline-offset:3px}#svConcierge .svc-fab .svc-s{display:block;width:32px;height:32px}@media(min-width:1600px){#svConcierge .svc-fab{width:64px;height:64px}#svConcierge .svc-fab .svc-s{width:38px;height:38px}}@media(prefers-reduced-motion:reduce){#svConcierge .svc-fab{transition:none}}';
      document.head.appendChild(st);
    }
    document.body.appendChild(root);
    const u = ui();
    const fab = root.querySelector('.svc-fab');
    fab.setAttribute('aria-label', u('open'));
    panel = root.querySelector('.svc-panel');
    log = panel.querySelector('.svc-log');
    input = panel.querySelector('.svc-input');
    root.querySelector('.svc-close').setAttribute('aria-label', u('close'));
    let opened = false;
    fab.addEventListener('click', () => {
      const show = panel.hidden;
      panel.hidden = !show;
      fab.setAttribute('aria-expanded', String(show));
      if (show && !opened) { opened = true; renderChrome(); greet(); }
      if (show) input.focus();
    });
    root.querySelector('.svc-close').addEventListener('click', () => { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); });
    panel.querySelector('.svc-plan').addEventListener('click', planSummary);
    panel.querySelector('.svc-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      bubble(v, 'user');
      input.value = '';
      answer(v);
    });
    new MutationObserver(() => { if (!panel.hidden) renderChrome(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
