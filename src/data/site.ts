// All content copied from ardocapital.tj (Tajik version).
import svcCredit from "@/assets/ardo/svc-credit.jpg";
import svcDeposit from "@/assets/ardo/svc-deposit.jpg";
import svcMobile from "@/assets/ardo/svc-mobile.jpg";
import svcCash from "@/assets/ardo/svc-cash.jpg";
import svcTransfer from "@/assets/ardo/svc-transfer.jpg";
import svcGoods from "@/assets/ardo/svc-goods.jpg";
import svcMhb from "@/assets/ardo/svc-mhb.png";
import crTahsil from "@/assets/ardo/cr-tahsil.jpg";
import crKhonadon from "@/assets/ardo/cr-khonadon.jpg";
import crOila from "@/assets/ardo/cr-oila.jpg";
import crFarzand from "@/assets/ardo/cr-farzand.jpg";
import crDehqon from "@/assets/ardo/cr-dehqon.jpg";
import crNafaqa from "@/assets/ardo/cr-nafaqa.jpg";
import crIstemoli from "@/assets/ardo/cr-istemoli.jpg";
import crSohtmon from "@/assets/ardo/cr-sohtmon.jpg";
import crLegal from "@/assets/ardo/cr-legal.jpg";
import crMebel from "@/assets/ardo/cr-mebel.jpg";
import depKids from "@/assets/ardo/dep-kids.jpg";
import depFamily from "@/assets/ardo/dep-family.jpg";
import depDemand from "@/assets/ardo/dep-demand.jpg";
import depCumulative from "@/assets/ardo/dep-cumulative.jpg";
import depHayot from "@/assets/ardo/dep-hayot.jpg";
import depMeros from "@/assets/ardo/dep-meros.jpg";
import postMobile from "@/assets/ardo/post-mobile.png";
import postDehqon from "@/assets/ardo/post-dehqon.jpg";
import postMebel from "@/assets/ardo/post-mebel.jpg";
import postTuhfa from "@/assets/ardo/post-tuhfa.jpg";
import postInd30 from "@/assets/ardo/post-ind30.jpg";
import postGmw from "@/assets/ardo/post-gmw.jpg";
import postMasoleh from "@/assets/ardo/post-masoleh.jpg";
import partnerVarzin from "@/assets/ardo/partner-varzin.png";
import partnerViolet from "@/assets/ardo/partner-violet.png";
import partnerAkram from "@/assets/ardo/partner-akram.jpg";
import mobPhones from "@/assets/ardo/mob-phones.png";
import slideDeposits from "@/assets/ardo/slide-1.png";
import appApple from "@/assets/ardo/app-apple.png";
import appGoogle from "@/assets/ardo/app-google.png";

export const contacts = {
  address: "ш. Душанбе, куч. Малика Собирова 35",
  footerAddress: "ш. Душанбе, куч. Малика Собирова 35",
  phone1: "+(992) 44 600 21 21",
  phone1Href: "tel:+992446002121",
  phone2: "+(992) 44 600 85 85",
  phone2Href: "tel:+992446008585",
  email: "info@ardocapital.tj",
  hours: "Пн-Пт 8:00 - 17:00",
  trustPhone: "+992 44 600 1520",
  trustNote: "Телефони боварии Бонки миллии Тоҷикистон барои арзу шикоятҳо",
  mapUrl:
    "https://www.google.com/maps?ll=38.567026,68.794986&z=17&t=m&hl=en&gl=US&mapclient=embed&cid=6716287954973135593",
  mapEmbed: "https://maps.google.com/maps?q=38.567026,68.794986&z=16&output=embed",
};

export const social = {
  facebook: "https://www.facebook.com/mdoArdocapital",
  instagram: "https://www.instagram.com/ardocapital/?hl=ru",
  youtube: "https://www.youtube.com/channel/UCb5Qymvwiwj7B8hC0PbheMg",
  telegram: "https://t.me/ardocapital",
  appStore: "https://apps.apple.com/us/app/ardo-capital/id1537556456",
  googlePlay: "https://play.google.com/store/apps/details?id=tj.itservice.ardocapital&hl=ru&gl=US",
};

