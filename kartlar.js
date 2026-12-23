// Oyunun bütün kartları. Yeni kart eklemek için satır eklemek yeterli.
const DURUM = `Hoca "ışıklar sönsün" dedikten iki dakika sonra koğuş
Gece üçte üst ranzadan gelen o ses
Yoklamada adın okunurken sen hâlâ yataktayken
Çantanı açınca annenin gizlice koyduğu kazak
"Beş dakika daha" dedin ve saat on bir oldu
Duş sırası sana geldi, sıcak su bitti
Tuvalete giderken karanlıkta terliğe bastığında
Birinin çorabı koğuşun ortasında bulundu ve sahibi yok
Hoca kapıyı açtığında herkesin uyuyor numarası yapması
Bavuldaki son çikolatanın yok olduğunu fark ettiğinde
Kampta ilk gün kimseyi tanımazken
Kampın son günü vedalaşırken
Yemekte yine mercimek çıktığında
Tabağına baktın, ne olduğunu anlayamadın
Yürüyüşte "az kaldı" dediler, iki saat oldu
Telefonun şarjı yüzde bir, priz sırası sende değil
Arkadaşın şarj aletini "bir dakikalığına" aldığında
Sivrisinek kulağının dibinden geçtiğinde
Tam uykuya dalmışken biri "uyudun mu?" dediğinde
Horlayan kişi sabah "hiç uyuyamadım" deyince
Annen seni arkadaşlarının önünde hoparlörden aradığında
Babana "param bitti" diye mesaj attıktan sonraki sessizlik
Sınav bitti, herkes B demiş, sen C demişsin
Hoca "bir gönüllü var mı?" diye sorduğunda
Hoca "bu soruyu kim çözecek?" deyip sana baktığında
Çalışmadığın yerden soru geldiğinde
Çalıştığın yerden de yapamadığında
"Ödev var mıydı?" diye soran o kişiye bakışın
Karneni evde gösterme anı
Kantinde sıra sana geldi, tost bitti
Grup ödevinde her şeyi sen yaptın, sunumu o yaptı
Mesajı yanlış gruba attığını fark ettiğinde
Görüldü attı ve üç gün geçti
"Yazıyor..." çıktı ama mesaj gelmedi
Fotoğrafta tek gözü kapalı çıkan sen, paylaşan arkadaşın
Biri sana el salladı, meğer arkandakineymiş
Garsona "size de afiyet olsun" dediğinde
Asansörde tanımadığın biriyle on ikinci kata çıkarken
Otobüste ayakta uyuyakaldığında
Kapıda "itiniz" yazıyor, sen çekiyorsun
Misafirlikte son baklavaya herkes baktığında
Annen "ne hâlin varsa gör" dediğinde
"Evde yemek var" cümlesini duyduğunda
Akraba "sen kaça gidiyordun?" diye sorduğunda
Bayramda harçlık yerine çorap aldığında
Sana "bir şarkı söyle" dediklerinde
Hiç komik olmayan şakana sadece sen güldüğünde
Şakayı ikinci kez anlatmanı istediklerinde
Gülmemen gereken yerde gülme krizi gelince
Arkadaşın düştü, önce güldün sonra sordun
Oyunda kaybeden kişinin "ısınma turuydu" demesi
Takımın en iyi oyuncusu seni son sıraya bıraktığında
Kaleye geçecek kimse olmayınca herkesin sana bakması
Boş kaleye kaçırdığın o gol
Kendi kalene gol attıktan sonra
Hakem senin lehine yanlış karar verdiğinde
Bir haftalık diyetin ilk iki saati
Spora başladığının ertesi sabahı merdiven inerken
Yeni ayakkabına basıldığında
Yeni saç tıraşını ilk gören arkadaşının tepkisi
Berbere "ucundan al" dedikten sonra ayna
Rüyanda düşüp uyandığında
Alarmı kapatıp "kalkarım birazdan" dediğinde
Pazar akşamı ödevi hatırladığında
Tatilin son günü
Kardeşin senin eşyanı izinsiz aldığında
Sır verdiğin kişi "kimseye söylemedim, bir tek ona" deyince
"Sana bir şey diyeceğim ama kızma" dediklerinde
"Konuşmamız lazım" mesajını okuduğunda
İnternet tam finalde gittiğinde
Wi-Fi şifresini isterken takındığın yüz
Hoşlandığın kişi adını yanlış söylediğinde
"Biz arkadaşız" cümlesini duyduğunda
Biri senin yemeğinden "bir ısırık" aldığında
Ormanda bir çıtırtı duyup hepinizin susması
Hayalet hikâyesinden sonra tuvalete gitmen gerekince
Biri "elektrikler benden mi gitti?" dediğinde
En arkada otururken "son duraktayız" sesiyle uyanmak
Çadırı kurduk, elimizde üç parça fazla kaldı
Koğuş temizliği başlayınca birden ortadan kaybolanlar
Yatağını ilk kez kendin topladığında
"Kim yaptı bunu?" sorusundan sonraki koğuş`.split("\n");

