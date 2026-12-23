// Soru bankası. Satır: "ülke kodları | zorluk 1-3 | soru | DOĞRU yanıt | yanlış | yanlış | yanlış | açıklama | yıl"
// Ülke kodu yerine * yazılırsa soru genel tarih sorusudur. Yıl boşsa metindeki ilk tarihten bulunur.
// Yeni soruları listenin SONUNA ekleyin.
const SORULAR=`
TR|1|İstanbul'u 1453'te fetheden Osmanlı padişahı kimdir?|II. Mehmed (Fatih)|I. Süleyman (Kanuni)|I. Selim (Yavuz)|II. Murad|II. Mehmed, 29 Mayıs 1453'te şehri aldı ve Bizans İmparatorluğu sona erdi.
TR|1|Türkiye Cumhuriyeti hangi tarihte ilan edildi?|29 Ekim 1923|23 Nisan 1920|30 Ağustos 1922|24 Temmuz 1923|Cumhuriyet 29 Ekim 1923'te ilan edildi; Mustafa Kemal ilk cumhurbaşkanı seçildi.
TR|1|Türkiye Büyük Millet Meclisi hangi tarihte açıldı?|23 Nisan 1920|19 Mayıs 1919|29 Ekim 1923|3 Mart 1924|Meclis Ankara'da 23 Nisan 1920'de açıldı ve Kurtuluş Savaşı'nı yönetti.
TR|2|1071 Malazgirt Savaşı'nda Bizans'ı yenen Selçuklu sultanı kimdir?|Alp Arslan|Tuğrul Bey|Melikşah|I. Kılıç Arslan|Alp Arslan, Bizans imparatoru Romen Diyojen'i yenip esir aldı. Zafer, Anadolu'nun Türklere açılmasını hızlandırdı.
TR|2|Hitit Devleti'nin başkenti hangisiydi?|Hattuşa|Gordion|Sardes|Tuşpa|Hattuşa bugünkü Çorum'un Boğazkale ilçesindedir. Gordion Friglerin, Sardes Lidyalıların, Tuşpa Urartuların başkentiydi.
TR|2|Türkiye'de yeni Türk alfabesine geçiş hangi yıl oldu?|1928|1923|1934|1938|Latin temelli yeni Türk harfleri 1 Kasım 1928'de kabul edilen yasayla yürürlüğe girdi.
TR|2|Türkiye'de kadınlar milletvekili seçme ve seçilme hakkını hangi yıl kazandı?|1934|1923|1928|1950|Bu hak 5 Aralık 1934'te tanındı. İlk kadın milletvekilleri 1935 seçimleriyle Meclis'e girdi.
TR|3|Şanlıurfa yakınlarındaki Göbeklitepe'nin en eski yapıları yaklaşık hangi döneme tarihlenir?|MÖ 9500'ler|MÖ 3000'ler|MÖ 1200'ler|MÖ 500'ler|Göbeklitepe, tarım yaygınlaşmadan önce inşa edilmiş bilinen en eski anıtsal yapılardandır.
TR|3|Osmanlı'da Tanzimat Fermanı hangi yıl ilan edildi?|1839|1808|1856|1876|Tanzimat Fermanı 3 Kasım 1839'da Gülhane Parkı'nda okundu. 1856 Islahat Fermanı'nın, 1876 ise I. Meşrutiyet'in yılıdır.
GR,TR|2|Büyük İskender hangi krallığın hükümdarıydı?|Makedonya|Sparta|Pers|Lidya|İskender MÖ 336'da Makedonya tahtına çıktı ve kısa sürede Mısır'dan Hindistan sınırına uzanan bir imparatorluk kurdu.
GR|1|Demokrasinin ilk örneklerinden biri hangi antik kentte ortaya çıktı?|Atina|Sparta|Troya|Kartaca|Atina'da yurttaşlar MÖ 5. yüzyılda mecliste doğrudan oy kullanıyordu; kadınlar ve köleler ise bunun dışındaydı.
GR|2|MÖ 490'daki Maraton Savaşı'nda Atinalılar kime karşı savaştı?|Perslere|Romalılara|Spartalılara|Kartacalılara|Atina ve Plataia birlikleri, I. Darius'un gönderdiği Pers ordusunu yendi.
GR|3|MÖ 431'de başlayan Peloponez Savaşı hangi iki kent arasındaydı?|Atina ile Sparta|Atina ile Troya|Sparta ile Korint|Thebai ile Pella|Savaş MÖ 404'e kadar sürdü ve Sparta'nın üstünlüğüyle bitti.
IT|1|Roma'nın ilk imparatoru kabul edilen kişi kimdir?|Augustus|Jül Sezar|Neron|Konstantin|Augustus (Octavianus) MÖ 27'de imparatorluk dönemini başlattı. Jül Sezar diktatördü, imparator olmadı.
IT|2|Vezüv Yanardağı'nın 79 yılındaki patlamasıyla hangi kent küller altında kaldı?|Pompeii|Roma|Siraküza|Floransa|Pompeii ve Herculaneum gömüldü. Küller, Roma günlük yaşamını günümüze kadar korudu.
IT|2|Rönesans hangi ülkenin kentlerinde başladı?|İtalya|İngiltere|İspanya|Polonya|Rönesans 14. yüzyıldan itibaren Floransa gibi zengin İtalyan kentlerinde gelişti.
IT|3|Batı Roma İmparatorluğu'nun sonu olarak genellikle hangi yıl kabul edilir?|476|330|395|1453|476'da Odoacer, son imparator Romulus Augustulus'u tahttan indirdi. 395 ise imparatorluğun ikiye ayrıldığı yıldır.
IT|3|19. yüzyılda "Kızıl Gömlekliler" ile İtalyan birliği için savaşan komutan kimdir?|Giuseppe Garibaldi|Camillo Cavour|Benito Mussolini|Niccolò Machiavelli|Garibaldi 1860'ta "Binler Seferi" ile Sicilya ve Napoli'yi ele geçirdi. İtalya Krallığı 1861'de ilan edildi.
FR|1|Fransız Devrimi hangi yıl başladı?|1789|1689|1815|1848|Bastille Hapishanesi 14 Temmuz 1789'da basıldı; bu gün bugün Fransa'nın ulusal bayramıdır.
FR|2|Napolyon hangi savaştaki yenilgisinden sonra Saint Helena'ya sürüldü?|Waterloo|Austerlitz|Trafalgar|Verdun|Napolyon 18 Haziran 1815'te Waterloo'da yenildi ve sürgünde 1821'de öldü.
FR|2|Yüzyıl Savaşları'nda Fransız ordusuna Orléans'ta önderlik eden genç kadın kimdir?|Jeanne d'Arc|Marie Curie|Marie Antoinette|Kraliçe Victoria|Jeanne d'Arc 1429'da Orléans kuşatmasının kaldırılmasında öne çıktı, 1431'de yakılarak idam edildi.
FR|3|"Güneş Kral" olarak anılan Fransa kralı kimdir?|XIV. Louis|XVI. Louis|IX. Louis|IV. Henri|XIV. Louis 1643'ten 1715'e kadar 72 yıl tahtta kaldı ve Versailles Sarayı'nı yönetim merkezi yaptı.
DE|1|Berlin Duvarı hangi yıl açıldı?|1989|1961|1975|2001|Duvar 1961'de yapıldı, 9 Kasım 1989'da açıldı. Almanya 3 Ekim 1990'da yeniden birleşti.
DE|2|Avrupa'da metal harflerle matbaacılığı 15. yüzyılda geliştiren kimdir?|Johannes Gutenberg|Martin Luther|Galileo Galilei|Leonardo da Vinci|Gutenberg'in Mainz'daki matbaası kitapları ucuzlattı ve bilginin hızla yayılmasını sağladı.
DE|2|1517'de "95 Tez"i yazarak Reform hareketini başlatan kimdir?|Martin Luther|Jean Calvin|Erasmus|Johannes Kepler|Martin Luther, Wittenberg'de endüljans satışını eleştiren tezlerini yayımladı.
DE|3|1871'de Alman birliğinin kurulmasında başrolü oynayan Prusya başbakanı kimdir?|Otto von Bismarck|II. Wilhelm|Paul von Hindenburg|Klemens von Metternich|Bismarck, Danimarka, Avusturya ve Fransa savaşlarının ardından 1871'de Alman İmparatorluğu'nun ilk şansölyesi oldu.
GB|1|Sanayi Devrimi ilk olarak hangi ülkede başladı?|Büyük Britanya|Fransa|ABD|Rusya|18. yüzyılın ikinci yarısında dokuma makineleri ve buhar gücü üretimi fabrikalara taşıdı.
GB|2|1215'te İngiltere kralının yetkilerini sınırlayan belge hangisidir?|Magna Carta|Haklar Bildirgesi|Nantes Fermanı|Vestfalya Barışı|Kral John, baronların baskısıyla Magna Carta'yı mühürledi.
GB|2|II. Dünya Savaşı'nın büyük bölümünde Birleşik Krallık başbakanı kimdi?|Winston Churchill|Neville Chamberlain|Margaret Thatcher|David Lloyd George|Churchill Mayıs 1940'ta Chamberlain'in yerine geçti ve Temmuz 1945'e kadar görevde kaldı.
GB|3|1066 Hastings Savaşı'nı kazanıp İngiltere kralı olan kimdir?|Normandiya Dükü William|Kral Harold|Aslan Yürekli Richard|Büyük Alfred|Fatih William, Kral Harold'ı yendi ve Norman yönetimini kurdu.
ES|1|Kristof Kolomb 1492'deki yolculuğunu hangi ülkenin hükümdarları adına yaptı?|İspanya|Portekiz|İngiltere|Hollanda|Kolomb'u Kastilya Kraliçesi I. Isabel ile Aragon Kralı II. Fernando destekledi.
ES|2|1492'de alınarak İspanya'daki son Müslüman devletine son verilen kent hangisidir?|Gırnata (Granada)|Kurtuba (Córdoba)|Sevilla|Toledo|Nasrîlerin başkenti Gırnata 2 Ocak 1492'de teslim oldu. Elhamra Sarayı bu dönemden kalmadır.
ES|3|1936-1939 İspanya İç Savaşı'nı kazanıp ülkeyi 1975'e kadar yöneten kimdir?|Francisco Franco|António Salazar|Miguel Primo de Rivera|I. Juan Carlos|Franco'nun ölümünden sonra İspanya demokrasiye geçti. Salazar ise Portekiz'i yönetmişti.
PT|2|1498'de Afrika'yı dolaşarak Hindistan'a deniz yoluyla ulaşan Portekizli kimdir?|Vasco da Gama|Bartolomeu Dias|Pedro Álvares Cabral|Amerigo Vespucci|Vasco da Gama Mayıs 1498'de Kalikut'a vardı. Dias ise 1488'de Ümit Burnu'nu dolaşmıştı.
PT|3|Portekiz'de 1974'te diktatörlüğü sona erdiren, neredeyse kansız olay hangisidir?|Karanfil Devrimi|Kadife Devrim|Turuncu Devrim|Şanlı Devrim|25 Nisan 1974'te halk askerlerin namlularına karanfil taktı. Kadife Devrim Çekoslovakya'da yaşandı.
NL|2|17. yüzyılda baharat ticaretine egemen olan VOC hangi ülkenin şirketiydi?|Hollanda|İngiltere|Danimarka|İspanya|Hollanda Doğu Hindistan Şirketi (VOC) 1602'de kuruldu ve halka hisse satan ilk büyük şirketlerdendi.
NL,DE|2|Günlüğünü Amsterdam'da saklanırken yazan Yahudi kız kimdir?|Anne Frank|Sophie Scholl|Edith Stein|Hannah Arendt|Anne Frank ailesiyle iki yıl gizlendi, 1944'te yakalandı ve 1945'te Bergen-Belsen kampında öldü.
BE,LU|3|1914'te Almanya'nın hangi tarafsız ülkeye girmesi Britanya'nın savaş ilanına yol açtı?|Belçika|İsviçre|Danimarka|Hollanda|Belçika'nın tarafsızlığı 1839'dan beri güvence altındaydı. Britanya 4 Ağustos 1914'te savaşa girdi.
AT|2|1914'te Saraybosna'da öldürülen Arşidük Franz Ferdinand hangi devletin veliahtıydı?|Avusturya-Macaristan|Almanya|Sırbistan|Rusya|28 Haziran 1914'teki suikast, I. Dünya Savaşı'nı başlatan zinciri tetikledi.
AT,TR|2|Osmanlılar Viyana'yı ikinci kez hangi yıl kuşattı?|1683|1529|1571|1699|İlk kuşatma 1529'da Kanuni döneminde, ikincisi 1683'te Merzifonlu Kara Mustafa Paşa komutasında yapıldı.
HU|2|1526'da Osmanlıların Macar ordusunu yendiği savaş hangisidir?|Mohaç Savaşı|Kosova Savaşı|Niğbolu Savaşı|Haçova Savaşı|Kanuni Sultan Süleyman'ın ordusu yaklaşık iki saatte kesin sonuç aldı. Macar kralı II. Lajos savaşta öldü.
HU|3|1956'da Budapeşte'de çıkan ayaklanmayı hangi ülkenin ordusu bastırdı?|Sovyetler Birliği|Almanya|Avusturya|Yugoslavya|Sovyet tankları Kasım 1956'da ayaklanmayı ezdi; yaklaşık 200 bin Macar ülkeden kaçtı.
CZ,SK|2|Çekoslovakya'nın 1993'te barışçı biçimde ayrıldığı iki ülke hangileridir?|Çekya ve Slovakya|Çekya ve Slovenya|Slovakya ve Polonya|Slovenya ve Hırvatistan|Ayrılık 1 Ocak 1993'te yürürlüğe girdi ve "Kadife Boşanma" olarak anıldı.
CZ|3|Çekoslovakya'da 1968'de yaşanan özgürleşme dönemine ne ad verilir?|Prag Baharı|Kadife Devrim|Halkların Baharı|Çözülme|Alexander Dubček'in reformları Ağustos 1968'de Varşova Paktı birliklerinin girişiyle son buldu.
PL|1|II. Dünya Savaşı, Almanya'nın 1 Eylül 1939'da hangi ülkeye saldırmasıyla başladı?|Polonya|Fransa|Belçika|Norveç|Britanya ve Fransa iki gün sonra, 3 Eylül'de Almanya'ya savaş ilan etti.
PL|2|"Dünya değil, Güneş merkezdedir" görüşünü 1543'te yayımlayan gökbilimci kimdir?|Mikołaj Kopernik|Galileo Galilei|Isaac Newton|Batlamyus|Kopernik bugünkü Polonya'nın Toruń kentinde doğdu. Kitabı ölüm yılı olan 1543'te basıldı.
PL|3|1980'de Gdańsk tersanesinde kurulan Dayanışma sendikasının lideri kimdi?|Lech Wałęsa|Václav Havel|Wojciech Jaruzelski|Józef Piłsudski|Wałęsa 1983'te Nobel Barış Ödülü aldı, 1990'da Polonya cumhurbaşkanı seçildi.
RU|1|1957'de Sputnik 1'i fırlatarak uzay çağını başlatan ülke hangisidir?|Sovyetler Birliği|ABD|Çin|Fransa|Sputnik 1, 4 Ekim 1957'de yörüngeye oturan ilk yapay uydu oldu.
RU|2|1917 Ekim Devrimi'yle iktidara gelen Bolşeviklerin lideri kimdi?|Vladimir Lenin|Josef Stalin|II. Nikolay|Nikita Kruşçev|Bolşevikler Kasım 1917'de (eski takvimde ekim) Geçici Hükûmet'i devirdi.
RU|2|Sankt-Peterburg'u kurup Rusya'yı Batı örneğine göre değiştiren çar kimdir?|I. Petro|IV. İvan|II. Katerina|I. Aleksandr|I. (Büyük) Petro kenti 1703'te kurdu. Türk tarih yazımında "Deli Petro" diye de anılır.
RU|3|II. Dünya Savaşı'nın dönüm noktalarından olan ve Şubat 1943'te Alman 6. Ordusu'nun teslim olduğu savaş hangisidir?|Stalingrad|Kursk|Leningrad|Smolensk|Stalingrad (bugünkü Volgograd) savaşın en kanlı çarpışmalarından biriydi.
UA|2|Çernobil nükleer kazası hangi yıl oldu?|1986|1979|1991|2011|26 Nisan 1986'da bugünkü Ukrayna topraklarındaki santralin 4 numaralı reaktörü patladı.
UA|3|1853-1856 Kırım Savaşı'nda Osmanlı'nın yanında savaşan büyük devletler hangileriydi?|Britanya ve Fransa|Almanya ve İtalya|Avusturya ve Prusya|İspanya ve Hollanda|Piyemonte-Sardinya da aynı safta yer aldı. Savaş, Rusya'nın yenilgisi ve 1856 Paris Antlaşması'yla bitti.
BY,LT|3|Orta Çağ'ın sonunda bugünkü Belarus topraklarının büyük bölümü hangi devlete bağlıydı?|Litvanya Büyük Dükalığı|Kutsal Roma İmparatorluğu|Danimarka Krallığı|Bulgar Çarlığı|Büyük Dükalık 1569'da Lublin Birliği ile Polonya'yla ortak bir devlet kurdu.
LT,LV,EE|3|1989'da Baltık ülkelerinde bağımsızlık için yaklaşık iki milyon kişi ne yaptı?|El ele insan zinciri kurdu|Genel grev ilan etti|Moskova'ya yürüdü|Limanları kapattı|23 Ağustos 1989'daki "Baltık Yolu" Vilnius, Riga ve Tallinn'i yaklaşık 600 km'lik bir zincirle birleştirdi.
SE|2|Dinamiti bulan ve vasiyetiyle ünlü ödüllerin kurulmasını sağlayan İsveçli kimdir?|Alfred Nobel|Carl Linnaeus|Anders Celsius|Niels Bohr|Nobel dinamitin patentini 1867'de aldı. İlk ödüller 1901'de verildi.
SE|3|1709'da Poltava'da yenilip Osmanlı'ya sığınan İsveç kralı kimdir?|XII. Karl (Demirbaş Şarl)|II. Gustaf Adolf|XIV. Karl Johan|Gustav Vasa|Rus çarı I. Petro'ya yenildi, Bender'de yıllarca kaldı; "Demirbaş" lakabı bu uzun misafirlikten gelir.
NO,DK,SE,IS|1|8.-11. yüzyıllarda uzun gemileriyle Avrupa kıyılarına akın eden İskandinav halkı hangisidir?|Vikingler|Hunlar|Gotlar|Franklar|Vikingler yalnızca akıncı değil, tüccar ve kâşifti; İzlanda ve Grönland'a yerleştiler.
NO|3|14 Aralık 1911'de Güney Kutbu'na ulaşan ilk ekibin lideri kimdi?|Roald Amundsen|Robert Falcon Scott|Ernest Shackleton|Fridtjof Nansen|Norveçli Amundsen, Britanyalı Scott'tan yaklaşık beş hafta önce kutba vardı.
IS|2|İzlanda'da 930 dolaylarında kurulan ve dünyanın en eski parlamentolarından sayılan meclis hangisidir?|Althing|Riksdag|Sejm|Knesset|Althing önceleri açık havada, Thingvellir'de toplanıyordu.
FI|2|Finlandiya 1917'de hangi devletten bağımsızlığını ilan etti?|Rusya|İsveç|Almanya|Danimarka|Finlandiya 1809'a kadar İsveç'e, sonra Rusya'ya bağlıydı. Bağımsızlık 6 Aralık 1917'de ilan edildi.
FI|3|1939-1940'ta Finlandiya ile Sovyetler Birliği arasındaki savaşa ne ad verilir?|Kış Savaşı|Kuzey Savaşı|Buz Savaşı|Baltık Savaşı|Finlandiya bir miktar toprak kaybetti ama bağımsızlığını korudu.
DK|3|1397'de Danimarka, Norveç ve İsveç'i tek hükümdar altında toplayan birlik hangisidir?|Kalmar Birliği|Hansa Birliği|Utrecht Birliği|Lublin Birliği|Birliğin mimarı Kraliçe I. Margrete idi. Birlik 1523'te İsveç'in ayrılmasıyla dağıldı.
IE|2|1845'te İrlanda'da başlayan büyük kıtlığın temel nedeni neydi?|Patates hastalığı|Çekirge istilası|Volkan patlaması|Buğday ambargosu|Yaklaşık bir milyon kişi öldü, en az bir milyon kişi göç etti.
CH|2|1863'te Cenevre'de Kızılhaç'ın kurulmasına öncülük eden kimdir?|Henry Dunant|Florence Nightingale|Jean-Jacques Rousseau|Albert Schweitzer|Dunant, 1859 Solferino Savaşı'nda yaralıların durumundan etkilendi. 1901'de ilk Nobel Barış Ödülü'nü paylaştı.
CH|3|I. Dünya Savaşı'ndan sonra kurulan Milletler Cemiyeti'nin merkezi hangi kentteydi?|Cenevre|Paris|Viyana|Lahey|Cemiyet 1920'de çalışmaya başladı; yerini 1945'te kurulan Birleşmiş Milletler aldı.
BG|2|Osmanlı Devleti'nden 1908'de tam bağımsızlığını ilan eden ülke hangisidir?|Bulgaristan|Yunanistan|Romanya|Sırbistan|Bulgaristan 1878'den beri özerk prenslikti ve 1908'de bağımsızlığını ilan etti.
RO,MD|2|Drakula efsanesine adı karışan Eflak voyvodası kimdir?|III. Vlad (Kazıklı Voyvoda)|Büyük Stefan|Cesur Mihai|János Hunyadi|III. Vlad 15. yüzyılda yaşadı; Bram Stoker 1897'de yazdığı romanda onun lakabını kullandı.
RO|3|Romanya'da Aralık 1989'da devrilen komünist lider kimdir?|Nikolay Çavuşesku|Todor Jivkov|Enver Hoca|Erich Honecker|Ayaklanma Temeşvar'da başladı. Çavuşesku 25 Aralık 1989'da idam edildi.
RS,XK|2|1389'daki I. Kosova Savaşı'nda hayatını kaybeden Osmanlı padişahı kimdir?|I. Murad|I. Bayezid|Orhan Gazi|II. Murad|I. Murad savaş alanında öldürüldü, yerine oğlu Yıldırım Bayezid geçti.
BA|2|Mostar Köprüsü hangi dönemde yapıldı?|Osmanlı dönemi|Roma dönemi|Avusturya dönemi|Yugoslavya dönemi|Mimar Hayreddin'in 1566'da bitirdiği köprü 1993'te yıkıldı, 2004'te yeniden açıldı.
HR,SI,RS,BA,MK,ME|2|II. Dünya Savaşı'ndan sonra Yugoslavya'yı 1980'e kadar yöneten lider kimdir?|Josip Broz Tito|Enver Hoca|Slobodan Miloşeviç|Georgi Dimitrov|Tito, Bağlantısızlar Hareketi'nin de kurucu liderlerindendi.
HR|3|Orta Çağ'dan 1808'e kadar bağımsızlığını büyük ölçüde koruyan Adriyatik ticaret cumhuriyeti hangisidir?|Dubrovnik (Ragusa)|Split|Zadar|Pula|Ragusa Cumhuriyeti Osmanlı'ya vergi vererek ticaret ayrıcalıkları elde etmişti.
AL|2|15. yüzyılda Osmanlı'ya karşı direnen Arnavut lider kimdir?|İskender Bey|İsmail Kemal|Ali Paşa|Kral Zog|Gjergj Kastrioti İskender Bey 1443'ten 1468'deki ölümüne kadar direndi.
ME,MK,BG,RS,GR|3|1912'de Balkan Savaşı'nı başlatan ittifakta hangisi yer almadı?|Romanya|Karadağ|Bulgaristan|Yunanistan|Balkan Birliği'ni Bulgaristan, Sırbistan, Yunanistan ve Karadağ oluşturdu. Romanya II. Balkan Savaşı'na katıldı.
CY|2|Kıbrıs'ı 1571'de Osmanlılar hangi devletten aldı?|Venedik|Ceneviz|Bizans|Memlükler|Mağusa'nın 1571'de düşmesiyle fetih tamamlandı.
EG|1|Antik Mısır'da piramitler hangi amaçla yapıldı?|Firavun mezarı olarak|Tahıl deposu olarak|Savunma kalesi olarak|Pazar yeri olarak|En büyüğü olan Keops (Khufu) Piramidi yaklaşık MÖ 2560'ta tamamlandı.
EG|2|Hiyerogliflerin çözülmesini sağlayan üç yazılı taş hangisidir?|Rosetta Taşı|Hammurabi Steli|Behistun Yazıtı|Mesha Steli|1799'da bulunan taş sayesinde Champollion 1822'de hiyeroglifleri çözdü.
EG|2|Süveyş Kanalı hangi iki denizi birbirine bağlar?|Akdeniz ile Kızıldeniz|Karadeniz ile Akdeniz|Kızıldeniz ile Hazar|Akdeniz ile Atlas Okyanusu|Kanal 1869'da açıldı ve Avrupa-Asya deniz yolunu binlerce kilometre kısalttı.
EG,TR|3|1517'de Mısır'ı alarak Memlük Devleti'ne son veren padişah kimdir?|I. Selim (Yavuz)|II. Bayezid|I. Süleyman|II. Selim|Yavuz, 1516 Mercidabık ve 1517 Ridaniye savaşlarını kazandı.
IQ|1|Yazıyı MÖ 4. binyılın sonlarında Mezopotamya'da ilk kullanan uygarlık hangisidir?|Sümerler|Fenikeliler|Persler|Romalılar|Çivi yazısı kil tabletlere yazılırdı. İlk belgeler çoğunlukla mal kayıtlarıydı.
IQ|2|"Göze göz" ilkesiyle bilinen yasaları koyan Babil kralı kimdir?|Hammurabi|Nabukadnezar|Gılgamış|Asurbanipal|Yasalar MÖ 1750 dolaylarında bir taş stele kazındı; stel bugün Louvre Müzesi'ndedir.
IQ|3|1258'de Bağdat'ı alıp yakıp yıkan Moğol komutanı kimdir?|Hülagü|Batu|Kubilay|Timur|Hülagü, Cengiz Han'ın torunuydu. Bu olayla Bağdat Abbasi Halifeliği sona erdi.
IR|2|Pers (Ahameniş) İmparatorluğu'nun kurucusu kimdir?|II. Kiros (Büyük Kiros)|I. Darius|I. Kserkses|I. Şapur|Kiros MÖ 6. yüzyılda Medleri, Lidyalıları ve Babil'i yenerek imparatorluğu kurdu.
IR|2|1979'daki İran Devrimi'yle devrilen hükümdar kimdir?|Muhammed Rıza Pehlevi|Rıza Şah|Nasıreddin Şah|Şah İsmail|Şah Ocak 1979'da ülkeden ayrıldı; nisan ayında İslam Cumhuriyeti ilan edildi.
IR,TR|2|1514 Çaldıran Savaşı'nda Yavuz Sultan Selim'e yenilen Safevi hükümdarı kimdir?|Şah İsmail|Şah Abbas|Nadir Şah|Uzun Hasan|Osmanlı topçuları savaşın sonucunda belirleyici oldu.
SY,LB|2|Alfabeyi geliştirip Akdeniz'e yayan, denizcilikleriyle ünlü halk hangisidir?|Fenikeliler|Hititler|Asurlular|Etrüskler|Fenike kentleri bugünkü Lübnan ve Suriye kıyılarındaydı. Yunan ve Latin alfabeleri bu yazıdan türedi.
SY|3|750'ye kadar Emevi Halifeliği'nin başkenti olan kent hangisidir?|Şam|Bağdat|Kahire|Medine|Emevilerin yerini alan Abbasiler 762'de Bağdat'ı kurup başkent yaptı.
IL,PS|2|1187'de Hıttin Savaşı'nı kazanıp Kudüs'ü Haçlılardan alan hükümdar kimdir?|Selahaddin Eyyubi|Nureddin Zengi|Baybars|Alp Arslan|Kudüs'ün alınması III. Haçlı Seferi'ne yol açtı.
JO|2|Kayalara oyulmuş Petra kentini başkent yapan halk hangisidir?|Nebatiler|Sümerler|Hititler|Kartacalılar|Nebatiler baharat ve tütsü kervanlarından zenginleşti. Petra bugün Ürdün'dedir.
SA|1|Hz. Muhammed'in 622'de Mekke'den Medine'ye göçüne ne ad verilir?|Hicret|Miraç|Fetih|Hac|Hicret, hicri takvimin başlangıcı kabul edilir.
SA|3|Suudi Arabistan Krallığı 1932'de kimin önderliğinde kuruldu?|Abdülaziz bin Suud|Şerif Hüseyin|Kral Faysal|Muhammed Ali Paşa|İbn Suud olarak da bilinen Abdülaziz, 1902'de Riyad'ı alarak birleşme sürecini başlattı.
YE,OM|3|Kahvenin dünyaya yayıldığı ve adını bir kahve türüne veren Yemen limanı hangisidir?|Moka (Muha)|Aden|Maskat|Cidde|Moka limanı 15.-18. yüzyıllarda kahve ticaretinin merkeziydi.
AE,QA,KW,OM|2|20. yüzyılda petrol bulunmadan önce Körfez kıyılarının önemli geçim kaynağı neydi?|İnci avcılığı|Pamuk tarımı|Altın madenciliği|Balina avcılığı|1930'larda Japon kültür incileri ve dünya ekonomik krizi inci ticaretini çökertti.
KW,IQ|2|1990'da Kuveyt'i işgal ederek Körfez Savaşı'na yol açan ülke hangisidir?|Irak|İran|Suriye|Mısır|İşgal 2 Ağustos 1990'da başladı, Şubat 1991'de koalisyon güçleri Kuveyt'i geri aldı.
GE|2|Gürcistan'ın "altın çağ"ında tahtta olan ünlü kadın hükümdar kimdir?|Kraliçe Tamar|Kraliçe Tomris|Kraliçe Zenobia|II. Katerina|Tamar 1184-1213 arasında hüküm sürdü. Şota Rustaveli bu dönemde yaşadı.
AM|3|Hristiyanlığı 4. yüzyılın başında devlet dini yapan ilk krallık olarak bilinen hangisidir?|Ermenistan|Mısır|Pers|Gotlar|Geleneksel tarih 301'dir. Karar Kral III. Tiridat dönemine aittir.
AZ|2|1918'de kurulan ve 1920'ye kadar süren Azerbaycan Halk Cumhuriyeti'nin önderi kimdi?|Mehmed Emin Resulzade|Haydar Aliyev|Nerimanov|Hüseyin Cavid|Cumhuriyet, kadınlara seçme hakkını tanıyan ilk ülkelerdendi.
KZ|2|Sovyetler Birliği'nin uzay uçuşlarını başlattığı Baykonur Üssü hangi ülkededir?|Kazakistan|Özbekistan|Rusya|Ukrayna|Yuri Gagarin 12 Nisan 1961'de uzaya buradan çıktı.
UZ|2|Başkenti Semerkant olan ve 1402'de Ankara Savaşı'nı kazanan hükümdar kimdir?|Timur|Uluğ Bey|Cengiz Han|Babür|Timur, Ankara Savaşı'nda Yıldırım Bayezid'i esir aldı.
UZ|3|15. yüzyılda Semerkant'ta büyük bir gözlemevi kuran hükümdar ve gökbilimci kimdir?|Uluğ Bey|Ali Kuşçu|El-Biruni|Nasirüddin Tusi|Uluğ Bey Timur'un torunuydu. Yıldız kataloğu uzun süre kullanıldı.
TM|3|Horasan'daki hangi kent, Büyük Selçukluların önemli merkezlerindendi ve bugün Türkmenistan'dadır?|Merv|Nişabur|Isfahan|Herat|Merv, İpek Yolu üzerindeydi. Sultan Sencer'in türbesi buradadır.
KG,KZ|3|751'de Çinliler ile Abbasilerin karşılaştığı ve Orta Asya'nın yönünü etkileyen savaş hangisidir?|Talas Savaşı|Dandanakan Savaşı|Katvan Savaşı|Köse Dağ Savaşı|Karlukların Abbasilerin tarafına geçmesi Tang ordusunun yenilgisinde etkili oldu.
MN|1|1206'da Moğol boylarını birleştirip imparatorluk kuran hükümdar kimdir?|Cengiz Han|Kubilay Han|Attila|Timur|Asıl adı Temuçin olan Cengiz Han'ın kurduğu devlet, tarihin en geniş bitişik kara imparatorluğu oldu.
MN|2|Türk adının geçtiği en önemli erken Türkçe metinler olan Orhun Yazıtları hangi ülkededir?|Moğolistan|Kazakistan|Çin|Kırgızistan|8. yüzyılda Bilge Kağan, Kül Tigin ve Tonyukuk adına dikilen anıtlar Göktürk harfleriyle yazılmıştır.
AF|2|Bamyan'daki dev Buda heykelleri hangi yıl yıkıldı?|2001|1979|1989|2011|6. yüzyıldan kalan heykeller Mart 2001'de Taliban tarafından yıkıldı.
AF|3|Sovyetler Birliği Afganistan'a hangi yıl girdi?|1979|1968|1986|1991|Sovyet birlikleri Aralık 1979'da girdi, Şubat 1989'da çekilmeyi tamamladı.
IN|1|Hindistan'ın bağımsızlığı için şiddetsiz direnişi savunan lider kimdir?|Mahatma Gandhi|Subhas Chandra Bose|Muhammed Ali Cinnah|Rabindranath Tagore|1930'daki Tuz Yürüyüşü en bilinen eylemidir. Hindistan 15 Ağustos 1947'de bağımsız oldu.
IN|2|Tac Mahal'i eşi Mümtaz Mahal'in anısına yaptıran Babür hükümdarı kimdir?|Şah Cihan|Ekber Şah|Babür Şah|Evrengzib|Yapımına 1632 dolaylarında Agra'da başlandı.
IN|3|Kalinga Savaşı'ndan sonra Budizm'i destekleyen Maurya imparatoru kimdir?|Aşoka|Çandragupta|Kanişka|Harşa|Aşoka MÖ 3. yüzyılda barış ve hoşgörü mesajlarını kaya ve sütunlara yazdırdı.
PK|2|MÖ 2500 dolaylarında planlı sokakları ve kanalizasyonuyla dikkat çeken İndus kenti hangisidir?|Mohenjo-daro|Ur|Persepolis|Angkor|Mohenjo-daro bugün Pakistan'ın Sind eyaletindedir.
PK|2|1947'de kurulan Pakistan'ın kurucu lideri kimdir?|Muhammed Ali Cinnah|Muhammed İkbal|Eyüp Han|Liyakat Ali Han|Cinnah ilk genel vali oldu ve 1948'de öldü. Liyakat Ali Han ise ilk başbakandı.
BD|2|Bangladeş 1971'de hangi ülkeden ayrılarak bağımsız oldu?|Pakistan|Hindistan|Myanmar|Birleşik Krallık|Bangladeş 1947'den beri "Doğu Pakistan" adıyla Pakistan'ın parçasıydı.
NP|2|1953'te Everest'in zirvesine ulaşan ilk iki kişi kimdi?|Hillary ve Tenzing|Messner ve Habeler|Mallory ve Irvine|Amundsen ve Scott|Yeni Zelandalı Edmund Hillary ile Şerpa Tenzing Norgay 29 Mayıs 1953'te zirveye çıktı.
NP,IN,BT|2|Budizm'in kurucusu Siddhartha Gautama'nın doğduğu yer kabul edilen Lumbini hangi ülkededir?|Nepal|Hindistan|Sri Lanka|Tayland|Lumbini, UNESCO Dünya Mirası Listesi'ndedir.
LK|2|Sri Lanka'nın 1972'ye kadar kullandığı ad hangisidir?|Seylan|Siyam|Birmanya|Formoza|Seylan çayı adını buradan alır. Siyam Tayland'ın, Birmanya Myanmar'ın eski adıdır.
CN|1|Çin'in kuzey sınırlarını korumak için yüzyıllar boyunca yapılan ünlü yapı hangisidir?|Çin Seddi|Yasak Şehir|Büyük Kanal|Terrakotta Ordusu|Bugün görülen bölümlerin çoğu Ming Hanedanı (1368-1644) döneminden kalmadır.
CN|2|MÖ 221'de Çin'i birleştiren ve Terrakotta Ordusu'yla gömülen imparator kimdir?|Qin Shi Huang|Kubilay Han|Konfüçyüs|Puyi|Yazıyı, parayı ve ölçüleri de birleştirdi. Puyi ise son imparatordu.
CN|2|Hangisi Çin'de icat edilenler arasında sayılmaz?|Teleskop|Kâğıt|Barut|Pusula|Teleskop 17. yüzyılın başında Hollanda'da ortaya çıktı. Kâğıt, barut ve pusula Çin'de geliştirildi.
CN|3|15. yüzyılda dev filosuyla Doğu Afrika'ya kadar giden Çinli amiral kimdir?|Zheng He|Sun Yat-sen|Marco Polo|Li Shimin|Zheng He 1405-1433 arasında yedi sefer yaptı.
JP|1|1945'te atom bombası atılan iki Japon kenti hangileridir?|Hiroşima ve Nagazaki|Tokyo ve Osaka|Kyoto ve Nara|Kobe ve Yokohama|Bombalar 6 ve 9 Ağustos 1945'te atıldı; Japonya 15 Ağustos'ta teslim olduğunu duyurdu.
JP|2|1868'de başlayan ve Japonya'yı hızla sanayileştiren dönemin adı nedir?|Meiji dönemi|Edo dönemi|Heian dönemi|Showa dönemi|Meiji Restorasyonu ile şogunluk sona erdi, yönetim imparator adına yeniden kuruldu.
JP|3|1603'te Edo'da (Tokyo) 250 yıldan uzun sürecek şogunluğu kuran kimdir?|Tokugawa Ieyasu|Oda Nobunaga|Toyotomi Hideyoshi|Minamoto Yoritomo|Tokugawa döneminde Japonya dış dünyaya büyük ölçüde kapandı.
KR|2|15. yüzyılda Kore alfabesi Hangul'u oluşturtan kral kimdir?|Büyük Sejong|Kral Gojong|Yi Sun-sin|Kral Taejo|Hangul, halkın kolay öğrenmesi için 1446'da ilan edildi.
KR,KP|2|Kore Savaşı hangi yıllar arasında yapıldı?|1950-1953|1939-1945|1955-1975|1961-1964|Türkiye de Birleşmiş Milletler gücüne tugay gönderdi. Savaş ateşkesle durdu, barış antlaşması imzalanmadı.
TW|3|Portekizli denizcilerin Tayvan için kullandığı "güzel ada" anlamındaki ad hangisidir?|Formosa|Batavia|Macau|Malabar|"Ilha Formosa" Portekizcede "güzel ada" demektir.
VN|2|Vietnam 1954'te hangi savaşta Fransız ordusunu yendi?|Dien Bien Phu|Tet Saldırısı|Khe Sanh|Hue|Yenilgi Fransa'nın Çinhindi'nden çekilmesine yol açtı.
VN|2|Vietnam Savaşı'nın bitişi kabul edilen Saygon'un düşüşü hangi yıldır?|1975|1965|1968|1989|Kuzey Vietnam birlikleri 30 Nisan 1975'te Saygon'a girdi; kent sonra Ho Chi Minh adını aldı.
KH|2|12. yüzyılda yapılan ve Kamboçya bayrağında yer alan tapınak hangisidir?|Angkor Wat|Borobudur|Bagan|Wat Arun|Khmer kralı II. Suryavarman yaptırdı.
TH|2|Güneydoğu Asya'da Avrupa devletlerinin sömürgesi olmayan ülke hangisidir?|Tayland|Vietnam|Endonezya|Filipinler|O dönemde Siyam adıyla bilinen ülke, Britanya ile Fransa arasında denge politikası izledi.
ID|2|Endonezya bağımsızlığından önce uzun süre hangi ülkenin sömürgesiydi?|Hollanda|İspanya|Fransa|Portekiz|Bağımsızlık 17 Ağustos 1945'te ilan edildi, Hollanda 1949'da tanıdı.
ID|3|1815'teki patlaması ertesi yıl Avrupa'da "yazsız yıl"a yol açan Endonezya yanardağı hangisidir?|Tambora|Krakatau|Merapi|Pinatubo|Atmosfere yayılan küller dünya sıcaklığını düşürdü, 1816'da hasat kayıpları yaşandı.
PH|2|1521'de Filipinler'de öldürülen ve ekibi dünyanın çevresini dolaşan kâşif kimdir?|Ferdinand Macellan|James Cook|Francis Drake|Abel Tasman|Yolculuğu Juan Sebastián Elcano tamamladı ve 1522'de İspanya'ya döndü.
MY,BN,ID|3|1511'de Portekizlilerin ele geçirdiği önemli baharat ticareti limanı hangisidir?|Malakka|Singapur|Manila|Kalküta|Malakka Boğazı, Hint Okyanusu ile Çin Denizi arasındaki ana geçitti.
MM|2|Myanmar'ın 1989'a kadar kullandığı resmî ad hangisidir?|Birmanya|Siyam|Seylan|Kampuçya|Ülke 1948'de Britanya'dan bağımsızlığını kazanmıştı.
LA,KH,VN|2|Laos, Kamboçya ve Vietnam hangi sömürge yönetiminin parçasıydı?|Fransız Çinhindi|Britanya Hindistanı|Hollanda Doğu Hint Adaları|İspanyol Doğu Hint Adaları|Fransız Çinhindi 1887'de kuruldu ve 1954'te sona erdi.
TL|3|Doğu Timor, 1975'e kadar hangi Avrupa ülkesinin yönetimindeydi?|Portekiz|Hollanda|İspanya|Birleşik Krallık|Ardından Endonezya'nın işgali yaşandı; tam bağımsızlık 2002'de geldi.
MA|2|14. yüzyılda Fas'tan yola çıkıp yaklaşık otuz yıl gezen ünlü seyyah kimdir?|İbn Battuta|Evliya Çelebi|Marco Polo|İbn Haldun|Tancalı İbn Battuta Mekke'den Çin'e kadar pek çok yeri gezdi ve Anadolu'yu da anlattı.
MA,EH|3|711'de Kuzey Afrika'dan geçip İberya'nın fethini başlatan komutan kimdir?|Tarık bin Ziyad|Ukbe bin Nafi|Halid bin Velid|Amr bin As|Cebelitarık'ın adı "Cebel-i Tarık" (Tarık'ın Dağı) sözünden gelir.
DZ|2|Cezayir 1962'de hangi ülkeden bağımsızlığını kazandı?|Fransa|İtalya|İspanya|Birleşik Krallık|1954'te başlayan bağımsızlık savaşı 1962 Evian Anlaşmaları ile sona erdi.
DZ,TN|2|Osmanlı donanmasının başına geçen ve 1538 Preveze Deniz Savaşı'nı kazanan denizci kimdir?|Barbaros Hayreddin Paşa|Turgut Reis|Piri Reis|Kılıç Ali Paşa|Barbaros, Cezayir'i yönetirken Osmanlı hizmetine girmişti.
TN|1|Hannibal'in Roma'ya karşı savaştığı Kartaca kenti bugün hangi ülkededir?|Tunus|Mısır|Libya|Fas|Hannibal, II. Pön Savaşı'nda filleriyle Alpler'i aştı. Kartaca MÖ 146'da yıkıldı.
LY|2|1911-1912'de Trablusgarp'ta Osmanlı'ya karşı savaşan ülke hangisidir?|İtalya|Fransa|Britanya|İspanya|Mustafa Kemal de Derne ve Tobruk'ta görev yaptı. Savaş Uşi Antlaşması'yla bitti.
LY|3|Libya'da İtalyan işgaline karşı direnişe önderlik eden "Çöl Aslanı" kimdir?|Ömer Muhtar|Kral İdris|Muammer Kaddafi|Abdülkadir el-Cezairi|Ömer Muhtar 1931'de yakalanıp idam edildi.
SD,SS|3|Antik çağda Nil boyunda, bugünkü Sudan'da kurulan ve kendi piramitlerini yapan krallık hangisidir?|Kuş Krallığı|Aksum Krallığı|Kartaca|Songay|Kuşlu hükümdarlar MÖ 8. yüzyılda Mısır'ı da yönetti. Meroe'de yüzlerce piramit vardır.
SD,EG|2|2011'de Sudan'dan ayrılarak bağımsız olan ülke hangisidir?|Güney Sudan|Eritre|Çad|Uganda|Güney Sudan 9 Temmuz 2011'de bağımsız oldu.
ET|2|1896'da Etiyopya'nın bir Avrupa ordusunu yendiği savaş hangisidir?|Adva Savaşı|Isandlwana Savaşı|Omdurman Savaşı|El Alameyn Savaşı|İmparator II. Menelik İtalyan ordusunu yendi ve Etiyopya bağımsızlığını korudu.
ET,ER,DJ|3|1.-7. yüzyıllarda Kızıldeniz ticaretini yöneten, kendi parasını basan krallık hangisidir?|Aksum|Gana|Benin|Zulu|Aksum bugünkü Etiyopya ve Eritre topraklarındaydı; dev dikilitaşlarıyla tanınır.
SO,KE,TZ|2|Doğu Afrika kıyılarında Bantu ve Arap etkileriyle gelişen ticaret kültürü ve dili hangisidir?|Svahili|Berberi|Hausa|Zulu|Svahili, Arapça "kıyılar" sözcüğünden gelir. Kilwa ve Mombasa önemli liman kentleriydi.
KE|2|1950'lerde Kenya'da Britanya yönetimine karşı çıkan ayaklanmanın adı nedir?|Mau Mau|Maji Maji|Boxer|Sepoy|Kenya 1963'te bağımsız oldu; ilk lideri Jomo Kenyatta idi. Maji Maji bugünkü Tanzanya'da yaşandı.
TZ|2|Tanzanya'nın adı hangi iki bölgenin birleşmesinden doğdu?|Tanganika ve Zanzibar|Tanga ve Zambiya|Tana ve Zanya|Tangiers ve Zaire|Birleşme 1964'te Julius Nyerere önderliğinde oldu.
RW,BI|3|Ruanda'da Tutsilere yönelik soykırım hangi yıl yaşandı?|1994|1974|1984|2004|Yaklaşık yüz günde 800 bin dolayında insan öldürüldü.
UG,ZM,MW|3|Afrika'yı Avrupa devletleri arasında paylaştırma kurallarının görüşüldüğü 1884-1885 konferansı nerede toplandı?|Berlin|Londra|Paris|Brüksel|Konferansa hiçbir Afrikalı temsilci çağrılmadı.
CD,CG|3|1885-1908 arasında Kongo'yu kişisel mülkü gibi yöneten Avrupa kralı kimdir?|II. Leopold|VII. Edward|II. Wilhelm|III. Willem|Belçika Kralı II. Leopold döneminde kauçuk için zorla çalıştırma yüzünden milyonlarca insan öldü.
NG,BJ|2|Ünlü bronz levhalarıyla tanınan Benin Krallığı bugünkü hangi ülkenin topraklarındaydı?|Nijerya|Benin|Gana|Kenya|Krallığın merkezi Nijerya'daki Benin City'dir; bugünkü Benin devletinin eski adı Dahomey'dir.
GH,CI,TG|2|Gana 1957'de bağımsız olmadan önce hangi adla biliniyordu?|Altın Kıyısı|Fildişi Kıyısı|Biber Kıyısı|Köle Kıyısı|Bağımsızlığın önderi Kwame Nkrumah idi.
ML,MR,NE,BF,SN|2|1324'te Mekke yolculuğunda dağıttığı altınlarla ünlenen Mali hükümdarı kimdir?|Mansa Musa|Sundiata Keita|Askia Muhammed|Sonni Ali|Kahire'de o kadar altın dağıttı ki altının değeri düştü.
SN,GM,GN,GW,SL|3|16.-19. yüzyıllarda milyonlarca Afrikalının zorla Amerika'ya götürüldüğü ticarete ne ad verilir?|Atlantik köle ticareti|İpek Yolu ticareti|Trans-Sibirya ticareti|Hansa ticareti|Yaklaşık 12,5 milyon insan gemilere bindirildi; yolda en az 1,5 milyonu öldü.
LR|2|1847'de ABD'den gelen özgür siyahların bağımsızlığını ilan ettiği Afrika ülkesi hangisidir?|Liberya|Gana|Sierra Leone|Senegal|Başkenti Monrovia, adını ABD başkanı James Monroe'dan alır.
CM,GA,GQ,TD,CF|3|Bağımsızlığını kazanan ülke sayısı yüzünden hangi yıl "Afrika Yılı" olarak anılır?|1960|1945|1975|1990|1960'ta 17 Afrika ülkesi bağımsız oldu; bunların 14'ü eski Fransız sömürgesiydi.
AO,MZ|2|Angola ve Mozambik 1975'te hangi ülkeden bağımsız oldu?|Portekiz|İspanya|Belçika|Fransa|1974'teki Karanfil Devrimi sömürgelerin bağımsızlığının yolunu açtı.
ZA|1|27 yıl hapis yattıktan sonra Güney Afrika'nın ilk siyah cumhurbaşkanı olan kimdir?|Nelson Mandela|Desmond Tutu|Steve Biko|Kofi Annan|Mandela 1990'da serbest kaldı, 1994'teki ilk çok ırklı seçimlerden sonra göreve geldi.
ZA,LS,SZ|2|Güney Afrika'da 1948-1994 arasında uygulanan ırk ayrımcılığı rejiminin adı nedir?|Apartheid|Perestroyka|Kolektivizm|Segregasyon Yasası|Apartheid, Afrikaner dilinde "ayrılık" demektir.
ZW,BW|2|Zimbabve adını nereden alır?|Büyük Zimbabve taş kentinden|Zambezi Nehri'nden|İlk başbakanından|Bir altın türünden|11.-15. yüzyıllardaki bu taş kent, altın ve fildişi ticaretinin merkeziydi. Ülke eskiden Rodezya adını taşıyordu.
NA|3|1904-1908'de Herero ve Nama halklarına soykırım uygulayan sömürge gücü hangisiydi?|Almanya|Portekiz|Britanya|Hollanda|Bugünkü Namibya o dönem Alman Güneybatı Afrikası'ydı.
MG|3|Madagaskar'ın ilk yerleşimcilerinin önemli bölümü nereden gelmiştir?|Güneydoğu Asya|Güney Amerika|Avustralya|Arap Yarımadası|Malgaş dili, Borneo'da konuşulan dillerle akrabadır.
US|1|ABD Bağımsızlık Bildirgesi hangi yıl kabul edildi?|1776|1492|1812|1865|Bildirge 4 Temmuz 1776'da kabul edildi; başyazarı Thomas Jefferson'dı.
US|1|Ay'a 1969'da ayak basan ilk insan kimdir?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin|John Glenn|Armstrong, Apollo 11 ile 20 Temmuz 1969'da Ay'a indi. Aldrin ikinci kişiydi.
US|2|Amerikan İç Savaşı sırasında ABD başkanı kimdi?|Abraham Lincoln|George Washington|Ulysses S. Grant|Thomas Jefferson|Savaş 1861-1865 arasında sürdü ve kölelik kaldırıldı.
US|3|ABD Alaska'yı 1867'de hangi ülkeden satın aldı?|Rusya|Kanada|Birleşik Krallık|Fransa|Alaska'ya 7,2 milyon dolar ödendi.
US|3|1930'larda Büyük Buhran'a karşı "New Deal" programını uygulayan başkan kimdir?|Franklin D. Roosevelt|Herbert Hoover|Harry S. Truman|Woodrow Wilson|Roosevelt 1933'te göreve geldi ve dört kez başkan seçildi.
CA|2|Kanada adının kökeni olan "kanata" sözcüğü yerli dilinde ne demektir?|Köy, yerleşim|Büyük göl|Akçaağaç|Kar ülkesi|Sözcük, Saint Lawrence vadisindeki İrokua dilinden gelir.
CA|3|1759'da Britanya'nın Yeni Fransa'yı yendiği savaş hangi kentte oldu?|Québec|Toronto|Vancouver|Halifax|Abraham Ovası Savaşı'ndan sonra Kanada 1763'te Britanya'ya geçti.
MX|2|1521'de İspanyollarca yıkılan ve üzerinde bugün Meksiko'nun bulunduğu Aztek başkenti hangisidir?|Tenochtitlan|Machu Picchu|Chichén Itzá|Cusco|Kent bir göl adası üzerine kuruluydu. Onu Hernán Cortés ele geçirdi.
MX|3|1910'da başlayan Meksika Devrimi'nin "Toprak ve Özgürlük" sloganıyla anılan önderi kimdir?|Emiliano Zapata|Porfirio Díaz|Benito Juárez|Simón Bolívar|Zapata, topraksız köylülerin haklarını savundu ve 1919'da öldürüldü.
GT,HN,BZ,SV,MX|2|Orta Amerika'da piramitler kuran, sıfırı ve gelişmiş takvimleri kullanan uygarlık hangisidir?|Maya|İnka|Nazca|Navajo|Tikal ve Copán gibi kent devletleri 250-900 arasında en parlak dönemini yaşadı.
PA,CR,NI|2|Atlas ile Büyük Okyanus'u bağlayan Panama Kanalı hangi yıl açıldı?|1914|1869|1939|1999|İnşaatı ABD tamamladı; kanal 1999 sonunda Panama'ya devredildi.
CU|2|1959'da Küba Devrimi'yle iktidara gelen lider kimdir?|Fidel Castro|Fulgencio Batista|José Martí|Hugo Chávez|Castro, Che Guevara'nın da katıldığı gerilla mücadelesiyle Batista'yı devirdi.
CU|3|1962'de dünyayı nükleer savaşın eşiğine getiren bunalımda Küba'ya ne yerleştirilmişti?|Sovyet füzeleri|Amerikan uçakları|Çin tankları|Casus uyduları|Kruşçev füzeleri çekti; ABD de Türkiye'deki Jüpiter füzelerini kaldırmayı gizlice kabul etti.
HT|2|1804'te köle ayaklanmasıyla bağımsızlığını kazanan ülke hangisidir?|Haiti|Jamaika|Küba|Bahamalar|Haiti Fransa'dan ayrıldı ve ilk bağımsız siyah cumhuriyet oldu.
DO,BS,JM,TT|2|Kolomb'un 1492'de Amerika'da karaya ilk çıktığı adalar bugün hangi ülkededir?|Bahamalar|Jamaika|Küba|Trinidad ve Tobago|Guanahani adasına çıktı ve ona San Salvador adını verdi.
CO,VE,EC,BO|1|Güney Amerika'nın kuzeyindeki ülkelerin bağımsızlığına önderlik eden "Kurtarıcı" kimdir?|Simón Bolívar|Hernán Cortés|Che Guevara|Eva Perón|Bolivya adını ondan alır. Doğum yeri Karakas'tır.
PE|1|15. yüzyılda And Dağları'nda yapılan Machu Picchu hangi uygarlığa aittir?|İnka|Aztek|Maya|Olmek|İnka hükümdarı Pachacuti döneminde yapıldığı düşünülür.
PE|3|1532'de İnka hükümdarı Atahualpa'yı esir alan İspanyol kimdir?|Francisco Pizarro|Hernán Cortés|Vasco Núñez de Balboa|Diego Velázquez|Atahualpa bir oda dolusu altın fidye ödedi, yine de idam edildi.
BR|1|Brezilya'da Portekizce konuşulmasının nedeni nedir?|Portekiz sömürgesi olması|İspanya ile savaşması|Hollanda'dan göç alması|Kralının İtalyan olması|1494 Tordesillas Antlaşması bölgenin doğusunu Portekiz'e bırakmıştı. Bağımsızlık 1822'de geldi.
BR|3|Brezilya'da kölelik hangi yıl kaldırıldı?|1888|1804|1833|1922|"Altın Yasa" ile kölelik Amerika kıtasında en son burada kaldırıldı.
AR|2|Arjantin, Şili ve Peru'nun bağımsızlığında öne çıkan general kimdir?|José de San Martín|Simón Bolívar|Juan Perón|Antonio López de Santa Anna|San Martín 1817'de ordusuyla And Dağları'nı aştı.
AR|2|1982'de Arjantin ile Birleşik Krallık hangi adalar için savaştı?|Falkland (Malvinas)|Galápagos|Kanarya|Bermuda|Savaş 74 gün sürdü ve adalar Britanya yönetiminde kaldı.
CL|2|1973'te Şili'de Salvador Allende'yi deviren general kimdir?|Augusto Pinochet|Alfredo Stroessner|Jorge Videla|Manuel Noriega|11 Eylül 1973 darbesinden sonra Pinochet 1990'a kadar iktidarda kaldı.
PY,UY|3|1864-1870'te Paraguay'ın üç komşusuna karşı savaştığı savaş hangisidir?|Üçlü İttifak Savaşı|Pasifik Savaşı|Chaco Savaşı|Futbol Savaşı|Paraguay, Brezilya, Arjantin ve Uruguay'a karşı savaşıp nüfusunun büyük bölümünü yitirdi.
GY,SR|3|Surinam 1975'te hangi ülkeden bağımsız oldu?|Hollanda|Fransa|Birleşik Krallık|İspanya|Surinam'da resmî dil bugün de Felemenkçedir. Komşusu Guyana ise Britanya sömürgesiydi.
AU|2|1770'te Avustralya'nın doğu kıyısına ulaşan Britanyalı kaptan kimdir?|James Cook|Francis Drake|Horatio Nelson|Walter Raleigh|Aborjinler ise kıtada en az 50 bin yıldır yaşıyordu.
AU|2|1788'de Sydney'e gelen "İlk Filo" ağırlıklı olarak kimleri taşıyordu?|Mahkûmları|Altın arayıcılarını|Misyonerleri|Balina avcılarını|Britanya, Avustralya'yı ceza sömürgesi olarak kullanmaya bu filoyla başladı.
AU,NZ,TR|1|1915'te Çanakkale'de savaşan ANZAK askerleri hangi ülkelerdendi?|Avustralya ve Yeni Zelanda|Avusturya ve Yeni Zelanda|Avustralya ve Hindistan|Kanada ve Avustralya|25 Nisan her yıl iki ülkede Anzak Günü olarak anılır.
NZ|2|1893'te Yeni Zelanda, kadınlara hangi hakkı tanıyan ilk ülke oldu?|Seçimlerde oy hakkı|Üniversite hakkı|Askerlik hakkı|Pilotluk hakkı|Kampanyanın öncüsü Kate Sheppard'dı.
NZ|3|1840'ta Maori şefleri ile Britanya arasında imzalanan antlaşma hangisidir?|Waitangi|Tordesillas|Nanking|Utrecht|Antlaşmanın İngilizce ve Maorice metinleri arasındaki farklar bugün de tartışılır.
PG,SB,VU,FJ|2|Pasifik adalarına yıldızlar, dalgalar ve çift gövdeli kanolarla yayılan halklar hangi geniş dil ailesindendir?|Avustronezya|Hint-Avrupa|Sami|Bantu|Bu dil ailesi Madagaskar'dan Paskalya Adası'na kadar uzanır.
SB|3|1942-1943'te Solomon Adaları'nda ABD ile Japonya arasında yapılan önemli savaş hangisidir?|Guadalcanal|Midway|Iwo Jima|Okinawa|Guadalcanal, Müttefiklerin Pasifik'teki ilk büyük kara taarruzuydu.
FJ|3|Fiji 1970'te hangi ülkeden bağımsız oldu?|Birleşik Krallık|Fransa|Almanya|ABD|Fiji 1874'te Britanya sömürgesi olmuştu.
*|1|I. Dünya Savaşı hangi yıllar arasında yapıldı?|1914-1918|1905-1910|1939-1945|1912-1913|Savaş 11 Kasım 1918'de Almanya ile yapılan ateşkesle sona erdi.
*|1|Birleşmiş Milletler hangi yıl kuruldu?|1945|1919|1933|1961|BM Antlaşması 24 Ekim 1945'te yürürlüğe girdi.
*|1|Çin'i Akdeniz'e bağlayan tarihî ticaret yolunun adı nedir?|İpek Yolu|Baharat Yolu|Kral Yolu|Amber Yolu|İpeğin yanı sıra kâğıt, fikirler ve dinler de bu yolla yayıldı.
*|1|Tarihte ilk çağ hangi gelişmeyle başlar?|Yazının kullanılması|Ateşin bulunması|Tekerleğin bulunması|Paranın bulunması|Yazı MÖ 4. binyılın sonunda Mezopotamya'da ortaya çıktı. Öncesine tarih öncesi denir.
*|1|Baharat Yolu Hindistan'ı ağırlıklı olarak nereye bağlardı?|Akdeniz limanlarına|Baltık kıyılarına|Sibirya'ya|Amerika'ya|Bu yolun denetimi, Avrupalıları yeni deniz yolları aramaya iten nedenlerdendi.
*|1|Taş Devri'nden sonra insanların bakır ile kalayı karıştırarak elde ettiği alaşım hangisidir?|Tunç|Çelik|Pirinç|Gümüş|Tunç (bronz) bir çağa adını verdi. Pirinç ise bakır ile çinkonun alaşımıdır.
*|2|14. yüzyılda Avrupa nüfusunun yaklaşık üçte birini öldüren salgın hangisidir?|Kara Veba|Kolera|İspanyol gribi|Çiçek|Veba 1347-1351 arasında ticaret yollarıyla yayıldı.
*|2|Parayı ilk kez basan uygarlık olarak genellikle hangisi kabul edilir?|Lidyalılar|Frigler|Sümerler|Mısırlılar|Lidyalılar MÖ 7. yüzyılda altın-gümüş alaşımı elektrondan sikke bastı.
*|2|Soğuk Savaş ağırlıklı olarak hangi iki devlet arasındaydı?|ABD ile Sovyetler Birliği|Almanya ile Fransa|Çin ile Japonya|Britanya ile Almanya|Dönem genellikle 1947-1991 arasına tarihlenir.
*|2|1918-1920'de on milyonlarca insanı öldüren küresel salgın hangisidir?|İspanyol gribi|Kara Veba|Kolera|Sıtma|Adı İspanyol olsa da salgın orada başlamadı; İspanyol basını sansürsüz olduğu için haberler oradan yayıldı.
*|2|Buhar makinesini 1760'lardan itibaren çok daha verimli hâle getiren İskoç mucit kimdir?|James Watt|Thomas Edison|George Stephenson|Michael Faraday|Güç birimi "watt" onun adını taşır.
*|2|1648'de Otuz Yıl Savaşları'nı bitiren barış hangisidir?|Vestfalya Barışı|Versay Antlaşması|Utrecht Barışı|Karlofça Antlaşması|Modern devletler arası ilişkilerin başlangıç noktalarından sayılır.
*|3|Osmanlı'nın ilk büyük toprak kaybı sayılan 1699 tarihli antlaşma hangisidir?|Karlofça|Pasarofça|Küçük Kaynarca|Zitvatorok|II. Viyana Kuşatması'ndan sonraki savaşlar bu antlaşmayla bitti.
*|3|I. Dünya Savaşı'ndan sonra Almanya ile imzalanan antlaşma hangisidir?|Versay|Sevr|Trianon|Nöyyi|Versay 28 Haziran 1919'da imzalandı. Trianon Macaristan, Nöyyi Bulgaristan, Sevr Osmanlı içindi.
*|3|1955'te Asya ve Afrika ülkelerini bir araya getiren konferans nerede yapıldı?|Bandung|Yalta|Kahire|Yeni Delhi|Endonezya'daki Bandung Konferansı, Bağlantısızlar Hareketi'ne zemin hazırladı.
TJ,UZ|3|9.-10. yüzyıllarda Buhara'yı başkent yapan, Tacikistan'ın para birimi somoniye adını veren hanedan hangisidir?|Samaniler|Gazneliler|Karahanlılar|Harzemşahlar|Somoni adı, devletin güçlü hükümdarı İsmail Samani'den gelir.
TR,IR|2|1243 Kösedağ Savaşı'nda Anadolu Selçuklularını yenen güç hangisidir?|Moğollar|Bizanslılar|Haçlılar|Memlükler|Yenilgiden sonra Selçuklular Moğollara vergi veren bir devlete dönüştü ve Anadolu'da beylikler güçlendi.|1243
TR|1|Osmanlı Beyliği'nin kurucusu kimdir?|Osman Bey|Orhan Bey|Ertuğrul Gazi|I. Murad|Beylik 1299 dolaylarında Söğüt ve çevresinde kuruldu; adını Osman Bey'den aldı.|1299
TR|1|Mesnevi'yi yazan ve Konya'da yaşayan düşünür kimdir?|Mevlânâ Celâleddîn-i Rûmî|Hacı Bektaş Veli|Yunus Emre|Ahi Evran|Mevlânâ 1273'te Konya'da öldü. Mesnevi Farsça yazılmıştır.|1273
TR,GR|3|1176 Miryokefalon Savaşı'nda Bizans'ı yenen Selçuklu sultanı kimdir?|II. Kılıç Arslan|I. Alâeddin Keykubad|Alp Arslan|Süleyman Şah|Zafer, Bizans'ın Anadolu'yu geri alma umudunu büyük ölçüde bitirdi.|1176
TR,IR,UZ|2|Selçuklu ticaret yollarında kervanların güvenle konakladığı yapılara ne ad verilir?|Kervansaray|Medrese|Bedesten|İmaret|Yolcular belirli bir süre ücretsiz ağırlanırdı. Aksaray yakınındaki Sultan Hanı 1229'da yapıldı.|1229
TR|2|Anadolu'da esnaf ve zanaatkârları örgütleyen Ahilik teşkilatının öncüsü kimdir?|Ahi Evran|Şeyh Edebali|Hacı Bayram Veli|Nasreddin Hoca|Ahilik, meslek eğitimi ile dürüst ticaret ahlakını birleştirdi. Merkezi Kırşehir'di.|1250
TR,UZ|3|1230 Yassıçemen Savaşı'nda Harzemşah Celâleddin'i yenen Selçuklu sultanı kimdir?|I. Alâeddin Keykubad|II. Gıyâseddin Keyhüsrev|II. Kılıç Arslan|Tuğrul Bey|Harzemşahların yıkılması, Moğollarla Selçuklular arasındaki engeli de ortadan kaldırdı.|1230
TR|2|1402-1413 arasında Osmanlı şehzadelerinin taht için savaştığı döneme ne ad verilir?|Fetret Devri|Lale Devri|Tanzimat Devri|Duraklama Devri|Ankara Savaşı yenilgisiyle başladı, Çelebi Mehmed'in birliği sağlamasıyla bitti.|1402
EG,IL,SY|2|1260 Ayn Calut Savaşı'nda Moğol ilerleyişini durduran devlet hangisidir?|Memlükler|Eyyubiler|Abbasiler|Fatımiler|Savaş bugünkü İsrail topraklarında, Celile bölgesinde yapıldı.|1260
EG|3|1250'de Mısır'da tahta çıkan kadın hükümdar kimdir?|Şecerüddür|Kleopatra|Hatşepsut|Raziye Sultan|Şecerüddür'ün kısa yönetimi, Eyyubilerden Memlüklere geçişin başlangıcı oldu.|1250
CN,MN|1|Çin'de Yuan Hanedanı'nı kuran Moğol hükümdarı kimdir?|Kubilay Han|Cengiz Han|Hülagü Han|Batu Han|Kubilay 1271'de Yuan adını ilan etti ve 1279'da bütün Çin'i yönetimine aldı.|1279
IT,CN|1|Kubilay Han'ın sarayında bulunduğunu anlatan Venedikli gezgin kimdir?|Marco Polo|İbn Battuta|Kristof Kolomb|Vasco da Gama|Anlattıkları Avrupa'da Asya'ya ilgiyi artırdı. Venedik'e 1295'te döndü.|1295
JP|2|1274 ve 1281'de Moğol filolarını dağıtan fırtınalara Japonlar ne ad verdi?|Kamikaze|Tsunami|Bushido|Katana|Kamikaze "ilahi rüzgâr" demektir. Sözcük II. Dünya Savaşı'nda intihar pilotları için de kullanıldı.|1281
MN,KZ,RU|2|Moğolların atlı haberciler ve konak yerleriyle kurduğu posta düzeninin adı nedir?|Yam|Kurultay|Yasa|Otağ|Haberciler her durakta at değiştirerek günde yüzlerce kilometre gidebiliyordu.|1234
RU,KZ,UA|2|Altın Orda Devleti'ni kuran Cengiz Han'ın torunu kimdir?|Batu Han|Hülagü Han|Kubilay Han|Ögeday Han|Başkenti Volga boyundaki Saray kentiydi.|1242
RU,EE|3|1242'de donmuş Peipus Gölü'nde Töton Şövalyelerini yenen Novgorod prensi kimdir?|Aleksandr Nevski|Dmitri Donskoy|IV. İvan|Yaroslav|Bu çarpışma "Buz Üstünde Savaş" olarak anılır.|1242
IN|2|1206'da Delhi Sultanlığı'nı kuran kimdir?|Kutbüddin Aybeg|Gazneli Mahmud|Babür|Şah Cihan|Delhi'deki ünlü Kutub Minar'ın yapımını o başlattı.|1206
IN,PK|3|1236'da Delhi tahtına çıkan kadın hükümdar kimdir?|Raziye Sultan|Nurcihan|Mümtaz Mahal|Şecerüddür|Babası İltutmuş onu veliaht göstermişti. Yönetimi 1240'ta sona erdi.|1236
FR,IT|2|1095'te I. Haçlı Seferi çağrısını yapan papa kimdir?|II. Urbanus|III. Innocentius|X. Leo|VII. Gregorius|Çağrı Fransa'daki Clermont Konsili'nde yapıldı. Haçlılar 1099'da Kudüs'ü aldı.|1095
IT,GR,TR|2|1204'te IV. Haçlı Seferi'nin yağmaladığı kent hangisidir?|Konstantinopolis|Kudüs|Kahire|Antakya|Haçlılar burada 1261'e kadar süren bir Latin İmparatorluğu kurdu.|1204
GR,TR|3|1261'de Konstantinopolis'i Latinlerden geri alan devlet hangisidir?|İznik İmparatorluğu|Trabzon İmparatorluğu|Epir Despotluğu|Bulgar Çarlığı|VIII. Mihail Palaiologos böylece Bizans'ı yeniden kurdu.|1261
GB,FR|2|1337'de başlayan Yüzyıl Savaşları hangi iki krallık arasındaydı?|İngiltere ile Fransa|İspanya ile Portekiz|Lehistan ile Macaristan|Venedik ile Ceneviz|Aralıklarla süren savaşlar 1453'te Fransa'nın üstünlüğüyle bitti.|1337
FR,DE,GB|2|Orta Çağ Avrupası'nda toprağa bağlı köylülere ne ad verilirdi?|Serf|Vasal|Senyör|Şövalye|Serfler efendilerinin izni olmadan topraktan ayrılamazdı. Bu düzene feodalizm denir.|1200
DE,SE,NO,DK,PL|3|Orta Çağ'da Baltık ve Kuzey Denizi ticaretini yöneten kentler birliği hangisidir?|Hansa Birliği|Kalmar Birliği|Lombard Birliği|Delos Birliği|Lübeck, Hamburg ve Danzig (Gdańsk) önde gelen üyelerdi.|1358
HU,PL,HR|2|1241'de Macaristan ve Lehistan'ı istila eden ordu hangisidir?|Moğol ordusu|Osmanlı ordusu|Haçlı ordusu|Viking ordusu|Moğollar, Ögeday Han'ın ölümünün de etkisiyle 1242'de geri çekildi.|1241
ES,MA|2|Aristoteles yorumlarıyla Avrupa'yı etkileyen Kurtubalı filozof kimdir?|İbn Rüşd|İbn Sina|Farabi|Gazali|Avrupa'da Averroes adıyla tanınan İbn Rüşd 1198'de öldü.|1198
ES,PT,MA|3|1212 Las Navas de Tolosa Savaşı'nda Hristiyan krallıklar hangi devleti yendi?|Muvahhidler|Memlükler|Fatımiler|Osmanlılar|Yenilgi, Endülüs'te Müslüman egemenliğinin gerilemesini hızlandırdı.|1212
ET,ER|2|12.-13. yüzyıllarda tek parça kayaya oyulan Lalibela kiliseleri hangi ülkededir?|Etiyopya|Mısır|Ürdün|Ermenistan|On bir kilise Kral Lalibela'nın adını taşır ve bugün de ibadete açıktır.|1200
ML,NE,MR|2|Mali'deki Timbuktu kenti Orta Çağ'da neyiyle ünlüydü?|Medreseleri ve el yazmaları|Gemi tersaneleri|İpek dokumaları|Porselen atölyeleri|Kent, altın ve tuz kervanlarının da durağıydı.|1325
ML,SN,GN|3|1235'te Kirina Savaşı'nı kazanıp Mali İmparatorluğu'nu kuran kimdir?|Sundiata Keita|Mansa Musa|Askia Muhammed|Sumanguru|Sundiata'nın öyküsü yüzyıllarca griot denen sözlü anlatıcılarla aktarıldı.|1235
IR,AZ,IQ|2|Hülagü'nün İran'da kurduğu devletin adı nedir?|İlhanlılar|Altın Orda|Çağatay Hanlığı|Harzemşahlar|Başkentleri Meraga, Tebriz ve Sultaniye oldu. Gazan Han 1295'te Müslüman oldu.|1256
IR,AZ|3|1259'da kurulan Meraga Gözlemevi'nin başındaki bilgin kimdir?|Nasîrüddin Tûsî|Uluğ Bey|Ömer Hayyam|El-Harezmî|Tûsî'nin gezegen modelleri sonraki yüzyıllarda da kullanıldı.|1259
VN,CN|2|13. yüzyılda üç Moğol seferini püskürten Đại Việt bugünkü hangi ülkedir?|Vietnam|Tayland|Endonezya|Kore|1288'de Bạch Đằng Nehri'ne çakılan kazıklar Moğol gemilerini batırdı.|1288
KR|3|1377'de metal harflerle basılan ve bilinen en eski örneklerden olan Jikji nerede basıldı?|Kore|Almanya|Japonya|Hindistan|Jikji, Gutenberg'in İncil'inden yaklaşık 78 yıl önce basıldı.|1377
IS,NO,CA|3|1000 yılı dolaylarında Kuzey Amerika'ya ulaşan İskandinav denizci kimdir?|Leif Erikson|Kızıl Erik|Harald Hardrada|Büyük Knut|Kanada'daki L'Anse aux Meadows yerleşimi Vikinglerin orada bulunduğunu kanıtlar.|1000
TN,EG,DZ|2|Mukaddime'yi yazan ve toplum biliminin öncülerinden sayılan Tunuslu düşünür kimdir?|İbn Haldun|İbn Battuta|İbn Sina|İdrisî|Mukaddime'yi 1377'de tamamladı; devletlerin yükseliş ve çöküşünü "asabiyet" kavramıyla açıkladı.|1377
PE,EC|3|İnkalardan önce Peru kıyısında, kerpiç başkenti Chan Chan'dan yöneten devlet hangisidir?|Chimú|Maya|Aztek|Toltek|Chan Chan, Amerika'nın en büyük kerpiç kentlerinden biriydi.|1300
LT,PL,DE|2|1410 Grunwald Savaşı'nda Lehistan ve Litvanya kimi yendi?|Töton Şövalyelerini|Moğolları|Osmanlıları|Vikingleri|Yenilgi tarikatın Baltık'taki gücünü kırdı.|1410
GB|3|1297'de Stirling Köprüsü'nde İngilizleri yenen İskoç önder kimdir?|William Wallace|Robert Bruce|Macbeth|Rob Roy|Robert Bruce ise 1314'te Bannockburn'de kazandı.|1297
IT|3|1282'de Sicilya'da Fransız yönetimine karşı çıkan ayaklanmaya ne ad verilir?|Sicilya Akşam Duası|Kızıl Haftalar|Karbonari Ayaklanması|Ciompi Ayaklanması|Ayaklanma Palermo'da başladı ve ada Aragon yönetimine geçti.|1282
TH,KH|2|13. yüzyılda Tay yazısının doğuşuyla anılan Sukhothai kralı kimdir?|Ramkhamhaeng|Naresuan|Suryavarman|Chulalongkorn|1292 tarihli yazıt, geleneksel olarak ona bağlanır.|1292
TR|1|Edirne'deki Selimiye Camii'nin mimarı kimdir?|Mimar Sinan|Sedefkâr Mehmed Ağa|Mimar Hayreddin|Balyan ailesi|Sinan, 1575'te tamamlanan bu yapı için "ustalık eserim" demiştir.|1575
TR,GR,IT,ES|2|1571'de Osmanlı donanmasının Haçlı donanmasına yenildiği savaş hangisidir?|İnebahtı|Preveze|Cerbe|Çeşme|Osmanlı donanmayı bir yıl içinde yeniden kurdu ama deneyimli denizcilerini yitirdi.|1571
TR|1|46 yıl ile en uzun süre tahtta kalan Osmanlı padişahı kimdir?|I. Süleyman (Kanuni)|II. Mehmed (Fatih)|II. Abdülhamid|IV. Mehmed|1520'den 1566'ya kadar hüküm sürdü. Avrupa'da "Muhteşem" diye anıldı.|1566
TR|2|1513'te ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?|Piri Reis|Seydi Ali Reis|Barbaros Hayreddin|Turgut Reis|Haritanın kalan parçası Atlas Okyanusu'nu gösterir ve Topkapı Sarayı'ndadır.|1513
TR|3|Osmanlı'da asker beslemesi karşılığında sipahiye verilen toprak gelirine ne denir?|Tımar|İltizam|Avarız|Cülus|Tımar düzeni hem tarımı hem de atlı ordunun masrafını karşılıyordu.|1500
TR,IR,IQ|2|1555'te imzalanan ilk Osmanlı-Safevî antlaşması hangisidir?|Amasya Antlaşması|Kasr-ı Şirin Antlaşması|Zuhab Antlaşması|Ferhat Paşa Antlaşması|Bağdat ve Tebriz konusunda ilk resmî paylaşımı getirdi.|1555
IR,AZ|2|Başkenti İsfahan'a taşıyıp kenti büyük meydanıyla yenileyen Safevî hükümdarı kimdir?|Şah Abbas|Şah İsmail|Şah Tahmasb|Nadir Şah|İsfahan 1598'de başkent oldu. "İsfahan, dünyanın yarısı" sözü bu dönemden kalır.|1598
IN,PK,AF|2|1526 Panipat Savaşı'nı kazanıp Hindistan'da kendi devletini kuran kimdir?|Babür|Ekber|Timur|Şîr Şah|Babür, anılarını Çağatay Türkçesiyle Babürname'de anlattı.|1526
IN,PK|3|Farklı dinlere hoşgörüsüyle tanınan ve cizyeyi kaldıran Babürlü hükümdarı kimdir?|Ekber Şah|Evrengzib|Hümayun|Şah Cihan|Ekber 1556-1605 arasında hüküm sürdü ve her dinden bilgini sarayında tartıştırdı.|1564
CN|2|Pekin'deki Yasak Şehir hangi hanedan döneminde yapıldı?|Ming|Han|Tang|Qing|1420'de tamamlandı ve 1912'ye kadar imparatorluk sarayı olarak kullanıldı.|1420
JP,PT|2|1543'te Japonya'ya ateşli silahları tanıtan Avrupalılar kimlerdi?|Portekizliler|Hollandalılar|İngilizler|Fransızlar|Tüfekler, savaşan beyler arasında hızla yayıldı.|1543
KR,JP|2|1592'de Japon donanmasını "kaplumbağa gemileri"yle durduran Koreli amiral kimdir?|Yi Sun-sin|Zheng He|Sejong|Togo Heihachiro|1597 Myeongnyang'da 13 gemiyle çok daha büyük bir filoyu yendi.|1592
ES,GB|2|1588'de İngiltere'ye gönderilen büyük İspanyol donanmasının adı nedir?|Yenilmez Armada|Gümüş Filosu|İlk Filo|Kutsal Donanma|İngiliz gemileri ve fırtınalar filonun yaklaşık yarısını yok etti.|1588
ES,PT,BR|2|1494'te İspanya ile Portekiz'in yeni toprakları paylaştığı antlaşma hangisidir?|Tordesillas|Utrecht|Vestfalya|Paris|Atlas Okyanusu'ndan geçen bir çizginin batısı İspanya'ya, doğusu Portekiz'e bırakıldı.|1494
BO,PE,ES|3|İspanya'ya büyük gümüş zenginliği sağlayan Potosí madeni bugün hangi ülkededir?|Bolivya|Meksika|Arjantin|Kolombiya|1545'te bulunan madende binlerce yerli ve köle, mita düzeninde zorla çalıştırıldı.|1545
PT,MA|2|15. yüzyılda Portekiz keşif gezilerini destekleyen prens kimdir?|Denizci Henrique|Vasco da Gama|Fernão Mendes|I. Manuel|Gemileri 1415'ten sonra Afrika'nın batı kıyısında adım adım ilerledi.|1415
GB|2|Boşanma isteği yüzünden Roma Kilisesi'nden ayrılan İngiltere kralı kimdir?|VIII. Henry|I. Charles|I. James|III. Richard|1534'te kral kendini İngiltere Kilisesi'nin başı ilan etti.|1534
GB|1|Hamlet ile Romeo ve Juliet'in yazarı kimdir?|William Shakespeare|Charles Dickens|Christopher Marlowe|Geoffrey Chaucer|Oyunları, 1599'da Londra'da açılan Globe Tiyatrosu'nda sahnelendi.|1599
FR|3|1598'de Fransa'da Protestanlara ibadet hakkı tanıyan belge hangisidir?|Nantes Fermanı|Magna Carta|Augsburg Barışı|Haklar Bildirgesi|Fermanı IV. Henri çıkardı; XIV. Louis 1685'te kaldırdı.|1598
FR,TR|2|Kanuni döneminde Fransız tüccarlara tanınan ticaret ayrıcalıklarına ne ad verilir?|Kapitülasyonlar|Tımarlar|Fermanlar|Vakıflar|I. François ile yakınlaşma sırasında gündeme geldi, 1569'da resmî biçimde verildi. Lozan'da kaldırıldı.|1569
DE,AT|3|1555 Augsburg Barışı hangi ilkeyi getirdi?|Prens kendi ülkesinin mezhebini seçer|Bütün kiliseler papaya bağlanır|Köylüler topraklarına sahip olur|Kentler kendi ordusunu kurar|İlke Latince "cuius regio, eius religio" diye bilinir.|1555
IT|1|Mona Lisa tablosunun ressamı kimdir?|Leonardo da Vinci|Michelangelo|Raffaello|Botticelli|1503'te başladığı düşünülen tablo bugün Louvre Müzesi'ndedir.|1503
IT|2|Vatikan'daki Sistina Şapeli'nin tavanını boyayan sanatçı kimdir?|Michelangelo|Leonardo da Vinci|Donatello|Tiziano|Tavanı 1508-1512 arasında boyadı.|1512
IT|2|1610'da teleskopla Jüpiter'in uydularını gördüğünü duyuran bilim insanı kimdir?|Galileo Galilei|Johannes Kepler|Isaac Newton|Tycho Brahe|Gözlemleri Güneş merkezli modeli destekledi. 1633'te Engizisyon'da yargılandı.|1610
NL,BE,ES|2|Hollanda, 16. yüzyılda hangi devlete karşı bağımsızlık savaşı verdi?|İspanya|Fransa|İngiltere|Avusturya|1568'de başlayan savaş 1648'e kadar sürdüğü için "Seksen Yıl Savaşı" denir.|1581
RU|2|1547'de "çar" unvanıyla taç giyen ilk Rus hükümdarı kimdir?|IV. İvan (Korkunç)|I. Petro|III. İvan|Boris Godunov|1552'de Kazan'ı, 1556'da Astrahan'ı aldı.|1547
UA,TR,RU|2|1475'te Osmanlı'ya bağlanan Karadeniz'in kuzeyindeki hanlık hangisidir?|Kırım Hanlığı|Kazan Hanlığı|Sibir Hanlığı|Hive Hanlığı|Kırım süvarileri yaklaşık üç yüzyıl boyunca Osmanlı seferlerine katıldı.|1475
MX,PE,GT,US|2|16. yüzyılda Amerika yerlilerinin nüfusunu en çok azaltan etken neydi?|Avrupa'dan gelen salgınlar|Volkan patlamaları|Kendi iç savaşları|Uzun kuraklıklar|Yerlilerin çiçek ve kızamığa karşı bağışıklığı yoktu.|1520
PE,BO,EC|2|İnkaların kayıt tutmak için kullandığı düğümlü iplere ne ad verilir?|Kipu (quipu)|Hiyeroglif|Papirüs|Kodeks|İnkaların bildiğimiz anlamda yazısı yoktu; düğümler sayıları gösteriyordu.|1500
IT,ES,IE,US|1|Hangi besin, Kolomb'un yolculuklarından sonra Amerika'dan Avrupa'ya geldi?|Domates|Buğday|Pirinç|Zeytin|Patates, mısır, kakao ve biber de Amerika kökenlidir. Bu alışverişe "Kolomb Değişimi" denir.|1492
ML,NE,MA|3|1591'de Songhay İmparatorluğu'nu yıkan Tondibi Savaşı'nı kazanan ülke hangisidir?|Fas|Mısır|Portekiz|Osmanlı|Fas ordusunun ateşli silahları sonucu belirledi.|1591
MA,PT|3|1578 Vadisseyl (Üç Kral) Savaşı'nda Osmanlı'nın da desteklediği Fas kimi yendi?|Portekiz'i|İspanya'yı|Fransa'yı|Hollanda'yı|Kral Sebastião savaşta öldü. Portekiz 1580'de İspanya'yla ortak krala bağlandı.|1578
SE,DK|2|1523'te İsveç'i Kalmar Birliği'nden ayırıp kral olan kimdir?|Gustav Vasa|II. Gustaf Adolf|XII. Karl|I. Margrete|6 Haziran, bugün İsveç'in ulusal günüdür.|1523
PL,LT,UA,BY|3|1569'da Lehistan ile Litvanya'yı tek devlet yapan anlaşma hangisidir?|Lublin Birliği|Kalmar Birliği|Utrecht Birliği|Brest Birliği|Ortak devlette kral, soyluların oyuyla seçiliyordu.|1569
CG,CD,AO|3|16. yüzyılda Portekiz kralına mektup yazıp köle ticaretinden yakınan Kongo kralı kimdir?|I. Afonso|Mansa Musa|II. Menelik|Shaka|Afonso'nun 1526 tarihli mektupları, Afrikalı bir hükümdarın bakışını yansıtan önemli kaynaklardır.|1526
NG,BJ,PT|2|Benin bronzlarının çoğu bugün neden Avrupa ve Amerika müzelerindedir?|1897'de Britanya askerleri yağmaladı|Krallar armağan olarak gönderdi|Kazılarla satın alındı|Müzeler sipariş verdi|Son yıllarda bir bölümü Nijerya'ya geri verildi.|1897
TR|1|İlk Türk matbaasını 1727'de kuran kimdir?|İbrahim Müteferrika|Kâtip Çelebi|Nedim|Şinasi|İlk kitap olan Vankulu Lügati 1729'da basıldı.|1727
TR|2|1718-1730 arasındaki barış, eğlence ve yenileşme dönemine ne ad verilir?|Lale Devri|Fetret Devri|Tanzimat Devri|Meşrutiyet Devri|Dönem, Patrona Halil Ayaklanması ile sona erdi.|1718
TR,RU,UA|2|1774'te Kırım'ın Osmanlı'dan ayrılmasına yol açan antlaşma hangisidir?|Küçük Kaynarca|Karlofça|Pasarofça|Edirne|Rusya 1783'te Kırım'ı kendi topraklarına kattı.|1774
TR|2|"Nizâm-ı Cedîd" adlı yeni orduyu kuran padişah kimdir?|III. Selim|II. Mahmud|I. Abdülhamid|III. Ahmed|1793'te kurulan ordu Avrupa yöntemleriyle eğitildi. III. Selim 1807'de tahttan indirildi.|1793
TR|2|1826'da Yeniçeri Ocağı'nın kaldırılmasına ne ad verilir?|Vaka-i Hayriye|Vaka-i Vakvakiye|Kabakçı Mustafa Olayı|Edirne Vakası|"Hayırlı olay" demektir. Kararı II. Mahmud verdi.|1826
TR|3|1808'de padişah ile âyanlar arasında imzalanan belge hangisidir?|Sened-i İttifak|Islahat Fermanı|Tanzimat Fermanı|Kanun-ı Esasi|Alemdar Mustafa Paşa'nın öncülüğünde hazırlandı; padişahın yetkisini sınırlayan ilk belgelerden sayılır.|1808
RU|2|1762-1796 arasında Rusya'yı yöneten Alman kökenli çariçe kimdir?|II. Katerina|I. Yelizaveta|Anna|Aleksandra|Döneminde Rusya Karadeniz'e indi ve Lehistan'ın paylaşılmasına katıldı.|1783
RU,FR|2|Napolyon'un 1812 Rusya seferi nasıl sonuçlandı?|Ordusunun çoğunu yitirerek çekildi|Moskova'da kalıcı yönetim kurdu|Çarı esir alarak barış imzaladı|Karadeniz limanlarını elde etti|Kış, açlık, hastalık ve Rus saldırıları yaklaşık 600 bin kişilik orduyu eritti.|1812
PL,LT,DE,AT|2|1772-1795 arasında Lehistan'ı paylaşan üç devlet hangileridir?|Rusya, Prusya ve Avusturya|Fransa, İsveç ve Rusya|Osmanlı, Rusya ve Prusya|Avusturya, İtalya ve İsveç|Polonya 1918'de yeniden bağımsız oldu.|1795
US,GB|1|ABD'nin ilk başkanı kimdir?|George Washington|Thomas Jefferson|John Adams|Benjamin Franklin|1789-1797 arasında iki dönem görev yaptı.|1789
US,GB|2|1773'te Amerikalı kolonicilerin vergiyi protesto için denize döktüğü mal neydi?|Çay|Kahve|Tütün|Şeker|"Boston Çay Partisi" bağımsızlık savaşına giden yolun dönüm noktalarındandır.|1773
US,GB,FR|2|ABD'nin bağımsızlığını Britanya'ya kabul ettiren 1783 antlaşması hangisidir?|Paris Antlaşması|Utrecht Antlaşması|Viyana Antlaşması|Gent Antlaşması|Fransa'nın desteği savaşın kazanılmasında önemliydi.|1783
FR|2|18. yüzyılda Ansiklopedi'yi yayımlayarak Aydınlanma'yı yayan düşünür kimdir?|Denis Diderot|René Descartes|Victor Hugo|Blaise Pascal|İlk cilt 1751'de çıktı. D'Alembert de yayıncıları arasındaydı.|1751
FR|2|"Yasaların Ruhu"nda kuvvetler ayrılığını savunan düşünür kimdir?|Montesquieu|Rousseau|Voltaire|Machiavelli|1748'de çıkan kitap yasama, yürütme ve yargının ayrı ellerde olmasını önerdi.|1748
FR|2|1783'te Montgolfier kardeşler hangi buluşla insanlı uçuşu başlattı?|Sıcak hava balonu|Zeplin|Planör|Helikopter|İlk insanlı serbest uçuş 21 Kasım 1783'te Paris'te yapıldı.|1783
FR|1|1789'da ilan edilen ve "İnsanlar özgür ve eşit doğar" ilkesine dayanan belge hangisidir?|İnsan ve Yurttaş Hakları Bildirisi|Magna Carta|Nantes Fermanı|Bağımsızlık Bildirgesi|Bildiri birçok anayasaya örnek oldu, ancak kadınlara ve kölelere hemen uygulanmadı.|1789
GB|1|Kütleçekim yasasını 1687'de yayımlayan bilim insanı kimdir?|Isaac Newton|Robert Hooke|Edmond Halley|James Watt|Yasalar, Principia adlı kitapta yer alır.|1687
GB,IN,BD|2|1757 Plassey Savaşı'ndan sonra Bengal'e egemen olan hangisidir?|İngiliz Doğu Hindistan Şirketi|Fransız Krallığı|Hollanda Cumhuriyeti|Maratha Konfederasyonu|Bir ticaret şirketi böylece milyonlarca insanı yönetmeye başladı.|1757
GB|2|1776'da "Ulusların Zenginliği"ni yazan İskoç iktisatçı kimdir?|Adam Smith|David Hume|Karl Marx|John Locke|Serbest ticaret ve iş bölümünü savundu.|1776
GB,SL,JM|3|Britanya Atlantik köle ticaretini hangi yıl yasakladı?|1807|1776|1865|1888|Köleliğin kendisi Britanya sömürgelerinin çoğunda 1833 yasasıyla kaldırıldı.|1807
GB|2|1796'da çiçek hastalığına karşı ilk aşıyı uygulayan hekim kimdir?|Edward Jenner|Louis Pasteur|Alexander Fleming|Robert Koch|Osmanlı'daki çiçek aşılama yöntemini ise Lady Montagu 1721'de İngiltere'ye tanıtmıştı.|1796
AT,HU,CZ|2|1740-1780 arasında Habsburg topraklarını yöneten kadın hükümdar kimdir?|Maria Theresia|Marie Antoinette|II. Katerina|I. Elisabeth|Zorunlu ilköğretimi başlattı. Marie Antoinette onun kızıydı.|1740
AT|1|Salzburg'da doğan, "Türk Marşı"nın da bestecisi olan müzisyen kimdir?|Wolfgang Amadeus Mozart|Ludwig van Beethoven|Joseph Haydn|Johann Strauss|1782'de sahnelenen "Saraydan Kız Kaçırma" operası da Osmanlı ilgisini yansıtır.|1783
AT,FR,DE|2|1815'te Napolyon sonrası Avrupa düzenini kuran toplantı hangisidir?|Viyana Kongresi|Berlin Kongresi|Paris Konferansı|Yalta Konferansı|Toplantıyı Avusturya dışişleri bakanı Metternich yönlendirdi.|1815
DE,PL|2|Prusya'yı 1740-1786 arasında büyük güce dönüştüren kral kimdir?|II. Friedrich|I. Wilhelm|II. Wilhelm|Otto von Bismarck|"Büyük Friedrich" Aydınlanma düşünürleriyle yakınlığıyla da bilinir.|1763
DE,RU|3|"Aklını kullanma cesaretini göster!" sözüyle Aydınlanma'yı tanımlayan filozof kimdir?|Immanuel Kant|G. W. F. Hegel|Friedrich Nietzsche|Gottfried Leibniz|Kant'ın kenti Königsberg bugün Rusya'nın Kaliningrad kentidir.|1784
IR,IN,AF|2|1739'da Delhi'yi yağmalayan İran hükümdarı kimdir?|Nadir Şah|Şah Abbas|Kerim Han|Ağa Muhammed Han|Babürlülerin ünlü Tavus Tahtı'nı da İran'a götürdü.|1739
CN|2|1644'te kurulan ve Çin'in son hanedanı olan hangisidir?|Qing|Ming|Yuan|Song|Mançu kökenli hanedan 1912'ye kadar sürdü.|1644
JP,NL|3|Japonya kapalıyken ticarete izin verilen tek Avrupa ülkesi hangisiydi?|Hollanda|Portekiz|İngiltere|İspanya|Tüccarlar Nagazaki'deki yapay Dejima adasında kalmak zorundaydı.|1641
IN|3|1799'da Britanya'ya karşı savaşırken ölen ve "Mysore Kaplanı" denen hükümdar kimdir?|Tipu Sultan|Şivaci|Evrengzib|Haydar Ali|Ordusunun demir gövdeli roketleri, Avrupa'daki roket çalışmalarını etkiledi.|1799
IN|3|17. yüzyılda Maratha Devleti'ni kuran önder kimdir?|Şivaci|Tipu Sultan|Ranjit Singh|Ekber|Şivaci 1674'te taç giydi.|1674
ZA,NL|2|1652'de Ümit Burnu'nda yerleşim kuran Avrupalılar kimlerdi?|Hollandalılar|İngilizler|Portekizliler|Almanlar|Cape Town, Asya'ya giden gemilere yiyecek sağlayan bir durak olarak doğdu.|1652
EG,TR|2|1805'te Mısır valisi olup ordu ve sanayiyi yenileyen yönetici kimdir?|Kavalalı Mehmed Ali Paşa|Cezzar Ahmed Paşa|Hidiv İsmail|Tepedelenli Ali Paşa|Kurduğu hanedan Mısır'ı 1952-1953'e kadar yönetti.|1805
EG,FR|2|1798'de Mısır'ı işgal eden Fransız komutan kimdir?|Napolyon Bonapart|Lafayette|XVI. Louis|Robespierre|Osmanlı, Britanya ve Rusya ile iş birliği yaptı. Akka'da Cezzar Ahmed Paşa Napolyon'u durdurdu.|1798
SA|3|1744'te Diriye'de kurulan ilk Suudi devleti kimlerin ittifakına dayanıyordu?|Muhammed bin Suud ile Muhammed bin Abdülvehhab|Şerif Hüseyin ile Britanya|Osmanlı valisi ile bedeviler|Mehmed Ali Paşa ile İbrahim Paşa|Devlet 1818'de Osmanlı adına hareket eden Mısır ordusunca yıkıldı.|1744
SE|2|Canlıları iki adlı Latince sistemle sınıflandıran İsveçli bilim insanı kimdir?|Carl Linnaeus|Charles Darwin|Alfred Nobel|Anders Celsius|"Homo sapiens" adını 1758'de o kullandı.|1758
NP|3|1768'de Nepal'i birleştiren kral kimdir?|Prithvi Narayan Şah|Tribhuvan|Aşoka|Jung Bahadur|Gorkha krallığından yola çıkarak Katmandu Vadisi'ni aldı.|1768
GH|3|Aşanti krallarının birliğini simgeleyen kutsal eşya hangisidir?|Altın Tabure|Gümüş Kılıç|Bronz Maske|Fildişi Taç|Geleneğe göre tabure 1701 dolaylarında halkın ruhunu taşımak üzere gökten indi.|1701
GR,TR|2|1821'de Osmanlı'ya karşı başlayan ve bağımsızlıkla sonuçlanan isyan hangisidir?|Yunan İsyanı|Sırp İsyanı|Celali İsyanları|Patrona Halil İsyanı|Yunanistan'ın bağımsızlığı 1830'da tanındı.|1821
RS,TR|3|1804'te başlayan Sırp İsyanı'nın önderi kimdir?|Kara Yorgi|Miloş Obiliç|Stefan Duşan|Nikola Paşiç|Sırbistan 1878 Berlin Antlaşması'yla tam bağımsız oldu.|1804
BR,PT|3|1807'de Portekiz kraliyet ailesi Napolyon'dan kaçarak nereye taşındı?|Brezilya|Angola|İngiltere|Goa|Rio de Janeiro böylece bir Avrupa krallığının başkenti oldu.|1807
TH|2|1782'de Bangkok'u başkent yapan ve bugünkü hanedanı kuran Siyam kralı kimdir?|I. Rama|Naresuan|Taksin|Chulalongkorn|Chakri Hanedanı bugün de tahttadır.|1782
VN|3|1789'da Çin ordusunu yenip Vietnam'da imparator olan Tây Sơn önderi kimdir?|Quang Trung (Nguyễn Huệ)|Gia Long|Ho Chi Minh|Lê Lợi|Zafer, Yeni Yıl (Tết) günlerinde ani bir saldırıyla kazanıldı.|1789
IS|3|1783'te patlayıp Avrupa'da havayı ve hasadı bozan İzlanda yanardağı hangisidir?|Laki|Hekla|Katla|Vezüv|İzlanda nüfusunun yaklaşık beşte biri kıtlıktan öldü.|1783
MA,US|3|1777'de limanlarını Amerikan gemilerine açarak ABD'yi ilk tanıyanlardan olan ülke hangisidir?|Fas|Osmanlı|İsveç|Rusya|İki ülke arasındaki dostluk antlaşması 1786'da imzalandı.|1777
CH|3|1798'de Fransa'nın işgal edip Helvetya Cumhuriyeti kurduğu ülke hangisidir?|İsviçre|Belçika|Avusturya|Danimarka|1815 Viyana Kongresi ülkenin sürekli tarafsızlığını tanıdı.|1798
TR|1|18 Mart 1915, hangi cephedeki deniz zaferinin yıl dönümüdür?|Çanakkale|Kafkas|Kanal|Galiçya|Nusret mayın gemisinin döktüğü mayınlar İtilaf donanmasına ağır kayıp verdirdi.|1915
TR,RU,AM|2|Aralık 1914'te Osmanlı ordusunun dondurucu soğukta ağır kayıp verdiği harekât hangisidir?|Sarıkamış Harekâtı|Kanal Harekâtı|Büyük Taarruz|Kût'ül-Amâre|Harekâtı Enver Paşa yönetti. Kayıpların çoğu soğuk ve hastalıktandı.|1914
TR,IQ,GB|2|1916'da Osmanlı ordusunun bir Britanya tümenini teslim aldığı yer neresidir?|Kût'ül-Amâre|Gazze|Bağdat|Halep|General Townshend ve yaklaşık 13 bin askeri teslim oldu.|1916
TR|2|Osmanlı Devleti'nin I. Dünya Savaşı'ndan çekildiği ateşkes hangisidir?|Mondros|Mudanya|Lozan|Sevr|30 Ekim 1918'de imzalandı. Mudanya ise 1922'de Kurtuluş Savaşı'nı bitiren ateşkestir.|1918
TR|1|Mustafa Kemal, Millî Mücadele'yi başlatmak için 19 Mayıs 1919'da hangi kente çıktı?|Samsun|Trabzon|İzmir|Sinop|Ardından Amasya Genelgesi, Erzurum ve Sivas kongreleri geldi.|1919
TR,GR|2|30 Ağustos 1922'de kazanılan Büyük Taarruz'un son savaşı hangisidir?|Dumlupınar (Başkomutanlık) Savaşı|Sakarya Savaşı|I. İnönü Savaşı|Kütahya-Eskişehir Savaşları|Türk ordusu 9 Eylül 1922'de İzmir'e girdi.|1922
TR,CH|2|1936'da Boğazların denetimini Türkiye'ye bırakan sözleşme hangisidir?|Montrö|Lozan|Sevr|Londra|Sözleşme İsviçre'nin Montrö kentinde imzalandı ve bugün de yürürlüktedir.|1936
DE,AT,IT|2|I. Dünya Savaşı öncesindeki Üçlü İttifak hangi ülkelerden oluşuyordu?|Almanya, Avusturya-Macaristan, İtalya|Fransa, Rusya, Britanya|Almanya, Osmanlı, Bulgaristan|İtalya, Fransa, Belçika|İtalya 1915'te taraf değiştirip İtilaf yanında savaşa girdi.|1914
FR,GB,RU|2|Üçlü İtilaf hangi ülkelerden oluşuyordu?|Fransa, Rusya, Britanya|Almanya, İtalya, Avusturya-Macaristan|ABD, Fransa, Belçika|Rusya, Sırbistan, Yunanistan|İtilaf 1907'de tamamlandı.|1907
FR,DE|2|1916'da yaklaşık on ay süren ve "kıyma makinesi" diye anılan savaş hangisidir?|Verdun|Marne|Waterloo|Tannenberg|İki taraftan yaklaşık 300 bin asker öldü.|1916
BE,DE|3|1915'te Ypres'te ilk kez büyük çapta kullanılan silah hangisidir?|Klor gazı|Tank|Uçak gemisi|Atom bombası|Tanklar ise 1916'da Somme'da ilk kez kullanıldı.|1915
RU|1|1917'de tahttan çekilen son Rus çarı kimdir?|II. Nikolay|III. Aleksandr|II. Aleksandr|I. Pavel|Romanov Hanedanı 304 yıl sonra sona erdi.|1917
RU,DE,UA|3|1918'de Rusya'yı I. Dünya Savaşı'ndan çıkaran antlaşma hangisidir?|Brest-Litovsk|Versay|Rapallo|Tilsit|Antlaşmayla Kars, Ardahan ve Batum da Osmanlı'ya geri verildi.|1918
JP,RU|2|1904-1905'te Rusya'yı yenerek dünyayı şaşırtan Asya ülkesi hangisidir?|Japonya|Çin|Siyam|Kore|Tsushima Deniz Savaşı'nda Rus donanmasının büyük bölümü yok edildi.|1905
KR,JP|2|1910'da Kore'yi ilhak eden ülke hangisidir?|Japonya|Çin|Rusya|ABD|Japon yönetimi 1945'e kadar sürdü.|1910
CN,TW|2|1912'de kurulan Çin Cumhuriyeti'nin ilk geçici cumhurbaşkanı kimdir?|Sun Yat-sen|Mao Zedong|Çan Kay-şek|Puyi|1911 Devrimi Çin'de iki bin yılı aşan imparatorluk düzenini bitirdi.|1912
CN,GB|3|Afyon Savaşı sonunda 1842'de Britanya'ya bırakılan ada hangisidir?|Hong Kong|Tayvan|Hainan|Makao|Hong Kong 1997'de Çin'e geri verildi.|1842
US|1|1903'te ilk motorlu uçuşu gerçekleştiren kardeşler kimlerdir?|Wright Kardeşler|Lumière Kardeşler|Montgolfier Kardeşler|Grimm Kardeşler|İlk uçuş 12 saniye sürdü.|1903
US|2|1918'de "14 İlke"yi açıklayan ABD başkanı kimdir?|Woodrow Wilson|Theodore Roosevelt|Abraham Lincoln|Herbert Hoover|İlkeler, ulusların kendi kaderini belirlemesini ve bir milletler birliğini öneriyordu.|1918
US,GB,DE|1|1929'da New York Borsası'nın çöküşüyle başlayan ekonomik krize ne ad verilir?|Büyük Buhran|Petrol Krizi|Soğuk Savaş|Lale Çılgınlığı|Kriz işsizliği artırdı ve Avrupa'da aşırı akımların güçlenmesine zemin hazırladı.|1929
MX,DE,US|3|1917'de Almanya'nın Meksika'ya ABD'ye karşı ittifak önerdiği belge hangisidir?|Zimmermann Telgrafı|Balfour Bildirisi|Ems Telgrafı|Sykes-Picot Anlaşması|Telgrafın ortaya çıkması, ABD'nin savaşa girişini hızlandırdı.|1917
SY,IQ,LB,JO,FR,GB|2|1916'da Britanya ve Fransa'nın Orta Doğu'yu gizlice paylaştığı anlaşma hangisidir?|Sykes-Picot|Balfour|San Remo|Uşi|Anlaşmayı 1917 devriminden sonra Bolşevikler dünyaya açıkladı.|1916
IL,PS,GB|3|1917'de Britanya'nın Filistin'de bir Yahudi yurdunu desteklediğini duyuran belge hangisidir?|Balfour Bildirisi|Sykes-Picot Anlaşması|Peel Raporu|McMahon Mektupları|Bildiri, bölgedeki Yahudi olmayan toplulukların haklarına zarar verilmemesini de belirtiyordu.|1917
IN,PK,GB|2|1919'da Britanya askerlerinin silahsız kalabalığa ateş açtığı Hindistan kenti hangisidir?|Amritsar|Kalküta|Bombay|Lahor|Yüzlerce kişinin öldüğü olay bağımsızlık hareketini güçlendirdi.|1919
IE,GB|3|1916'da Dublin'de Britanya'ya karşı çıkan ayaklanmaya ne ad verilir?|Paskalya Ayaklanması|Kanlı Pazar|Kış Ayaklanması|Patates İsyanı|Ayaklanma bastırıldı ama İrlanda'nın büyük bölümü 1922'de özerk devlet oldu.|1916
GR|1|1896'da ilk modern Olimpiyat Oyunları nerede yapıldı?|Atina|Paris|Londra|Roma|Oyunların yeniden başlamasına Pierre de Coubertin öncülük etti.|1896
ET,IT|2|1935'te Habeşistan'a saldıran İtalya'nın lideri kimdi?|Benito Mussolini|Giuseppe Garibaldi|Francisco Franco|III. Vittorio|Milletler Cemiyeti saldırıyı durduramadı. İmparator Haile Selasiye 1941'de ülkesine döndü.|1935
AL|2|1912'de Avlonya'da Arnavutluk'un bağımsızlığını ilan eden kimdir?|İsmail Kemal Bey|İskender Bey|Enver Hoca|Ahmet Zogu|Bağımsızlık 28 Kasım 1912'de, Balkan Savaşı sürerken ilan edildi.|1912
PL,FR|1|İki farklı bilim dalında Nobel alan Polonya doğumlu bilim insanı kimdir?|Marie Curie|Lise Meitner|Rosalind Franklin|Ada Lovelace|1903'te fizik, 1911'de kimya ödülünü aldı.|1911
CU,ES,US|3|1898'de İspanya'nın Küba, Porto Riko ve Filipinler'i yitirdiği savaşın diğer tarafı kimdi?|ABD|Britanya|Meksika|Fransa|Savaş, ABD'nin denizaşırı bir güç olarak yükselişini gösterdi.|1898
NO,SE|2|Norveç 1905'te hangi ülkeyle birliğini barışçı biçimde sona erdirdi?|İsveç|Danimarka|Finlandiya|Almanya|Halk oylamasında 184 kişi dışında herkes ayrılığa evet dedi.|1905
IR|3|1906'da İran'da anayasa ve meclis getiren hareket hangisidir?|Meşrutiyet Devrimi|Beyaz Devrim|Tütün Protestosu|İslam Devrimi|Meclis ilk kez Ekim 1906'da toplandı.|1906
ET,LR,EG|2|1914'te Afrika'da sömürge olmayan iki devlet hangileriydi?|Habeşistan ve Liberya|Mısır ve Fas|Kongo ve Angola|Tunus ve Libya|1914'te kıtanın yaklaşık yüzde 90'ı Avrupa ülkelerinin yönetimindeydi.|1914
ZA,GB|3|1899-1902 arasında Güney Afrika'da Britanya kimlerle savaştı?|Boerler (Afrikanerler)|Zulular|Almanlar|Portekizliler|Britanya sivilleri toplama kamplarına kapattı; on binlerce kişi öldü.|1899
AR,BR,CL|2|1880-1914 arasında Arjantin'e en çok göçmen hangi iki ülkeden geldi?|İtalya ve İspanya|Almanya ve Rusya|İngiltere ve İrlanda|Çin ve Japonya|1914'te ülke nüfusunun yaklaşık üçte biri yurt dışında doğmuştu.|1914
UY,PY,BO|3|1932-1935'te Paraguay ile Bolivya hangi bölge için savaştı?|Gran Chaco|Patagonya|Amazonas|Atacama|Bölgede petrol olduğu düşünülüyordu. Savaşı Paraguay kazandı.|1932
BG,RO,RS|3|1913'te II. Balkan Savaşı'nı komşularına saldırarak başlatan ülke hangisidir?|Bulgaristan|Romanya|Karadağ|Arnavutluk|Osmanlı bu savaş sırasında Edirne'yi geri aldı.|1913
DE|2|1933'te Almanya'da başbakan olup diktatörlük kuran kimdir?|Adolf Hitler|Paul von Hindenburg|Konrad Adenauer|Friedrich Ebert|Yönetimi II. Dünya Savaşı'na ve altı milyon Yahudi'nin öldürüldüğü Holokost'a yol açtı.|1933
TR|2|1952'de Türkiye hangi uluslararası örgüte üye oldu?|NATO|Avrupa Birliği|Birleşmiş Milletler|OPEC|Yunanistan da aynı gün üye oldu.|1952
DE,FR,IT,BE,NL,LU|2|Avrupa Birliği'nin temelini atan 1951 tarihli ortaklık hangi iki ürün üzerineydi?|Kömür ve çelik|Buğday ve şarap|Petrol ve doğal gaz|Pamuk ve ipek|Amaç, savaş sanayisinin ham maddelerini ortak yönetip yeni bir savaşı önlemekti.|1951
RU,UA,KZ,BY|1|Sovyetler Birliği hangi yıl dağıldı?|1991|1985|1989|2000|Dağılmayla on beş bağımsız devlet ortaya çıktı.|1991
CH,FR,GB|2|1989'da CERN'de World Wide Web'i öneren bilim insanı kimdir?|Tim Berners-Lee|Alan Turing|Steve Jobs|Bill Gates|İlk web sitesi 1991'de herkese açıldı.|1989
`.trim().split('\n').map(s=>{const p=s.split('|');return{u:p[0].split(','),z:+p[1],s:p[2],y:p.slice(3,7),a:p[7],n:p.length,t:p[8]?+p[8]:yilBul(p[2],p[3],p[7])}});
// Sorunun yılı: "MÖ 490" -> -490, "14. yüzyıl" -> 1350, "1453" -> 1453
function yilBul(...m){for(const x of m){const e=[...x.matchAll(/(MÖ )?(\d{1,2})\.(?:-\d+\.)? (?:yüzyıl|binyıl)|(MÖ )(\d+)|\b(1\d{3}|20\d\d|[4-9]\d\d)\b(?!,|\d| (?:km|bin|dolar|milyon))/g)][0];if(e)return e[2]?(e[1]?-e[2]*100+50:e[2]*100-50):e[4]?-e[4]:+e[5]}return null}