export const tariffsPdf =
  "https://ardocapital.tj/wp-content/uploads/2018/02/Тарофахои-Ардо-капитал-дар-соли-2021.pdf";

export const companyIntro =
  "ҶСП \"Ардо-Капитал\" аз 15-уми феврали соли 2018 дар асоси иҷозатномаи Бонки миллии Тоҷикистон амал мекунад.";

export type NavItem = { label: string; to?: string; href?: string; desc?: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Асосӣ", to: "/" },
  {
    label: "Дар бораи мо",
    children: [
      { label: "Дар бораи мо", to: "/about", desc: "Таърих, арзишҳо ва иҷозатнома" },
      { label: "Хисоботхо", to: "/reports", desc: "Ҳисоботҳои молиявӣ" },
      { label: "Эълонҳо", to: "/vacancies", desc: "Вазифаҳои холӣ" },
    ],
  },
  {
    label: "Хизматрасониҳо",
    children: [
      { label: "Қарз", to: "/credit", desc: "10 намуди қарз барои шумо" },
      { label: "Пасандозҳо", to: "/deposits", desc: "То 15% солона бо сомонӣ" },
      { label: "Интиқоли байналмилалӣ", to: "/transfer", desc: "Contact, Unistream, ТКБ" },
      { label: "Ҳисобкунак", to: "/calculator", desc: "Пардохти қарз ва даромади пасандоз" },
      { label: "Тарофаҳо", href: tariffsPdf, desc: "Тарофаҳои ташкилот (PDF)" },
    ],
  },
  { label: "Бонки мобилӣ", to: "/mobile-bank" },
  { label: "МХМХ", to: "/mhb" },
  { label: "Ахборот", to: "/news" },
  { label: "Алоқа бо мо", to: "/contact" },
];

export const languages = [
  { label: "RU", href: "https://ardocapital.tj/ru/" },
  { label: "EN", href: "https://ardocapital.tj/en/" },
];

export const services = [
  { key: "credit", title: "Қарздиҳӣ", text: "Қарзҳои фоиданок ба тиҷорат", image: svcCredit, to: "/credit" },
  {
    key: "deposit",
    title: "Хизматрасонии депозитарӣ",
    text: "Идоракунии ҳисобҳо ва баҳисобгирии амалиёти коғазҳои қиматнок",
    image: svcDeposit,
    to: "/deposits",
  },
  { key: "mobile", title: "Бонки - мобилӣ", text: "Амалиётҳои бонкӣ ва идоракунии ҳисобҳо", image: svcMobile, to: "/mobile-bank" },
  {
    key: "cash",
    title: "Хизматрасонии ҳисоббаробаркунию кассавӣ",
    text: "Хизматрасонии ҳисоббаробаркунӣ ва хазинавӣ барои шахсони ҳуқуқӣ ва соҳибкорони инфиродӣ бо шартҳои имтиёзнок.",
    image: svcCash,
  },
  { key: "transfer", title: "Интиқоли маблағҳо", text: "Интихоби васеи системаҳои интиқоли пулӣ", image: svcTransfer, to: "/transfer" },
  { key: "goods", title: "Молҳо ба насия", text: "Харидани мол ба насия бо шартҳои мусоид", image: svcGoods },
  {
    key: "mhb",
    title: "МХМХ",
    text: "Маркази хизматрасонии бонкӣ Ташкилоти амонатии қарзии хурди “Ардо-Капитал”",
    image: svcMhb,
    to: "/mhb",
  },
] as const;