// söz | karakter | göz | ağız | ek | zemin
const TEPKI = `Ben hiçbir şey görmedim|kedi|yan|duz|ter|0
Şu an yokum, mesaj bırakın|yumurta|kapali|duz|z|1
Beni bu işe karıştırma|kirpi|kizgin|asik||2
Bir bu eksikti|cay|bikkin|duz|buhar|3
Hesaplamalarıma göre bittik|robot|yuvarlak|duz|soru|4
Kaçın|tost|dev|bagir|cizgi|5
Ben demiştim|baykus|bikkin|sirit||6
Olur öyle|patates|kapali|gul||7
Bunu annem duymasın|yumurta|dev|dalga|ter|2
İçimden ağlıyorum|kaktus|yas|gul|yas|1
Buyur, buradan yak|cay|kizgin|duz|alev|5
Hiç bozuntuya verme|patates|yan|gul|ter|4
Bugünlük bu kadar insan yeter|kedi|kapali|asik|z|6
Aynen, kesin öyledir|baykus|yan|sirit||3
Beynim izin istedi|robot|donuk|duz|buhar|7
Şok oldum ama belli etmiyorum|tost|yuvarlak|duz||0
Ver şunu, ben yaparım|horoz|kizgin|sirit||1
Yaptım ve pişman değilim|kedi|gozluk|sirit||5
Yaptım ve çok pişmanım|kedi|yas|dalga|yas|4
Kahraman geldi|patates|gozluk|gul|yildiz|3
Hocam o değil, ben de değilim|kirpi|dev|dalga|ter|7
Açım, konuşamam|tost|bikkin|asik||6
Bir dakika, yüklüyorum|robot|donuk|duz|soru|2
Kalbim kırıldı, yemek alırsan geçer|yumurta|yas|asik|yas|0
Efsane oldum|horoz|gozluk|kahkaha|yildiz|5
Sessizce uzaklaşıyorum|hayalet|yan|duz|cizgi|6
Beni burada bırakın, siz gidin|patates|kapali|asik|ter|1
Bunu telefona kaydettim|robot|yan|sirit||3
Kim, ben mi?|yumurta|dev|o|soru|5
Düşman başına|cay|yas|asik|buhar|7
Gülme, gülme, gülme|kirpi|dev|dalga||0
Tutmayın beni|horoz|kizgin|bagir|alev|2
Tutun beni|horoz|yas|bagir|ter|4
Hayat dersi almış bulundum|baykus|kapali|duz||1
Buna da şükür|kaktus|kapali|gul||3
Ruhum bedenimi terk etti|hayalet|donuk|o||4
Ben zaten gidiyordum|tost|yan|gul|cizgi|7
Rezillik ama güzel anı|patates|kapali|kahkaha||5
Birazdan ağlarım, müsaadenizle|cay|yas|dalga|yas|6
Keyfime diyecek yok|kaktus|gozluk|gul||0
Sana güvenmiştim|kedi|yas|asik||2
Plan tıkır tıkır işliyor|baykus|kizgin|sirit|yildiz|4
Plan yoktu zaten|baykus|dev|dalga|ter|7
Uyuyorum, sesim rüyadan geliyor|kaktus|kapali|o|z|6
Sinirliyim ama tatlıyım|kirpi|kizgin|gul||3
Şimdi yandık|tost|dev|o|alev|1
Yok artık|hayalet|yuvarlak|o||5
Bir de bana sor|cay|bikkin|asik||0
Alkış bekliyorum|horoz|yuvarlak|gul|yildiz|7
Kapat kapat, geri aç|robot|kizgin|dalga||6
Yeminle bilerek olmadı|patates|dev|dalga|ter|2
Tamam da niye ben|kaktus|bikkin|asik|soru|4
Fena değilmişim|yumurta|gozluk|sirit|yildiz|3
Bana müsaade|hayalet|kapali|gul||1
Son bir isteğim var: çay|yumurta|bikkin|duz||5
Bu dostluk burada biter|kirpi|kizgin|bagir||6
Seni yargılıyorum|kedi|bikkin|asik||3
Hiç gocunmadım|kaktus|yas|sirit||7
Yüzde yüz haklıyım, yüzde sıfır eminim|robot|yuvarlak|sirit|soru|5
Bak şimdi güzel oldu|cay|gozluk|sirit|buhar|1
Vallahi duymadım|baykus|yuvarlak|o||2
Toplanın, dedikodu var|cay|yan|kahkaha||4
Gözüm seğirdi|tost|kizgin|dalga|ter|3
Bu benim kötü hâlim değil|kaktus|kizgin|sirit|alev|5
Aferin bana|patates|kapali|sirit|yildiz|6
Bugün de ölmedik|hayalet|gozluk|gul||7
Gülmekten karnıma ağrı girdi|kirpi|kapali|kahkaha|yas|1
Ben çocukken de böyleydim|horoz|yan|dalga||3
İtiraz ediyorum|yumurta|kizgin|bagir||6
Beklentim sıfırdı, yine üzüldüm|robot|yas|asik|yas|0
Ortamı terk etmek için bahane arıyorum|kedi|yan|dalga|soru|7
Şu an sadece bedenen buradayım|patates|donuk|duz|z|0
Hadi hayırlısı|horoz|kapali|duz||4
Ben buna bir şey demiyorum, sen anla|cay|yan|asik||2
Dünya durdu, inecek var|tost|donuk|o|yildiz|6
Kızmadım, sadece hayal kırıklığı|baykus|yas|asik||5
Biraz abartmış olabilirim|kirpi|yan|gul|ter|4
Korkmuyorum, üşüyorum|hayalet|dev|dalga|ter|2
En azından denedik|yumurta|kapali|gul|yildiz|7
Hesabı kim ödüyor?|kedi|dev|duz|soru|1
Zaferin kokusunu alıyorum|kirpi|gozluk|sirit|yildiz|0
O koku benden değil|tost|yan|dalga|buhar|4
Evde konuşuruz|horoz|bikkin|asik|alev|0
Susma hakkımı kullanıyorum|robot|kapali|duz||1
Aman kimse bozmasın|kaktus|dev|gul||2
Efendim, ses gelmiyor|hayalet|yan|o|soru|3
Kendimi tebrik ederken ben|kedi|kapali|kahkaha|yildiz|3
Bu kadar yeter, perde|baykus|donuk|duz|cizgi|0
Geri alma tuşu nerede?|robot|dev|bagir|ter|5
Terlik geliyor|patates|dev|bagir|cizgi|1`.split("\n").map(s => { const [t, c, e, m, x, b] = s.split("|"); return { t, c, e, m, x, b: +b }; });
