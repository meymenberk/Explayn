// CATAN (Ana Oyun) kuralları, Türkçe. Tek kaynak: mobile/assets/rules/catan/Catan.pdf (resmî Türkçe kural kitabı, 12 sayfa).
// Metin kitaptan kopyalanmadı, kendi cümlelerimizle yeniden yazıldı. `pages` = PDF sayfa numarası (kitaptaki baskı numarasıyla aynı).
// Şekil (UI ile sözleşme, değiştirmeden önce sor):
// CATAN = { summary: [string], sections: [{ id, title, pages: [n], blocks: [
//   {type:'p',text} | {type:'example',title?,text,image?} | {type:'image',key,caption?} |
//   {type:'cost',label,items:[key],result?:key} | {type:'list',items:[string]} ] }] }
// Görsel anahtarları geçici (CATAN_IMG ile eşleştirilecek).

export const CATAN = {
  summary: [
    'Amaç: 10 Zafer Puanına ilk ulaşan kazanır.',
    'Sıran gelince iki zar at. Çıkan sayının yazdığı arazilere değen her köy 1, her şehir 2 kaynak kartı kazandırır (herkes için).',
    '7 gelirse kimse kaynak almaz: 7’den fazla kartı olan yarısını atar, zarı atan Hırsızı taşır ve bir rakipten rastgele 1 kart çeker.',
    'Sonra istediğin sırayla ticaret yap (oyuncularla, kasayla 4:1, limanla 3:1 veya 2:1) ve inşa et.',
    'Yol = Tuğla + Odun. Köy = Tuğla + Odun + Yün + Buğday. Şehir = 2 Buğday + 3 Demir. Gelişim Kartı = Yün + Buğday + Demir.',
    'Puanlar: köy 1, şehir 2, Zafer Puanı kartı 1, En Uzun Yol 2, En Güçlü Ordu 2.',
  ],
  sections: [
    {
      id: 'goal',
      title: 'Oyunun Amacı',
      pages: [2],
      blocks: [
        { type: 'p', text: 'Catan adasına yeni vardınız. Adanın verdiği beş kaynağı (Odun, Tuğla, Demir, Yün, Buğday) zar şansıyla ve akıllı ticaretle toplayıp köy, şehir ve yol kurarak yayılırsınız. Rakipler istediğiniz yere sizden önce yerleşebilir, hırsız da kaynaklarınızı alabilir.' },
        { type: 'p', text: '10 Zafer Puanına ilk ulaşan oyuncu kazanır. Puan; köy ve şehir kurarak, Gelişim Kartı alarak ve En Uzun Yol ya da En Güçlü Ordu kartını kazanarak toplanır.' },
      ],
    },
    {
      id: 'contents',
      title: 'Kutu İçeriği',
      pages: [3],
      blocks: [
        { type: 'image', key: 'box_contents', caption: 'Kutudan çıkan her şey' },
        {
          type: 'list',
          items: [
            '6 kıyı parçası (limanlar üstlerinde basılı)',
            '19 altıgen arazi: 3 Taş Ocağı, 4 Orman, 4 Mera, 4 Tarla, 3 Dağ, 1 Çöl',
            '18 sayı pulu: 2 ve 12’den birer tane, 3–11 arası (7 hariç) ikişer tane',
            '16 şehir, 20 köy, 60 yol (4 renk; her renkte 4 şehir, 5 köy, 15 yol)',
            '1 Hırsız figürü ve 2 zar',
            '4 Yapı Maliyeti kartı ve 2 Özel Puan kartı (En Uzun Yol, En Güçlü Ordu)',
            '25 Gelişim Kartı: 14 Şövalye, 5 Zafer Puanı, 2 Monopol, 2 Yol Yapımı, 2 İcat',
            '95 Kaynak Kartı: Tuğla, Odun, Yün, Buğday ve Demir’den 19’ar tane',
            '2 kart kabı ve 4 figür kutusu (ilk oyundan önce kutuları numara sırasıyla birleştirin)',
          ],
        },
      ],
    },
    {
      id: 'setup',
      title: 'İlk Oyun İçin Kurulum',
      pages: [4, 5],
      blocks: [
        { type: 'p', text: 'İlk oyununuzda kitapta çizilen hazır başlangıç haritasını kullanmanız önerilir.' },
        { type: 'image', key: 'map_first_game', caption: 'İlk oyun haritası' },
        { type: 'p', text: '1. Kıyılar: Kıyı parçalarını, kenarlarındaki aynı numaralar yan yana gelecek şekilde birleştirin.' },
        { type: 'p', text: '2. Arazi altıgenleri: Arazileri haritadaki gibi dizin. Çöl dışındaki beş arazi birer kaynak üretir: Taş Ocağı → Tuğla, Orman → Odun, Mera → Yün, Tarla → Buğday, Dağ → Demir. Çöl hiçbir şey üretmez.' },
        { type: 'p', text: '3. Sayı pulları: Pulları haritadaki gibi arazilerin üstüne koyun. Çöle pul konmaz.' },
        { type: 'p', text: '4. Hırsız: Hırsız figürü Çöl’de başlar.' },
        { type: 'p', text: '5. Oyuncu parçaları: Herkes bir renk seçer ve o rengin 2 köyünü ve 2 yolunu haritada gösterilen yerlere koyar. Kalan 3 köy, 4 şehir ve 13 yol önünüzde durur. 3 kişi oynarken beyaz parçalar kutuya döner.' },
        { type: 'p', text: '6. Geri kalanlar: Kaynak kartlarını türlerine göre ayırıp yüzü açık olarak kart kabına koyun. Gelişim kartlarını karıştırıp kabın son boş bölmesine yüzü kapalı koyun. Herkes bir Yapı Maliyeti kartı alır. En Uzun Yol ve En Güçlü Ordu kartlarını haritanın yanına, zarları herkesin uzanabileceği bir yere koyun.' },
        { type: 'p', text: '7. Başlangıç kaynakları: Her oyuncu, beyaz yıldızlı köyünün değdiği her araziden o arazinin kaynağından 1 kart alır. Bu kartlar ilk elinizdir; elinizi oyun boyunca gizli tutarsınız.' },
        { type: 'example', title: 'Örnek', text: 'Mavinin yıldızlı köyü Taş Ocağı, Dağ ve Tarla’ya değiyor. Mavi oyuna 1 Tuğla, 1 Demir ve 1 Buğday ile başlar.', image: 'ex_start_resources' },
        { type: 'p', text: '8. Kim başlar: Herkes iki zar atar, en yüksek atan başlar. Sıra saat yönünde ilerler.' },
        { type: 'image', key: 'edge_intersection', caption: 'Kenar (yol yeri), kesişim (köy yeri), liman ve sayı pulu' },
      ],
    },
    {
      id: 'turn',
      title: 'Bir Tura Genel Bakış',
      pages: [6],
      blocks: [
        { type: 'p', text: 'Sıra saat yönünde döner. Sırası gelen oyuncu iki aşamayı sırayla oynar:' },
        {
          type: 'list',
          items: [
            '1. Kaynak Üretimi: Zarları atarsınız; sonuca göre masadaki herkes kaynak kazanabilir. 7 gelirse Hırsız devreye girer.',
            '2. Ticaret ve İnşaat: Oyuncularla, kasayla veya limanlarla takas yaparsınız; yol, köy, şehir kurar veya Gelişim Kartı alırsınız. Bunları istediğiniz sırayla ve istediğiniz kadar yapabilirsiniz.',
          ],
        },
        { type: 'p', text: 'Turunuzun herhangi bir anında (zar atmadan önce bile) en fazla 1 Gelişim Kartı oynayabilirsiniz; ama o tur satın aldığınız kartı oynayamazsınız. İşiniz bitince zarları solunuzdaki oyuncuya verin; sıra ondadır.' },
      ],
    },
    {
      id: 'production',
      title: 'Kaynak Üretimi',
      pages: [6, 7],
      blocks: [
        { type: 'p', text: 'İki zarı birlikte atıp sayıları toplayın.' },
        { type: 'p', text: '7 dışında bir sayı geldiyse: O sayının pulunu taşıyan her arazi üretir ve masadaki herkes kazanır. Arazinin köşelerine değen her köy 1, her şehir 2 kaynak kartı getirir; kartları kart kabından alır, elinizde gizli tutarsınız. Aynı arazinin çevresinde birkaç yapınız varsa her biri için ayrı ayrı alırsınız.' },
        { type: 'p', text: 'Kart kabında bir kaynaktan herkese yetecek kadar kart kalmadıysa, o üretimde o kaynağı kimse almaz.' },
        { type: 'example', title: 'Örnek', text: 'Zar toplamı 4: Turuncunun 4’lü Ormana değen 2 köyü var, 2 Odun alır; kırmızının bir köyü var, 1 Odun alır. 8 gelseydi yalnızca kırmızı 1 Buğday alırdı. Kırmızının köyü şehir olsaydı her iki durumda da 2 kart alırdı.', image: 'ex_production' },
        { type: 'p', text: '7 geldiyse: Kimse kaynak almaz. Onun yerine sırayla:' },
        { type: 'p', text: 'El sınırı: Herkes elindeki Kaynak Kartlarını sayar. 7’den fazla kartı olan, kartlarının yarısını kendisi seçip kart kabına geri koyar; yarım sayı aşağı yuvarlanır (9 kartı olan 4 kart atar).' },
        { type: 'image', key: 'hand_limit', caption: '7’den fazla kart: yarısı geri döner' },
        { type: 'p', text: 'Hırsız: Zarı atan oyuncu Hırsızı başka bir arazi altıgenine taşımak zorundadır; Hırsız oradaki sayı pulunu kapatır. Sonra o araziye köyü veya şehri değen bir oyuncunun elinden rastgele 1 Kaynak Kartı çekip kendi eline alır.' },
        { type: 'example', title: 'Örnek', text: 'Mavi 7 attı ve Hırsızı bir Ormana koydu. Bu Ormana turuncunun bir köyü, kırmızının bir şehri değiyor. Mavi ikisinden birini seçip onun elinden 1 kart çeker.', image: 'ex_robber' },
        { type: 'p', text: 'Dikkat: Hırsızın üstünde durduğu arazinin sayısı gelirse o arazi üretmez; ona değen köy ve şehirlerin sahipleri o kaynağı alamaz.' },
        { type: 'p', text: 'Kaynaklar dağıtıldıktan ya da Hırsız taşındıktan sonra zarı atan oyuncu Ticaret ve İnşaat aşamasına geçer.' },
      ],
    },
    {
      id: 'trade',
      title: 'Ticaret',
      pages: [7, 8],
      blocks: [
        { type: 'p', text: 'Ticaret ve İnşaat aşamasında ticaret ve inşaatı istediğiniz sırayla, istediğiniz kadar yaparsınız; başka bir şey yapmak istemeyince turunuzu bitirirsiniz. Sıra sizdeyken Kaynak Kartlarınızla dilediğiniz kadar takas yapabilirsiniz. Üç çeşit ticaret vardır:' },
        { type: 'p', text: 'Oyuncularla: Neye ihtiyacınız olduğunu ve karşılığında ne verebileceğinizi söyleyin; diğerleri de kendi tekliflerini yapabilir. Anlaştığınız oyuncuyla kartları değişirsiniz.' },
        { type: 'p', text: 'Dikkat: Diğer oyuncular yalnızca sırası olan oyuncuyla ticaret yapabilir, kendi aralarında yapamazlar.' },
        { type: 'example', title: 'Örnek', text: 'Sıra mavide ve 1 Buğday istiyor. Turuncu, 1 Yün karşılığında 1 Buğday verebileceğini söylüyor. Mavi kabul eder, kartlar değişilir.', image: 'ex_trade' },
        { type: 'p', text: 'Kasayla (4:1): Aynı türden 4 kaynak kartını kart kabına verip kaptan istediğiniz 1 kaynağı alırsınız.' },
        { type: 'image', key: 'trade_bank', caption: '4 Odun → 1 Demir' },
        { type: 'p', text: 'Limanla: Bir limana değen köyünüz veya şehriniz varsa kasayla daha iyi oranla takas yaparsınız.' },
        { type: 'p', text: '3:1 limanı: Aynı türden 3 kart verip istediğiniz 1 kaynağı alırsınız (kasadan 1 kart daha ucuz).' },
        { type: 'image', key: 'harbor_3_1', caption: '3 Odun → 1 Demir' },
        { type: 'p', text: '2:1 limanı: Limanda resmi olan kaynaktan 2 kart verip istediğiniz 1 kaynağı alırsınız.' },
        { type: 'image', key: 'harbor_2_1', caption: 'Odun limanı: 2 Odun → 1 Demir' },
      ],
    },
    {
      id: 'building',
      title: 'İnşaat',
      pages: [8, 9, 10],
      blocks: [
        { type: 'p', text: 'Sıranızda yapı kurarak hem üretiminizi hem puanınızı artırırsınız. Maliyeti kart kabına ödeyip yapıyı haritada uygun bir yere koyarsınız. Sıra sizdeyken istediğiniz kadar inşa edebilirsiniz.' },
        { type: 'cost', label: 'Yol', items: ['res_brick', 'res_wood'], result: 'piece_road' },
        { type: 'p', text: 'Yollar yalnızca kenarlara kurulur. Kenar, iki arazi arasındaki ya da bir araziyle kıyı arasındaki çizgidir; her kenarda en fazla 1 yol olur. Kenarlar kesişimlerde başlar ve biter; kesişim altıgenlerin birleştiği köşedir (adanın içinde 3, kıyıda 2 araziye değer).' },
        { type: 'p', text: 'Yeni yol, kendi yollarınızdan birine ya da kendi köyünüzün veya şehrinizin bulunduğu bir kesişime bağlanmalıdır. Bir kesişimde başka oyuncunun köyü veya şehri varsa, o noktanın öbür yanındaki yolunuz bağlantı sayılmaz.' },
        { type: 'example', title: 'Örnek', text: 'Mavi yeşille işaretli kenarlara yol kurabilir; çarpı olan kenarlara kuramaz.', image: 'ex_road' },
        { type: 'cost', label: 'Köy', items: ['res_brick', 'res_wood', 'res_wool', 'res_grain'], result: 'piece_settlement' },
        { type: 'p', text: 'Köy yalnızca kendi yolunuzun ulaştığı bir kesişime kurulur ve asgari uzaklık kuralına uymalıdır.' },
        { type: 'p', text: 'Asgari uzaklık kuralı: Köyü kuracağınız kesişime komşu olan üç kesişimin hiçbirinde, sizinki dahil, köy veya şehir olamaz.' },
        { type: 'example', title: 'Örnek', text: 'Kırmızı yalnızca yeşil işaretli kesişime köy kurabilir; çarpılı kesişimler uzaklık kuralı yüzünden yasaktır.', image: 'ex_distance' },
        { type: 'p', text: 'Her köyünüz üretimde kaynak getirir; başlangıç köylerinden hiçbir farkı yoktur. Köy 1 Zafer Puanıdır.' },
        { type: 'cost', label: 'Şehir', items: ['res_grain', 'res_grain', 'res_ore', 'res_ore', 'res_ore'], result: 'piece_city' },
        { type: 'p', text: 'Şehir yalnızca var olan bir köyü geliştirerek kurulur: köy figürünü kaldırıp yerine şehir koyarsınız. Kaldırılan köy önünüze döner, sonra yeniden kullanılabilir.' },
        { type: 'p', text: 'Şehir köyün iki katı üretir: zar sayısı şehrinize değen araziye gelirse 2 kart alırsınız. Şehir 2 Zafer Puanıdır.' },
        { type: 'image', key: 'ex_city', caption: 'Köy şehre dönüşür, köy figürü oyuncuya geri döner' },
        { type: 'cost', label: 'Gelişim Kartı', items: ['res_wool', 'res_grain', 'res_ore'], result: 'dev_back' },
        { type: 'p', text: 'Ticaret ve İnşaat aşamasında istediğiniz zaman ve istediğiniz kadar Gelişim Kartı alabilirsiniz. Maliyeti ödeyip desteden 1 kartı kapalı çekersiniz. Kartı istediğiniz zaman kendiniz görebilirsiniz ama oynayana kadar rakiplerden gizli tutarsınız.' },
      ],
    },
    {
      id: 'dev_cards',
      title: 'Gelişim Kartları',
      pages: [10, 11],
      blocks: [
        { type: 'p', text: 'Her Gelişim Kartı bir kez kullanılır. Satın aldığınız tur oynayamazsınız ve bir turda en fazla 1 Gelişim Kartı oynarsınız (Zafer Puanı kartları bu sınıra dahil değildir). Beş çeşit kart vardır.' },
        { type: 'image', key: 'dev_knight', caption: 'Şövalye' },
        { type: 'p', text: 'Şövalye (14 kart): Hırsızı başka bir araziye taşırsınız ve 7 kuralındaki gibi o araziye değen bir oyuncudan rastgele 1 kaynak kartı çekersiniz. Oynanan Şövalyeler önünüzde açık durur (En Güçlü Ordu için sayılır).' },
        { type: 'p', text: 'Monopol, Yol Yapımı ve İcat (ikişer kart): Kartın üstündeki talimatı uygular, sonra kartı önünüze açık koyarsınız.' },
        {
          type: 'list',
          items: [
            'Monopol: Bir kaynak türü söylersiniz; diğer oyuncular ellerindeki o türden bütün kartları size verir.',
            'Yol Yapımı: Bedavaya 2 yol kurarsınız.',
            'İcat: Kart kabından istediğiniz 2 kaynak kartını alırsınız.',
          ],
        },
        { type: 'image', key: 'dev_progress', caption: 'Monopol, Yol Yapımı, İcat' },
        { type: 'p', text: 'Zafer Puanı (5 kart): Her biri 1 puandır ve oyun boyunca gizli kalır. Yalnızca kendi turunuzda, toplamınız 10 veya daha fazla olduğunda açarsınız. Aynı turda birden fazla açabilirsiniz; satın aldığınız tur bile açabilirsiniz.' },
        { type: 'image', key: 'dev_vp', caption: 'Zafer Puanı kartı' },
      ],
    },
    {
      id: 'special',
      title: 'En Uzun Yol ve En Güçlü Ordu',
      pages: [9, 11],
      blocks: [
        { type: 'image', key: 'card_longest_road', caption: 'En Uzun Yol' },
        { type: 'p', text: 'En Uzun Yol (2 puan): Birbirine bağlı en az 5 yollu kesintisiz bir hat kuran ilk oyuncu bu kartı alır. Hat, başka oyuncunun köyü veya şehriyle bölünmemiş olmalı; ana hattan ayrılan yan dallar sayılmaz. Bir başkası daha uzun bir yol kurduğu anda kart hemen ona geçer.' },
        { type: 'example', title: 'Örnek', text: 'Kırmızının yan dallar sayılmadan 6 yollu kesintisiz bir hattı var, kartı o alır. Turuncunun 7 yolu olsa da araya kırmızının köyü girdiği için hattı 3 ve 4’lük iki parçaya bölünmüş; en uzun yolu 4 sayılır.', image: 'ex_longest_road' },
        { type: 'image', key: 'card_largest_army', caption: 'En Güçlü Ordu' },
        { type: 'p', text: 'En Güçlü Ordu (2 puan): Önünde 3 açık Şövalye kartı olan ilk oyuncu bu kartı alır. Başka bir oyuncu kart sahibinden daha fazla açık Şövalyeye sahip olduğu anda kart ona geçer.' },
      ],
    },
    {
      id: 'end',
      title: 'Oyunun Sonu',
      pages: [11],
      blocks: [
        { type: 'p', text: 'Kendi turunuzda 10 veya daha fazla Zafer Puanına ulaştığınız anda oyun biter ve siz kazanırsınız.' },
        { type: 'p', text: 'Puanlar: köy 1, şehir 2, Zafer Puanı kartı 1, En Uzun Yol 2, En Güçlü Ordu 2.' },
        { type: 'example', title: 'Örnek', text: 'Mavi 10 puana ulaşıp kazanıyor: 2 şehir (4), 3 köy (3), En Uzun Yol (2) ve 1 Zafer Puanı kartı (1). Kırmızı 1 şehir, 4 köy ve En Güçlü Ordu ile 8 puanda; turuncu 2 şehir ve 4 köyle 8 puanda; beyaz 1 şehir, 3 köy ve 1 Zafer Puanı kartıyla 6 puanda kalıyor.', image: 'ex_game_end' },
      ],
    },
    {
      id: 'advanced_setup',
      title: 'Tecrübeli Oyuncular İçin Kuruluş',
      pages: [12],
      blocks: [
        { type: 'p', text: 'Her oyunu farklı bir haritayla oynamak için:' },
        {
          type: 'list',
          items: [
            '1. Kıyı parçalarını rastgele birleştirin.',
            '2. Arazi altıgenlerini kapalı karıştırıp rastgele yerleştirin, sonra yüzlerini açın.',
            '3. Sayı pullarını ters çevirip arkalarındaki harflere göre alfabetik sıralayın. Rastgele bir köşeden başlayıp dıştan içe doğru, saat yönünün tersine dizin; Çöl’ü atlayın. Bitince pulları çevirin.',
            '4. Hırsızı Çöl’e koyun.',
          ],
        },
        { type: 'image', key: 'map_variable', caption: 'Sayı pullarının diziliş yönü' },
        { type: 'p', text: 'Yerleşim aşaması: Bu kurulumda başlangıç yapılarınızın yerini kendiniz seçersiniz. Zar atıp ilk oyuncuyu belirleyin.' },
        { type: 'p', text: '1. tur: Saat yönünde herkes istediği bir kesişime 1 köy ve o köye bitişik 1 yol koyar. Asgari uzaklık kuralı (sayfa 9) burada da geçerlidir.' },
        { type: 'p', text: '2. tur: En son köyü koyan oyuncu başlar; bu kez saat yönünün tersine herkes ikinci köyünü ve ona bitişik yolunu koyar. Sıra 1-2-3-4-4-3-2-1 şeklindedir.' },
        { type: 'p', text: 'Başlangıç kaynakları: Herkes ikinci köyünün değdiği her araziden 1 kaynak kartı alır.' },
        { type: 'p', text: 'Dikkat: İlk ve son köyü ilk oyuncu koyar. Yerleşim bitince oyunu o oyuncu zar atarak başlatır; oyun 6. sayfadaki gibi devam eder.' },
      ],
    },
  ],
};