export const credits = [
  { title: "Тахсил", text: "Барои омӯзиши донишҷӯён ва хонандагон.", image: crTahsil },
  { title: "Хонадон", text: "Тартиби пешниҳоди маҳсулоти қарзии “Хонадон”", image: crKhonadon },
  { title: "Оила", text: "Тартиби пешниҳоди маҳсулоти қарзии “Оила”", image: crOila },
  {
    title: "Фарзанд",
    text: "Барои табобати кӯдакон, иштирок дар озмунҳо ва мусобиқаҳо. Фоизи солона аз 24% то 30%.",
    image: crFarzand,
  },
  { title: "Деҳқон", text: "Тартиби пешниҳоди маҳсулоти қарзии “Деҳқон”.", image: crDehqon, post: "dehqon" },
  {
    title: "Устувории нафақахӯр",
    text: "Тартиби пешниҳоди маҳсулоти қарзии “Устувории нафақахӯр”.",
    image: crNafaqa,
  },
  {
    title: "Қарзи истеъмолӣ",
    text: "Қарзи истеъмолӣ аз «Ардо-капитал» ин имконияти фаврии харидории зарурӣ ва пардохти ҳама гуна хизматрасониҳо мебошад.",
    image: crIstemoli,
  },
  { title: "Масолеҳи сохтмонӣ", text: "“Масолеҳи сохтмонии қарзии “Варзин”.", image: crSohtmon, post: "masoleh" },
  { title: "Қарзҳо ба шахсони ҳуқуқӣ", text: "Қарзҳо ба шахсони ҳуқуқӣ", image: crLegal },
  { title: "Мебели дастрас", text: "Мебел бо қарзи бефоиз то 6 моҳ", image: crMebel, post: "mebel" },
];

export const depositRates = [
  {
    title: "Амонати мӯҳлатдор аз 6 моҳ то 1 сол бо сомонӣ",
    rates: "Шахсони воқеӣ 14%. Шахсони ҳуқуқӣ 8%.",
    notes: ["Пардохти фоизҳо ҳар моҳ."],
  },
  {
    title: "Гарави мӯҳлатнок аз 1 то 3 сол бо сомонӣ",
    rates: "Шахсони воқеӣ 15%. Шахсони ҳуқуқӣ 10%.",
    notes: ["Пур кардани он имконпазир аст.", "Пардохти фоизҳо ҳар моҳ."],
  },
  {
    title: "Гарави мӯҳлати амал аз 1 то 3 сол бо доллари ИМА",
    rates: "Шахсони воқеӣ 7%. Шахсони ҳуқуқӣ 5%.",
    notes: ["Пардохти фоизҳо ҳар моҳ."],
  },
  {
    title: "Амонати мӯҳлатдор аз 6 моҳ то 1 сол бо доллари ИМА",
    rates: "Шахсони воқеӣ 5%. Шахсони ҳуқуқӣ 3%.",
    notes: ["Пардохти фоизҳо ҳар моҳ."],
  },
];

export const deposits = [
  { title: "Амонати мӯҳлатноки кудакона", text: "“Бо ҳам калон мешавем”", image: depKids },
  { title: "Хушбахтии оила", text: "аз 12%-15% (сомонӣ) то 8%-10% (доллар)", image: depFamily },
  { title: "То талабот", text: "фоиз надоранд", image: depDemand },
  { title: "Амонатгузорӣ - маҷмӯӣ", text: "аз 12%-15% (сомонӣ) 8%-10% (доллар)", image: depCumulative },
  { title: "Ҳаётбахш", text: "Амонати мӯҳлатноки “Ҳаёт бахш”", image: depHayot },
  { title: "Мерос", text: "Амонати мӯҳлатноки “Мерос”", image: depMeros },
];

