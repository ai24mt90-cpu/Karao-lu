-- TOKİ blog yazısı: değerlendirme süresi bölümündeki iki hatanın düzeltilmesi + kaynaklar
update blog_posts set content =
  replace(replace(replace(replace(content,
    $a$TOKİ yapım ihaleleri EKAP üzerinden İKN numarasıyla yürütülür ve 4734 sayılı Kamu İhale Kanunu'ndaki süreler uygulanır.$a$,
    $b$TOKİ'nin konut yapım ihaleleri 4734 sayılı Kamu İhale Kanunu'na göre, EKAP üzerinden açık ihale usulüyle yapılır (örneğin Çatak 89 konut ihalesi, İKN 2022/1078055). Arsa satışı karşılığı gelir paylaşımı ihaleleri ise TOKİ'nin kendi ihale yönetmeliğine tabidir.$b$),
    $a$Aşırı düşük teklif sorgulaması yapılırsa isteklilere açıklama için en az 3 iş günü süre verilir.$a$,
    $b$Aşırı düşük teklif sorgulaması yapılırsa, yapım işlerinde isteklilere açıklama için en az 5 iş günü süre verilir (Kamu İhale Genel Tebliği md. 45.1.2).$b$),
    $a$4. **Bekleme süresi:** Bildirimden sonra 10 gün, EKAP üzerinden elektronik bildirimde 5 gün geçmeden sözleşme imzalanamaz. Şikâyetler bu sürede yapılır.$a$,
    $b$4. **Bekleme süresi:** Kesinleşen ihale kararının bildiriminden itibaren 10 gün (pazarlık usulü ihalelerde 5 gün) geçmeden sözleşme imzalanamaz. İdareye şikâyet de bildirimi izleyen 10 gün içinde yapılır (md. 41, 55).$b$),
    $a$5. **Sözleşmeye davet ve imza:** Yüklenici, davetin tebliğinden itibaren 10 gün içinde kesin teminatı verip sözleşmeyi imzalar (md. 42).$a$,
    $b$5. **Sözleşmeye davet ve imza:** Bekleme süresi bitince istekli en geç 3 gün içinde sözleşmeye davet edilir. Davetin tebliğinden itibaren 10 gün içinde kesin teminatı (ihale bedelinin %6'sı) verip sözleşmeyi imzalar (md. 42, 43).$b$)
  || $c$

### Kaynaklar

- [4734 sayılı Kamu İhale Kanunu (mevzuat.gov.tr)](https://www.mevzuat.gov.tr/MevzuatMetin/1.5.4734.pdf)
- [Kamu İhale Genel Tebliği (mevzuat.gov.tr)](https://www.mevzuat.gov.tr/anasayfa/MevzuatFihristDetayIframe?MevzuatTur=9&MevzuatNo=13354&MevzuatTertip=5)
- [TOKİ – Çatak 89 konut ihale kaydı](https://www.toki.gov.tr/proje-tipine-gore-uygulamalar/12202)

*Son güncelleme: 1 Aralık 2026*$c$
where id = '427b294b-ce52-4014-9f35-5cf2450b3b97'
  and position('en az 3 iş günü' in content) > 0
returning position('en az 5 iş günü' in content) > 0 as aciklama_ok,
          position('elektronik bildirimde 5 gün' in content) = 0 as bekleme_ok,
          position('İKN 2022/1078055' in content) > 0 as toki_ok,
          position('### Kaynaklar' in content) > 0 as kaynak_ok;
