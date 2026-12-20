/* ==========================================================================
   CHEKBROO — PROJECTS DATA  (the only file you edit to manage your work)
   --------------------------------------------------------------------------
   ADD     1) Put images in  public/projects/<project-id>/   (cover.jpg, 02.jpg ...)
           2) Copy the example below into PROJECTS and fill it in.
   REPLACE Overwrite the image file with the same name (or change the path).
   REMOVE  Delete the entry (and, if you like, its image folder).

   • While PROJECTS is empty, clearly marked PLACEHOLDER slots are shown.
     As soon as you add your first real project they disappear automatically.
   • Text can be a plain string (same in EN and UZ) or { en:'...', uz:'...' }.
     If "uz" is missing, the English text is used.
   • Images are served untouched from /public — no resizing, no recompression.
     Upload full-quality PNG/JPG/WebP exports.
   • category: 'youtube' | 'social' | 'branding'
   • ratio (optional): cover frame shape, e.g. '16/9', '4/5', '1/1', '3/4'.
     Default: youtube 16/9 · social 4/5 · branding 4/3. Full images are always
     shown uncropped inside the project view.
   • color (optional): background shown behind/while the image loads.
   • The order of this list is the order on the website.

   EXAMPLE
   {
     id: 'tech-reviews-thumbnails',
     category: 'youtube',
     year: '2026',
     cover: '/projects/tech-reviews-thumbnails/cover.jpg',
     images: ['/projects/tech-reviews-thumbnails/02.jpg', '/projects/tech-reviews-thumbnails/03.jpg'],
     title: { en: 'Tech Reviews Thumbnails', uz: 'Texnika sharhlari muqovalari' },
     description: { en: 'Thumbnail system for a 500K channel.', uz: '...' },
     role: { en: 'Thumbnail design', uz: 'Muqova dizayni' },
     ratio: '16/9',
     color: '#111111',
   },
   ========================================================================== */

export const CATEGORIES = {
  youtube:  { en: 'YouTube Thumbnails',   uz: 'YouTube muqovalari' },
  social:   { en: 'Social Media Design',  uz: 'Ijtimoiy tarmoq dizayni' },
  branding: { en: 'Branding & Identity',  uz: 'Brending va kimlik' },
};

const P = f => `/projects/it-school/${f}`;
const M = f => `/projects/mendeleyev/${f}`;
const S = f => `/projects/mendeleyev-schools/${f}`;
const PR = f => `/projects/premium-school/${f}`;
const Q = f => `/projects/qoqoncha-marketing/${f}`;
const Y = f => `/projects/youtube-thumbnails/${f}`;
const RX = f => `/projects/romax/${f}`;
const Z = f => `/projects/zbki/${f}`;