export type PostBlock =
  | { type: "h"; text: string }
  | { type: "p"; text: string; label?: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "mobile-banking",
    title: "Бонкдории мобилӣ – содда ва дастрас",
    date: "01.04.2026",
    image: postMobile,
    excerpt:
      "Ҳамёни мобилӣ. Пардохти хизматрасонӣ! Хизматрасонӣ ва молҳоро пардохт кунед, маблағро бе камиссия ба ҳамёнҳои дигар интиқол диҳед.",
    body: [
      { type: "h", text: "Ҳамёни мобилӣ" },
      {
        type: "p",
        label: "Пардохти хизматрасонӣ!",
        text: "Хизматрасонӣ ва молҳоро пардохт кунед, маблағро бе камиссия ба ҳамёнҳои дигар интиқол диҳед.",
      },
      {
        type: "p",
        label: "Вақти худро сарфа намоед!",
        text: "Аз хона набаромада пардохтҳои худро бо бонки мобилӣ амалӣ намоед.",
      },
      { type: "p", label: "Иттилоот!", text: "Аз ҷараёни охирин навигариҳо огоҳӣ дошта бошед" },
      {
        type: "list",
        items: [
          "Операторҳо",
          "Ҳамёни электронӣ",
          "Хизматрасонии Комуналӣ",
          "Хизматрасонии Бонкдорӣ",
          "Интернет ва NGN",
          "TV ва Radio",
          "Интернет",
          "Операторҳои хориҷӣ",
          "Дигар хизматрасониҳо",
        ],
      },
    ],
  },
  {
    slug: "dehqon",
    title: "Дехкон",
    date: "01.04.2026",
    image: postDehqon,
    excerpt:
      "Номгуйи маҳсулот: “ДЕҲҚОН”. Муҳлати қарз: то 18 моҳ. Меъёри фоизӣ: 25 % солона, давраи имтиёзноки бефоиз 3 моҳ.",
    body: [
      { type: "h", text: "Номгуйи маҳсулот: “ДЕҲҚОН”" },
      { type: "p", label: "Муҳлати қарз:", text: "то 18 моҳ" },
      { type: "p", label: "Меъёри фоизӣ:", text: "25 % солона, давраи имтиёзноки бефоиз 3 моҳ." },
      { type: "p", label: "Таъминнокӣ:", text: "кафил, гарав ва ҳосили ҷамъоваришаванда." },
      { type: "h", text: "Тартиби пешниҳоди маҳсулоти қарзии “Деҳқон”" },
      {
        type: "list",
        items: [
          "Додани қарз то 10 000 сомонӣ (маълумот аз ҷойи истиқомат ва аҳли оила, шиноснома, РМА, номнависи амволи хона (нақлиёт) ва ҳатман ҳосили ҷамъоваришаванда).",
          "Додани қарз аз 10 000 то 20 000 сомонӣ (маълумот аз ҷойи истиқомат ва аҳли оила, шиноснома, РМА, кафили пардохтпазир, гарав) ва ҳатман ҳосили ҷамъоваришаванда.",
        ],
      },
    ],
  },
  {
    slug: "mebel",
    title: "“Мебели дастрас”",
    date: "01.04.2026",
    image: postMebel,
    excerpt:
      "Тартиби пешниҳоди маҳсулоти қарзии “Мебели дастрас”. Маблағи қарзи бефоиз ба муҳлати 3-6 моҳ бо усули ануитет.",
    body: [
      { type: "h", text: "Тартиби пешниҳоди маҳсулоти қарзии “Мебели дастрас”" },
      {
        type: "list",
        items: [
          "Маблағи қарзи бефоиз ба муҳлати 3-6 моҳ бо усули ануитет;",
          "Манбаи пардохти маблағи қарзӣ - пардохтпазирии мизоҷ;",
          "Манбаи таъминнокии маблағи қарзӣ – мебели харидоришуда, кафил (зомин), гарав;",
          "Муҳлати пардохти қарз: то 6 моҳ бефоиз, зиёда аз 6 моҳ тибқи талаботи сиёсати қарзии Ташкилот.",
        ],
      },
    ],
  },
  {
    slug: "tuhfa",
    title: "Тӯҳфаҳои солинавӣ",
    date: "31.03.2026",
    image: postTuhfa,
    excerpt: "Тӯҳфаҳои солинавӣ аз ҶСП ТАҚХ “Ардо-Капитал”.",
    body: [],
  },
  {
    slug: "dehkanin",
    title: "Дехканин",
    date: "31.03.2026",
    image: postDehqon,
    excerpt:
      "Наименование кредитного продукта: “ДЕХКАНИН”. Срок кредита: до 18 месяцев. Процентная ставка: 25 % годовых, с предоставлением льготного периода 3 месяца.",
    body: [
      { type: "h", text: "Наименование кредитного продукта: “ДЕХКАНИН”" },
      { type: "p", label: "Срок кредита:", text: "до 18 месяцев" },
      { type: "p", label: "Процентная ставка:", text: "25 % годовых, с предоставлением льготного периода 3 месяца." },
      { type: "p", label: "Обеспечение:", text: "поручитель, залог и ожидаемый урожай." },
      { type: "h", text: "Порядок предоставления кредита “ДЕХКАНИН”" },
      {
        type: "list",
        items: [
          "Предоставление кредита до 10 000 сомони (справка с места жительства и сведения о членах семьи, паспорт, ИНН, опись имущества (транспорт) и ожидаемый урожай в обязательном порядке.",
          "Порядок предоставления кредита от 10 000 до 20 000 сомони (справка с места жительства и сведения о членах семьи, паспорт, ИНН, платежеспособный поручитель и ожидаемый урожай в обязательном порядке.",
        ],
      },
    ],
  },
  {
    slug: "independence-30",
    title: "30 солагии Истиқлолияти Ҷумҳурии Тоҷикистон муборак!",
    date: "08.09.2021",
    image: postInd30,
    excerpt:
      "ҶСП ТАҚХ “Ардо капитал” Шуморо ба муносибати ҷашни 30-солагии Истиқлолияти давлатии Ҷумҳурии Тоҷикистон муборакбод намуда, таманниёти некро мепазирад.",
    body: [
      {
        type: "p",
        text: "ҶСП ТАҚХ “Ардо капитал” Шуморо ба муносибати ҷашни 30-солагии Истиқлолияти давлатии Ҷумҳурии Тоҷикистон муборакбод намуда, таманниёти некро мепазирад.",
      },
    ],
  },
  {
    slug: "global-money-week",
    title: "Global Money Week",
    date: "28.04.2021",
    image: postGmw,
    excerpt:
      "«Global Money Week» – “Ҳафтаи умумиҷаҳонии пул”. ҶСП ТАҚХ “Ардо-капитал” бо мақсади иштироки фаъолона дар доираи Лоиҳаи баланд бардоштани сатҳи саводнокии молиявии аҳолӣ…",
    body: [
      { type: "h", text: "«Global Money Week» – “Ҳафтаи умумиҷаҳонии пул”" },
      {
        type: "p",
        text: "ҶСП ТАҚХ “Ардо-капитал” бо мақсади иштироки фаъолона дар доираи Лоиҳаи баланд бардоштани сатҳи саводнокии молиявии аҳолӣ ва гузаронидани ҳафтаи саводнокии молиявии Global Money Week, дар мавзӯи асосҳои саводнокии молиявӣ дар идораи ташкилот, дар ш.Душанбе барои кӯдакони синни томактабӣ ва хонандагони мактаб дар якҷоягӣ бо волидони онҳо семинар гузаронид. Дар шаҳри Хуҷанд, чунин семинар барои донишҷӯёни мактабҳои олӣ ва хонандагони синфҳои болоии мактабҳо баргузор гардид. Бояд қайд намуд, ки донишҷӯён ва хонандагон ба истифодаи фаъолонаи маҳсулоти молиявӣ таваҷҷӯҳ зоҳир намуданд. Сарфи назар аз синни ҷавонии худ, донишҷӯён ва хонандагон, нақши ташкилотҳои қарзӣ, намудҳои маҳсулот ва хизматрасонии онҳо, инчунин роҳҳои банақшагирии буҷети оилавиро фаъолона муҳокима карданд. Чорабинии мазкур дар доираи дарҳои кушодаи ҶСП ТАҚХ “Ардо-капитал” баргузор гардид ва бо иштироки кӯдакон барои ҳозирин лоиҳаи “Бонки кӯдакон”, “Ҳамёни мобилӣ” ва “Сармоягузории хориҷӣ” пешниҳод карда шуд.",
      },
    ],
  },
  {
    slug: "masoleh",
    title: "Масолеҳи сохтмонии қарзӣ",
    date: "04.01.2021",
    image: postMasoleh,
    excerpt: "Масолеҳи сохтмонӣ бо қарз дар якҷоягӣ бо ширкати “Варзин”.",
    body: [],
  },
];

export const partners = [
  { name: "Варзин", image: partnerVarzin, href: "http://varzin.tj/" },
  { name: "Violet flowers", image: partnerViolet, href: "https://www.facebook.com/violetflowers.tj/" },
  { name: "Акрам мебель", image: partnerAkram, href: "http://akram-mebel.tj/" },
];

export const announcement =
  "Таҷлили “Рӯзи умумиҷаҳонии пасандоз”. Ҳамасола санаи 31-уми октябр дар ҷаҳон ҳамчун “Рӯзи умумиҷаҳонии пасандоз” (World Savings Day) ҷашн гирифта мешавад. Мақсад аз таҷлил ва баргузор намудани чорабинӣ дар доираи “Рӯзи умумиҷаҳонии пасандоз” васеъ кардани имконияти наврасону ҷавонон ҷиҳати ба роҳ мондани ояндаи масъулонаи молиявӣ ва ҳифзи ҳуқуқи истеъмолкунандагони хизматрасониҳои молиявӣ мебошад. Бахшида ба ин рӯз, санаи 31-уми октябри соли ҷорӣ аз ҷониби кормандони ҶСП ТАҚХ \"Ардо-Капитал\" дар Маркази хизматрасонии маблағгузории хурди №2, дар ш.Хуҷанди вилояти Суғд, чорабинии омӯзишӣ гузаронда шуданд.";