export const PROJECTS = [
  {
    id: 'it-school',
    category: 'social',
    accent: '#6fba63',                 // IT SCHOOL brand green (used inside the case study)
    cover: P('card.png'), ratio: '887/1152', color: '#06130b',   // card in the Selected Works grid
    logo: P('logo.png'),               // original logo, shown in the project intro
    title: 'IT SCHOOL',
    subtitle: { en: 'Brand & Social Media Design', uz: 'Brend va ijtimoiy tarmoq dizayni' },
    intro: { en: 'A complete visual content design project for IT SCHOOL.', uz: 'IT SCHOOL uçun tayyorlangan töliq vizual kontent dizayni loyihasi.' },
    description: {
      en: 'A series of Instagram Reels covers for IT SCHOOL, featuring educational topics, street interviews, book recommendations, modern careers and student life. A modern, clean visual identity built on a green brand palette, bold readable typography and one consistent composition across every cover.',
      uz: 'IT SCHOOL uçun Instagram Reels muqovalari turkumi: ta’limiy mavzular, köçadagi intervyular, kitob tavsiyalari, zamonaviy kasblar va talabalik hayoti. Yaşil brend ranglari, qalin va oson öqiladigan tipografiya hamda barça muqovalarda yagona kompozitsiya asosida yaratilgan zamonaviy, toza vizual kimlik.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Education & IT', uz: 'Ta’lim va IT' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Brand & Social Media Design', uz: 'Brend va ijtimoiy tarmoq dizayni' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: 'Reels covers, social media posts', uz: 'Reels muqovalari, ijtimoiy tarmoq postlari' } },
    ],
    highlights: [
      { en: 'Modern and clean visual identity', uz: 'Zamonaviy va toza vizual kimlik' },
      { en: 'Green brand color palette', uz: 'Yaşil brend ranglar palitrasi' },
      { en: 'Bold and readable typography', uz: 'Qalin va oson öqiladigan tipografiya' },
      { en: 'Consistent visual composition', uz: 'Yagona va izçil kompozitsiya' },
      { en: 'Professional social media aesthetics', uz: 'Professional ijtimoiy tarmoq estetikasi' },
    ],
    /* Each section = its own gallery. Add/replace/remove images in the lists below. */
    sections: [
      {
        id: 'reels',
        label: { en: 'Reels Covers', uz: 'Reels muqovalari' },
        desc: { en: 'Instagram Reels cover designs.', uz: 'Instagram Reels muqova dizaynlari.' },
        ratio: '9/16',   // shape of the frame; images are never cropped
        images: ['01','02','03','04','05','06','07','08','09','10'].map(n => P(n + '.jpg')),
      },
      {
        id: 'posts',
        label: { en: 'Social Media Posts', uz: 'Ijtimoiy tarmoq postlari' },
        desc: { en: 'Instagram post designs and promotional graphics.', uz: 'Instagram post dizaynlari va reklama grafikalari.' },
        ratio: '4/5',
        images: [
          P('post-01.jpg'),
          P('post-02.jpg'),
          // Carousel posts: one card in the grid, click moves through the slides
          { slides: ['smm-01.jpg','smm-02.jpg','smm-03.jpg','smm-04.jpg'].map(P) },
          { slides: ['ai-01.jpg','ai-02.jpg','ai-03.jpg','ai-04.jpg'].map(P) },
        ],   // ← add more post designs here, e.g. 'post-03.jpg'
        empty: { en: 'Post designs will be added here.', uz: 'Post dizaynlari bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'mendeleyev',
    category: 'social',
    accent: '#2c8bfb', accentRgb: '44,139,251', accentDark: '18,52,120',   // brand blue (case study colours)
    cover: M('card.png'), ratio: '887/1152', color: '#070d1f',               // card in the Selected Works grid
    logo: M('logo.png'),               // logo shown in the project intro (cropped from your image — replace with the original logo file when you have it)
    title: 'MENDELEYEV',
    subtitle: { en: 'Brand & Social Media Design', uz: 'Brend va ijtimoiy tarmoq dizayni' },
    intro: { en: 'A complete visual content design project for MENDELEYEV learning centers.', uz: 'MENDELEYEV öquv markazlari uçun tayyorlangan töliq vizual kontent dizayni loyihasi.' },
    description: {
      en: 'Visual content design for the MENDELEYEV learning centers: Instagram Reels covers and social media posts created for the brand.',
      uz: 'MENDELEYEV öquv markazlari uçun vizual kontent dizayni: brend uçun yaratilgan Instagram Reels muqovalari va ijtimoiy tarmoq postlari.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Education', uz: 'Ta’lim' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Brand & Social Media Design', uz: 'Brend va ijtimoiy tarmoq dizayni' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: 'Reels covers, social media posts', uz: 'Reels muqovalari, ijtimoiy tarmoq postlari' } },
    ],
    highlights: [
      { en: 'Bright blue palette on deep navy', uz: 'Qora-kök fonda yorqin kök brend ranglari' },
      { en: 'Clean, modern look for learning centers', uz: 'Öquv markazlari uçun zamonaviy va toza köriniş' },
      { en: 'Bold, easy-to-read titles on every cover', uz: 'Har bir muqovada qalin va oson öqiladigan sarlavhalar' },
      { en: 'Carousel posts built on one consistent layout', uz: 'Yagona maketga qurilgan karusel postlar' },
      { en: 'Reels covers and posts in one visual system', uz: 'Reels muqovalari va postlar — bitta vizual tizimda' },
    ],
    sections: [
      {
        id: 'reels',
        label: { en: 'Reels Covers', uz: 'Reels muqovalari' },
        desc: { en: 'Instagram Reels cover designs.', uz: 'Instagram Reels muqova dizaynlari.' },
        ratio: '9/16',
        images: ['01','02','03','04','05','06','07','08','09','10'].map(n => M('reels-' + n + '.jpg')),
        empty: { en: 'Reels covers will be added here.', uz: 'Reels muqovalari bu yerga qöşiladi.' },
      },
      {
        id: 'posts',
        label: { en: 'Social Media Posts', uz: 'Ijtimoiy tarmoq postlari' },
        desc: { en: 'Instagram post designs and promotional graphics.', uz: 'Instagram post dizaynlari va reklama grafikalari.' },
        ratio: '4/5',
        images: [
          M('post-01.jpg'),
          { slides: ['summer-01.jpg','summer-02.jpg','summer-03.jpg'].map(M) },
          { slides: ['qabul-01.jpg','qabul-02.jpg','qabul-03.jpg','qabul-04.jpg'].map(M) },
          { slides: ['why-01.jpg','why-02.jpg','why-03.jpg','why-04.jpg'].map(M) },
          M('post-02.jpg'),
        ],   // ← add posts here; carousel = { slides: [M('a.jpg'), M('b.jpg')] }
        empty: { en: 'Post designs will be added here.', uz: 'Post dizaynlari bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'mendeleyev-schools',
    category: 'social',
    accent: '#ff2d55', accentRgb: '255,45,85', accentDark: '120,10,30',   // red from the project cover
    cover: S('card.jpg'), ratio: '887/1152', color: '#0a0507',
    logo: S('logo.png'),
    title: { en: 'MENDELEYEV SCHOOLS', uz: 'MENDELEYEV MAKTABLARI' },
    subtitle: { en: 'Schools Project', uz: 'Maktablar loyihasi' },
    intro: { en: 'A design portfolio for the MENDELEYEV schools project.', uz: 'MENDELEYEV maktablari loyihasi uçun dizaynlar portfoliosi.' },
    description: {
      en: 'Instagram Reels covers created for the MENDELEYEV schools project: a consistent red-and-white title system across school life, results, interviews and admissions.',
      uz: 'MENDELEYEV maktablari loyihasi uçun yaratilgan Instagram Reels muqovalari: maktab hayoti, natijalar, intervyular va qabul mavzularida yagona qizil-oq sarlavha tizimi.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Education', uz: 'Ta’lim' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Schools Project', uz: 'Maktablar loyihasi' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: 'Reels covers, social media posts', uz: 'Reels muqovalari, ijtimoiy tarmoq postlari' } },
    ],
    highlights: [
      { en: 'Bold red-and-white color palette', uz: 'Jarangdor qizil-oq ranglar palitrasi' },
      { en: 'One title system for school life, results, interviews and admissions', uz: 'Maktab hayoti, natijalar, intervyu va qabul uçun yagona sarlavha tizimi' },
      { en: 'Red logo and accent carried through every piece', uz: 'Qizil logotip va aksent har bir dizaynda takrorlanadi' },
      { en: 'Confident, trustworthy school character', uz: 'Işonçli va jiddiy maktab xarakteri' },
      { en: 'Results and admissions carousels', uz: 'Natijalar va qabul karusellari' },
    ],
    sections: [
      {
        id: 'reels',
        label: { en: 'Reels Covers', uz: 'Reels muqovalari' },
        desc: { en: 'Instagram Reels cover designs.', uz: 'Instagram Reels muqova dizaynlari.' },
        ratio: '9/16',
        images: ['01','02','03','04','05','06','07','08','09','10'].map(n => S('reels-' + n + '.jpg')),
        empty: { en: 'Reels covers will be added here.', uz: 'Reels muqovalari bu yerga qöşiladi.' },
      },
      {
        id: 'posts',
        label: { en: 'Social Media Posts', uz: 'Ijtimoiy tarmoq postlari' },
        desc: { en: 'Instagram post designs and carousels.', uz: 'Instagram post va karusel dizaynlari.' },
        ratio: '4/5',
        images: [
          { slides: ['results-01.jpg','results-02.jpg','results-03.jpg','results-04.jpg'].map(S) },
          { slides: ['talim-01.jpg','talim-02.jpg','talim-03.jpg','talim-04.jpg'].map(S) },
          S('post-01.jpg'),
          S('post-02.jpg'),
        ],   // ← add posts here; carousel = { slides: [S('a.jpg'), S('b.jpg')] }
        empty: { en: 'Post designs will be added here.', uz: 'Post dizaynlari bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'premium-school',
    category: 'social',
    accent: '#ff7a1a', accentRgb: '255,122,26', accentDark: '8,70,125',   // brand orange (case study colours)
    cover: PR('card.jpg'), ratio: '887/1152', color: '#07162b',
    logo: PR('logo.png'),
    title: 'PREMIUM SCHOOL',
    subtitle: { en: 'Reels Cover Design', uz: 'Reels muqovalari dizayni' },
    intro: { en: 'Instagram Reels covers for PREMIUM SCHOOL.', uz: 'PREMIUM SCHOOL uçun Instagram Reels muqovalari.' },
    description: {
      en: 'A series of Instagram Reels covers for PREMIUM SCHOOL: school life, student stories, expert talks and admissions. A bold blue-and-orange title system with a pencil motif repeated across every cover.',
      uz: 'PREMIUM SCHOOL uçun Instagram Reels muqovalari turkumi: maktab hayoti, öquvçilar hikoyalari, ekspert suhbatlari va qabul. Har bir muqovada takrorlanadigan qalam motivli qalin kök-töq sariq sarlavha tizimi.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Education', uz: 'Ta’lim' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Reels Cover Design', uz: 'Reels muqovalari dizayni' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: 'Reels covers, social media posts', uz: 'Reels muqovalari, ijtimoiy tarmoq postlari' } },
    ],
    highlights: [
      { en: 'Blue-and-orange contrast palette', uz: 'Kök va töq sariq kontrast palitra' },
      { en: 'Pencil motif repeated on every cover', uz: 'Har bir muqovada takrorlanadigan qalam motivi' },
      { en: 'Heavy, confident title system', uz: 'Qalin va ışonçli sarlavha tizimi' },
      { en: 'Festive posts for holidays and admissions', uz: 'Bayramlar va qabul uçun bayramona postlar' },
      { en: 'Young, energetic and memorable look', uz: 'Yoş, baquvvat va esda qoladigan köriniş' },
    ],
    sections: [
      {
        id: 'reels',
        label: { en: 'Reels Covers', uz: 'Reels muqovalari' },
        desc: { en: 'Instagram Reels cover designs.', uz: 'Instagram Reels muqova dizaynlari.' },
        ratio: '9/16',
        images: ['01','02','03','04','05','06','07','08','09','10'].map(n => PR('reels-' + n + '.jpg')),
        empty: { en: 'Reels covers will be added here.', uz: 'Reels muqovalari bu yerga qöşiladi.' },
      },
      {
        id: 'posts',
        label: { en: 'Social Media Posts', uz: 'Ijtimoiy tarmoq postlari' },
        desc: { en: 'Instagram post designs for holidays and admissions.', uz: 'Bayramlar va qabul uçun Instagram post dizaynlari.' },
        ratio: '4/5',
        images: ['post-01.jpg','post-02.jpg','post-03.jpg','post-04.jpg'].map(PR),   // ← add posts here; carousel = { slides: [PR('a.jpg'), PR('b.jpg')] }
        empty: { en: 'Post designs will be added here.', uz: 'Post dizaynlari bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'qoqoncha-marketing',
    category: 'social',
    accent: '#2f80ff', accentRgb: '47,128,255', accentDark: '10,40,110',   // brand blue (case study colours)
    cover: Q('card.jpg'), ratio: '887/1152', color: '#050d1e',              // card in the Selected Works grid
    logo: Q('logo.png'),               // cropped from the project cover — replace with the original logo file when you have it
    title: 'QO‘QONCHA MARKETING',
    subtitle: { en: 'Marketing Agency Project', uz: 'Marketing agentligi loyihasi' },
    intro: { en: 'A design portfolio for the Qo‘qoncha Marketing agency project.', uz: 'Qo‘qoncha Marketing agentligi loyihasi uçun dizaynlar portfoliosi.' },
    description: {
      en: 'Instagram Reels covers for the Qo‘qoncha Marketing agency: market life stories, business interviews, expert talks, behind-the-scenes and client production work. A bold blue-and-white title system on a vertical-stripe background, with the agency logo at the top of every cover. Plus a 6-slide carousel post, “Marketing is not just advertising”, on the five core jobs of marketing: halftone collages, big grotesk titles and script accents.',
      uz: 'Qo‘qoncha Marketing agentligi uçun Instagram Reels muqovalari: bozor hayoti hikoyalari, biznes intervyulari, ekspert suhbatlari, iş jarayoni va mijozlar uçun production. Vertikal çiziqli fonda qalin kök-oq sarlavha tizimi, har bir muqovaning yuqorisida agentlik logotipi. Shuningdek, “Marketing faqat reklama emas” — marketingning beş asosiy vazifasi haqida 6 slaydli karusel post: halftone kollajlar, yirik grotesk sarlavhalar va yozma harfli aksentlar.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Marketing & Advertising', uz: 'Marketing va reklama' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Marketing Agency Project', uz: 'Marketing agentligi loyihasi' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: 'Reels covers, carousel post', uz: 'Reels muqovalari, karusel post' } },
    ],
    highlights: [
      { en: 'Bold blue-and-white titles on a dark background', uz: 'Qora fonda qalin kök-oq sarlavhalar' },
      { en: 'Script accent words mixed with heavy grotesk', uz: 'Qalin grotesk bilan yozma harfli aksent sözlar aralaşmasi' },
      { en: 'Halftone and surreal collage imagery', uz: 'Halftone va syurrealistik kollaj tasvirlar' },
      { en: 'Agency logo at the top of every cover', uz: 'Har bir muqova tepasida agentlik logotipi' },
      { en: 'Numbered carousel that tells a story slide by slide', uz: 'Slayd-baslayd hikoya qiladigan raqamlangan karusel' },
    ],
    sections: [
      {
        id: 'reels',
        label: { en: 'Reels Covers', uz: 'Reels muqovalari' },
        desc: { en: 'Instagram Reels cover designs.', uz: 'Instagram Reels muqova dizaynlari.' },
        ratio: '9/16',
        images: ['01','02','03','04','05','06','07','08','09','10'].map(n => Q('reels-' + n + '.jpg')),   // ← order = order the files were sent
        empty: { en: 'Reels covers will be added here.', uz: 'Reels muqovalari bu yerga qöşiladi.' },
      },
      {
        id: 'posts',
        label: { en: 'Social Media Posts', uz: 'Ijtimoiy tarmoq postlari' },
        desc: { en: 'Instagram carousel post: “Marketing is not just advertising”.', uz: 'Instagram karusel post: “Marketing faqat reklama emas”.' },
        ratio: '4/5',
        images: [
          { slides: ['s1','s2','s3','s4','s5','s6'].map(n => Q('post-01-' + n + '.jpg')) },   // carousel: Marketing faqat reklama emas (cover + 5 jobs)
        ],   // ← add posts here; single post = Q('post-02.jpg'), carousel = { slides: [Q('a.jpg'), Q('b.jpg')] }
        empty: { en: 'Post designs will be added here.', uz: 'Post dizaynlari bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'romax',
    category: 'social',
    accent: '#f7931e', accentRgb: '247,147,30', accentDark: '110,55,8',   // ROMAX orange
    cover: RX('card.jpg'), ratio: '887/1152', color: '#070c1a',            // card in the Selected Works grid
    logo: RX('logo.png'),              // wordmark cropped from the cover (replace with the original logo file when you have it)
    title: { en: 'ROMAX PROJECT', uz: 'ROMAX LOYIHASI' },
    subtitle: { en: 'Reels Covers Design', uz: 'Reels muqovalari dizayni' },
    intro: { en: 'Instagram Reels covers for ROMAX, a door and window company.', uz: 'ROMAX eşik-rom kompaniyasi uçun tayyorlangan Instagram Reels muqovalari.' },
    description: {
      en: 'Ten Instagram Reels covers for ROMAX, a company that makes and installs doors and windows: a showroom tour, product lines, on-site works, measuring, the air-circulation system and honest customer interviews. Every cover uses the same layout: a bold wide title over a light subtitle on a dark bottom gradient, so the topic is clear at a glance on any footage.',
      uz: 'Eşik-rom işlab çiqaradigan va ornatadigan ROMAX kompaniyasi uçun 10 ta Instagram Reels muqovasi: şourum sayri, mahsulot turlari, obyektlardagi işlar, ölçaş, havo aylanış sistemasi va mijozlar bilan samimiy suhbatlar. Barça muqovalar yagona maketda: pastki qora gradientda qalin keng sarlavha va yengil pastki sarlavha — har qanday kadrda mavzu bir qarasdayoq tuşunarli.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Construction, doors & windows', uz: 'Qurilish, eşik-rom' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Reels Covers Design', uz: 'Reels muqovalari dizayni' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: '10 Instagram Reels covers', uz: '10 ta Instagram Reels muqovasi' } },
    ],
    highlights: [
      { en: 'Bold wide title over a light subtitle on every cover', uz: 'Har bir muqovada qalin keng sarlavha va yengil pastki sarlavha' },
      { en: 'Dark bottom gradient keeps the text readable on any footage', uz: 'Pastdagi qora gradient har qanday kadrda matnni oson öqiladigan qiladi' },
      { en: 'Real people and real places: showroom, building sites, customers', uz: 'Haqiqiy odamlar va joylar: şourum, qurilish obyektlari, mijozlar' },
      { en: 'Short, clear topics that say what the video is about at a glance', uz: 'Video nima haqida ekanini darrov ayttiradigan qisqa va aniq mavzular' },
      { en: 'One consistent layout across all 10 covers', uz: 'Barça 10 ta muqovada yagona va izçil maket' },
    ],
    sections: [
      {
        id: 'reels',
        label: { en: 'Reels Covers', uz: 'Reels muqovalari' },
        desc: { en: 'Instagram Reels cover designs.', uz: 'Instagram Reels muqova dizaynlari.' },
        ratio: '9/16',
        images: ['01','02','03','04','05','06','07','08','09','10'].map(n => RX('reels-' + n + '.jpg')),   // ← order = order the files were sent
        empty: { en: 'Reels covers will be added here.', uz: 'Reels muqovalari bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'youtube-thumbnails',
    category: 'youtube',
    accent: '#ff3030', accentRgb: '255,48,48', accentDark: '120,10,14',   // YouTube-style red
    cover: Y('card.jpg'), ratio: '887/1152', color: '#0a0607',            // card in the Selected Works grid (collage made from the 4 thumbnails)
    logo: Y('logo.png'),               // generic red play-button mark
    title: { en: 'MCMILAN STREAMER PROJECT', uz: 'MCMILAN STREAMER LOYIHASI' },
    subtitle: { en: 'YouTube Thumbnail Design', uz: 'YouTube muqovalari dizayni' },
    intro: { en: 'Click-worthy YouTube thumbnails for a gaming and entertainment channel.', uz: 'Gaming va köngilochar kanal uçun bosişga undaydigan YouTube muqovalari.' },
    description: {
      en: 'A set of YouTube thumbnails for a gaming, entertainment and reaction channel: a CS2 FACEIT level-up stream, a horror challenge, a live dating show and a reaction stream. Each thumbnail has its own colour mood, a big expressive face and short, punchy text.',
      uz: 'Gaming, köngilochar va reaksiya kontentidagi kanal uçun YouTube muqovalari: CS2 FACEIT daraja stream, qörqinçli horror, jonli “Ilk uçraşuv” şousi va reaksiya stream. Har bir muqova öz rang kayfiyatiga, yirik ifodali yuzga va qisqa, kuçli matnga ega.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Entertainment & Gaming', uz: 'Köngilochar va gaming' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'YouTube Thumbnail Design', uz: 'YouTube muqovalari dizayni' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: 'YouTube thumbnails', uz: 'YouTube muqovalari' } },
    ],
    highlights: [
      { en: 'High-contrast compositions that stop the scroll', uz: 'Köz tortadigan yuqori kontrastli kompozitsiyalar' },
      { en: 'Expressive faces and clear emotions', uz: 'Ifodali yuzlar va aniq his-tuyğular' },
      { en: 'Bold titles that stay readable at small size', uz: 'Kiçik hajmda ham oson öqiladigan qalin sarlavhalar' },
      { en: 'A distinct colour mood for every topic: gaming red, horror black, show pink, reaction red-and-white', uz: 'Har bir mavzuga alohida rang kayfiyati: gaming qizili, horror qorasi, şou pushtisi, reaksiya qizil-oqi' },
      { en: 'Stickers, arrows and LIVE badges that spark curiosity', uz: 'Qiziqish uyğotadigan stikerlar, strelkalar va LIVE belgilari' },
    ],
    sections: [
      {
        id: 'thumbnails',
        label: { en: 'Thumbnails', uz: 'Muqovalar' },
        desc: { en: 'YouTube thumbnail designs.', uz: 'YouTube muqova dizaynlari.' },
        ratio: '16/9',
        cols: 2,
        images: ['01','02','03','04'].map(n => Y('thumb-' + n + '.jpg')),   // ← order = order the files were sent
        empty: { en: 'Thumbnails will be added here.', uz: 'Muqovalar bu yerga qöşiladi.' },
      },
    ],
  },
  {
    id: 'zbki',
    category: 'social',
    accent: '#6fdc9a', accentRgb: '111,220,154', accentDark: '12,92,52', bg: '#072a1b',   // ZBKI: deep green + white, a little light green (case study colours)
    cover: Z('card.jpg'), ratio: '864/1152', color: '#072a1b',            // card in the Selected Works grid
    logo: Z('logo.png'),               // white ZBKI wordmark cropped from the cover (replace with the original logo file when you have it)
    title: { en: 'ZBKI PROJECT', uz: 'ZBKI LOYIHASI' },
    subtitle: { en: 'Reels Covers & Stories Design', uz: 'Reels muqovalari va storis dizayni' },
    intro: { en: 'Design portfolio for the ZBKI project: Reels covers and announcement stories.', uz: 'ZBKI loyihasi uçun tayyorlangan Reels muqovalari va e’lon storislari dizaynlari portfoliosi.' },
    description: {
      en: 'Fifteen vertical designs for the ZBKI project: Reels covers on business, money and history, plus announcement stories for an offline meeting with entrepreneurs, a business tour to Qatar, the ZBKI Premium programme and course discounts. Two looks work together: a fresh green series with big bold titles, and a dark navy-and-gold premium series with gradient headlines. A cut-out speaker portrait and a script signature sit on every design.',
      uz: 'ZBKI loyihasi uçun 15 ta vertikal dizayn: biznes, pul va tarix mavzularidagi Reels muqovalari hamda tadbirkorlar bilan oflayn uçraşuv, Qatarga biznes tur, ZBKI Premium dasturi va kurs çegirmalari haqidagi e’lon storislari. Ikki uslub birga işlaydi: yirik qalin sarlavhali yangi yaşil turkum va gradientli sarlavhalar bilan to‘q kök-oltin premium turkum. Har bir dizaynda kesib olingan spiker portreti va yozma imzo bor.',
    },
    role: { en: 'Graphic Designer', uz: 'Grafik dizayner' },
    meta: [
      { label: { en: 'Industry', uz: 'Soha' }, value: { en: 'Business & entrepreneurship', uz: 'Biznes va tadbirkorlik' } },
      { label: { en: 'Project type', uz: 'Loyiha turi' }, value: { en: 'Reels Covers & Stories Design', uz: 'Reels muqovalari va storis dizayni' } },
      { label: { en: 'Deliverables', uz: 'Yetkazib berilgan işlar' }, value: { en: '15 vertical designs', uz: '15 ta vertikal dizayn' } },
    ],
    highlights: [
      { en: 'Green series: fresh colour with big, bold titles', uz: 'Yaşil turkum: yangi rang va yirik qalin sarlavhalar' },
      { en: 'Premium series: dark navy, gold gradients and arch shapes', uz: 'Premium turkum: to‘q kök, oltin gradient va arka şakllar' },
      { en: 'Cut-out speaker portrait on every design', uz: 'Har bir dizaynda kesib olingan spiker portreti' },
      { en: 'Script signature as a repeated brand mark', uz: 'Takrorlanuvçi brend belgisi sifatida yozma imzo' },
      { en: 'Clear call-to-action buttons for sign-ups and offers', uz: 'Röyxatdan ötiş va takliflar uçun aniq tugmalar' },
    ],
    sections: [
      {
        id: 'designs',
        label: { en: 'Covers & Stories', uz: 'Muqovalar va storis' },
        desc: { en: 'Instagram Reels covers and announcement stories.', uz: 'Instagram Reels muqovalari va e’lon storislari.' },
        ratio: '9/16',
        images: Array.from({ length: 15 }, (_, i) => Z('reels-' + String(i + 1).padStart(2, '0') + '.jpg')),   // ← order = order the files were sent
        empty: { en: 'Designs will be added here.', uz: 'Dizaynlar bu yerga qöşiladi.' },
      },
    ],
  },
];

/* Shown ONLY while PROJECTS is empty. Safe to ignore/delete. */
const ph = (id, category, k, n) => ({
  id, category, k, placeholder: true, year: '—',
  title: {
    en: `Placeholder — ${CATEGORIES[category].en} ${n}`,
    uz: `Namuna — ${CATEGORIES[category].uz} ${n}`,
  },
  description: {
    en: 'Placeholder slot. Your real project title, description and images will appear here.',
    uz: 'Namuna joy. Bu yerda sizning haqiqiy loyihangiz nomi, tavsifi va tasvirlari köriniş beradi.',
  },
  role: { en: '—', uz: '—' },
});
export const PLACEHOLDERS = [
  ph('ph-yt-1', 'youtube', 0, '01'), ph('ph-yt-2', 'youtube', 3, '02'), ph('ph-yt-3', 'youtube', 5, '03'),
  ph('ph-so-1', 'social', 4, '01'),  ph('ph-so-2', 'social', 1, '02'),
  ph('ph-br-1', 'branding', 2, '01'), ph('ph-br-2', 'branding', 0, '02'),
];