export const licenseNo = "№ НБТ 0000088";

export const mobileCategories = [
  "Операторҳо",
  "Ҳамёни электронӣ",
  "Хизматрасонии Комуналӣ",
  "Хизматрасонии Бонкдорӣ",
  "Интернет ва NGN",
  "TV ва Radio",
  "Интернет",
  "Операторҳои хориҷӣ",
  "Дигар хизматрасониҳо",
];

export const mobileBenefits = [
  { title: "Пардохти хизматрасонӣ!", text: "Хизматрасонӣ ва молҳоро пардохт кунед, маблағро бе камиссия ба ҳамёнҳои дигар интиқол диҳед." },
  { title: "Вақти худро сарфа намоед!", text: "Аз хона набаромада пардохтҳои худро бо бонки мобилӣ амалӣ намоед." },
  { title: "Иттилоот!", text: "Аз ҷараёни охирин навигариҳо огоҳӣ дошта бошед" },
];

/* Homepage copy written for the redesign; facts are taken from the pages above. */
export const hero = {
  eyebrow: "Бо иҷозатномаи Бонки миллии Тоҷикистон",
  titleStart: "Молияи оқилона",
  titleAccent: "барои ояндаи шумо",
  text: "Қарзҳо, пасандозҳо, интиқоли байналмилалӣ ва бонки мобилӣ — ҳама дар як ҷо, аз ҶСП ТАҚХ “Ардо-Капитал”.",
  stats: [
    { value: "15%", label: "фоизи солонаи пасандоз бо сомонӣ" },
    { value: "10", label: "намуди маҳсулоти қарзӣ" },
    { value: "2018", label: "соли оғози фаъолият" },
  ],
};

export const advantages = [
  {
    key: "license",
    title: "Иҷозатномаи Бонки миллӣ",
    text: "Аз 15-уми феврали соли 2018 дар асоси иҷозатномаи № НБТ 0000088 амал мекунем.",
  },
  {
    key: "insurance",
    title: "Амонатҳои суғурташуда",
    text: "Амонатҳо тибқи Қонуни ҶТ “Дар бораи суғуртаи амонату пасандозҳо” суғурта карда мешаванд.",
  },
  {
    key: "speed",
    title: "Зудӣ, амният ва баргардонидан",
    text: "Тамоми қарзҳо дар асоси ҳамин се шарт дода мешаванд.",
  },
  {
    key: "together",
    title: "Мо бо шумо якҷоя кор мекунем",
    text: "Мо ҳар як муштариро мешиносем ва ба ӯ дар расидан ба ҳадафҳои худ кумак мекунем.",
  },
];

/* Homepage banner slider (copied from the ardocapital.tj main slider) */
export type HeroSlide =
  | { id: "mobile"; kind: "phones"; title: string; subtitle: string; image: string; stores: { label: string; href: string; image: string }[] }
  | { id: "deposits"; kind: "coins"; title: string; subtitle: string; image: string; to: "/deposits"; cta: string }
  | { id: "credit"; kind: "circles"; title: string; subtitle: string; circles: { image: string; x: number; y: number; size: number }[]; to: "/credit"; cta: string };

export const heroSlides: HeroSlide[] = [
  {
    id: "mobile",
    kind: "phones",
    title: "Бонки мобилӣ",
    subtitle: "Содда ва дастрас",
    image: mobPhones,
    stores: [
      { label: "App Store", href: social.appStore, image: appApple },
      { label: "Google Play", href: social.googlePlay, image: appGoogle },
    ],
  },
  {
    id: "deposits",
    kind: "coins",
    title: "Пасандозҳо",
    subtitle: "Барои шахсони воқеӣ ва ҳуқуқӣ",
    image: slideDeposits,
    to: "/deposits",
    cta: "Муфассал",
  },
  {
    id: "credit",
    kind: "circles",
    title: "Қарзҳо",
    subtitle: "Барои шахсони воқеӣ ва ҳуқуқӣ",
    to: "/credit",
    cta: "Муфассал",
    // x / y = centre in % of the picture area, size = diameter in % of its height
    circles: [
      { image: crTahsil, x: 10, y: 20, size: 30 },
      { image: crSohtmon, x: 30, y: 38, size: 34 },
      { image: crMebel, x: 52, y: 16, size: 28 },
      { image: crOila, x: 80, y: 24, size: 44 },
      { image: crKhonadon, x: 61, y: 50, size: 27 },
      { image: crDehqon, x: 16, y: 78, size: 33 },
      { image: crLegal, x: 41, y: 80, size: 37 },
      { image: crFarzand, x: 71, y: 82, size: 31 },
      { image: crIstemoli, x: 91, y: 70, size: 36 },
    ],
  },
];

export const heroSliderLabels = {
  region: "Пешниҳодҳои асосӣ",
  prev: "Слайди қаблӣ",
  next: "Слайди навбатӣ",
  goTo: (n: number) => `Ба слайди ${n} гузаштан`,
  slide: (n: number, total: number) => `${n} аз ${total}`,
};

/* Calculator. Rates come from the pages above; `null` = not published, the client types it in. */
export const loanProducts: { title: string; rate: number | null; maxMonths: number }[] = credits.map((c) => ({
  title: c.title,
  rate: c.title === "Деҳқон" ? 25 : c.title === "Фарзанд" ? 24 : c.title === "Мебели дастрас" ? 0 : null,
  maxMonths: c.title === "Деҳқон" ? 18 : c.title === "Мебели дастрас" ? 6 : 60,
}));

export const depositProducts = [
  { title: "Сомонӣ, 6–12 моҳ", rate: 14, minMonths: 6, maxMonths: 12, currency: "сомонӣ" },
  { title: "Сомонӣ, 1–3 сол", rate: 15, minMonths: 12, maxMonths: 36, currency: "сомонӣ" },
  { title: "Доллар, 6–12 моҳ", rate: 5, minMonths: 6, maxMonths: 12, currency: "USD" },
  { title: "Доллар, 1–3 сол", rate: 7, minMonths: 12, maxMonths: 36, currency: "USD" },
];
