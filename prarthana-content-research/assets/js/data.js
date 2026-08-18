/* ------------------------------------------------------------------
   Prarthana Content Research — catalogue
   Every URL below is transcribed verbatim from RESEARCH-SOURCE.md.
   Nothing here is invented. Items marked conf:"M" have a verified
   channel but an UNVERIFIED playlist id — the app surfaces them as
   "search on channel" rather than as a blind embed.
   ------------------------------------------------------------------ */

const LIBRARY = {

  /* ============================ 1. GITA ============================ */
  gita: {
    id: 'gita',
    num: '01',
    glyph: 'chakra',
    title: 'Bhagavad Gita',
    sanskrit: 'भगवद्गीता',
    tagline: '18 chapters · 700 verses · the field and the knower of the field',
    blurb: 'The highest-priority nucleus of the library. Verse-by-verse expositions in Hindi and English, ' +
           'ranging from traditional Advaita commentary through to secular "manual of life" framings.',
    accent: '#f0a02c',
    items: [
      /* --- series --- */
      { id:'gita-mukund-hi', kind:'channel', title:'Bhagavad Gita verse-by-verse (Hindi)',
        speaker:'Swami Mukundananda (official)', lang:['Hindi'], audience:'both', conf:'M',
        scope:'Full 18-chapter series, 100s of videos',
        covers:'Shloka + Hindi meaning + practical mind-management commentary',
        fit:'IIT-Delhi / IIM-Kolkata-trained monk; clear, application-focused; strong on anxiety, purpose and decision-making',
        url:'https://www.youtube.com/channel/UCclfz6zVWWOpsQsg3OheI3g', search:'गीता' },

      { id:'gita-sadhak-sanjivani', kind:'channel', title:'Shrimad Bhagavad Gita — Sadhak Sanjivani',
        speaker:'Swami Ramsukhdas (Gita Press tradition)', lang:['Hindi'], audience:'devotional', conf:'M',
        scope:'Full commentary narration',
        covers:'Ramsukhdasji’s revered Sadhak Sanjivani commentary, verse by verse',
        fit:'Deep traditional Hindi commentary; devotional audience',
        url:'https://www.youtube.com/channel/UCYAPc8ZxbPmtDBiFrC2ckEQ', search:'साधक संजीवनी' },

      { id:'gita-gitapress', kind:'channel', title:'Gita chanting + katha',
        speaker:'Gita Press Gorakhpur (official)', lang:['Hindi'], audience:'devotional', conf:'H',
        scope:'Many', covers:'Recitation, discourse, text-faithful content',
        fit:'World’s largest Hindu-text publisher (founded 1923); highly stable source',
        url:'https://www.youtube.com/channel/UC12fbE3rHjtxiiKBuxLSEUQ', search:'गीता' },

      { id:'gita-acharya-prashant', kind:'external', title:'Bhagavad Gita discourses (Hindi)',
        speaker:'Acharya Prashant (@shriprashant)', lang:['Hindi'], audience:'secular', conf:'M',
        scope:'Large, ongoing; ~19,900+ videos on channel',
        covers:'Philosophically rigorous, non-devotional Advaita reading; life application',
        fit:'~60.6M subscribers / ~6.45B views (vidIQ, July 2026), ranked ~#61 worldwide; founder is IIT-Delhi / IIM-Ahmedabad alumnus; strong for a skeptical or psychological audience',
        url:'https://acharyaprashant.org', search:'Acharya Prashant Gita' },

      { id:'gita-holybg', kind:'channel', title:'Bhagavad Gita verse-by-verse (English)',
        speaker:'HOLY BHAGAVAD GITA / Swami Mukundananda', lang:['English'], audience:'both', conf:'H',
        scope:'Full, 100s of videos', covers:'Shloka chant + translation + logical commentary',
        fit:'Clear modern English; secular-friendly application',
        url:'https://www.youtube.com/c/HOLYBHAGAVADGITA', search:'Bhagavad Gita chapter' },

      { id:'gita-geeta-capsules', kind:'playlist', title:'Geeta Capsules — all 18 chapters, all verses',
        speaker:'Swami Chinmayananda / Chinmaya Mission', lang:['English'], audience:'both', conf:'H',
        scope:'18 chapters', covers:'Full-shloka exposition with English subtitles',
        fit:'Classic Vedanta pedagogy; conceptually clear',
        playlistId:'PLm6DKuwwu5zqslPPdj-sepdn-nTcFLImC',
        url:'https://www.youtube.com/playlist?list=PLm6DKuwwu5zqslPPdj-sepdn-nTcFLImC' },

      { id:'gita-paramarthananda', kind:'playlist', title:'Bhagavad Gita (English)',
        speaker:'Swami Paramarthananda (Arsha Vidya)', lang:['English'], audience:'both', conf:'H',
        scope:'Long, multi-year', covers:'Rigorous traditional Advaita, Shankara-based',
        fit:'Best for serious / systematic learners',
        playlistId:'PLy9MJgxBXsc9SU1qhP_hbeLJKJhypnX2N',
        url:'https://www.youtube.com/playlist?list=PLy9MJgxBXsc9SU1qhP_hbeLJKJhypnX2N' },

      { id:'gita-jayarow', kind:'channel', title:'Bhagavad Gita webinars — chapter-wise',
        speaker:'Jaya Row / Vedanta Vision', lang:['English'], audience:'secular', conf:'H',
        scope:'18 chapters', covers:'Practical, leadership / "manual of life" framing',
        fit:'Corporate / secular audience; WEF and World Bank speaker',
        url:'https://www.youtube.com/channel/UCqBI2z0bWQDeew9rylDS0LQ', search:'Bhagavad Gita chapter' },

      { id:'gita-vedantany', kind:'channel', title:'Gita & Vedanta talks',
        speaker:'Swami Sarvapriyananda / Vedanta Society of New York', lang:['English'], audience:'secular', conf:'H',
        scope:'100s of talks', covers:'Conceptual, philosophically clear Advaita; consciousness',
        fit:'Flagship for the skeptical / intellectual audience',
        url:'https://www.youtube.com/@VedantaNY', search:'Bhagavad Gita' },

      { id:'gita-bbt', kind:'channel', title:'Bhagavad Gita As It Is (English)',
        speaker:'Bhaktivedanta Book Trust (ISKCON / Prabhupada)', lang:['English'], audience:'devotional', conf:'H',
        scope:'Many', covers:'Prabhupada-based bhakti commentary',
        fit:'Devotional Vaishnava tradition; BBT is the copyright owner and publisher',
        url:'https://www.youtube.com/@BhaktivedantaBookTrust', search:'Bhagavad Gita As It Is' },

      { id:'gita-gaurgopal', kind:'channel', title:'Gita life-application talks',
        speaker:'Gaur Gopal Das', lang:['English','Hindi'], audience:'devotional', conf:'H',
        scope:'Many (~5M subscribers)', covers:'Gita principles applied to relationships, work and mind',
        fit:'Popular entry point for a younger audience',
        url:'https://www.youtube.com/@GaurGopalDas', search:'Bhagavad Gita' },

      /* --- individual videos --- */
      { id:'v-68yJXLUKoJk', kind:'video', videoId:'68yJXLUKoJk',
        title:'Bhagavad Gita Satsang Part 1 — Chapter 2', speaker:'Swami Mukundananda',
        lang:['Hindi','English'], audience:'both', conf:'H', scope:'~1 hr',
        covers:'Chapter 2 overview, the core teaching', fit:'Accessible entry point',
        url:'https://www.youtube.com/watch?v=68yJXLUKoJk' },

      { id:'v-x5EjaWJWphg', kind:'video', videoId:'x5EjaWJWphg',
        title:'Do This Everyday Before You Start Any Work', speaker:'Swami Mukundananda',
        lang:['Hindi','English'], audience:'both', conf:'H', scope:'Short',
        covers:'Practical daily application of the Gita', fit:'Motivational micro-content',
        url:'https://www.youtube.com/watch?v=x5EjaWJWphg' },

      { id:'v-HZJ2Uv096Tw', kind:'video', videoId:'HZJ2Uv096Tw',
        title:'Bhagavad Gita Chapter 9 (1 of 16)', speaker:'Swami Chinmayananda',
        lang:['English'], audience:'both', conf:'H', scope:'~30 min',
        covers:'Chapter 9, the "Royal Secret"', fit:'Sample of the Jnana Yajna style',
        url:'https://www.youtube.com/watch?v=HZJ2Uv096Tw' },

      { id:'v-gllk4tK0dFE', kind:'video', videoId:'gllk4tK0dFE',
        title:'Bhagavad Gita Weekly Webinar: Chapter 8', speaker:'Jaya Row',
        lang:['English'], audience:'secular', conf:'H', scope:'~1 hr',
        covers:'Chapter 8 exposition', fit:'Standalone chapter talk',
        url:'https://www.youtube.com/watch?v=gllk4tK0dFE' },

      { id:'v-Zr3hEYRa1vE', kind:'video', videoId:'Zr3hEYRa1vE',
        title:'Bhagavad Gita Chapter 7 (1/17) — Theory vs Realization', speaker:'Swami Mukundananda',
        lang:['English'], audience:'both', conf:'H', scope:'~30 min',
        covers:'Chapter 7 opening', fit:'Practical realization angle',
        url:'https://www.youtube.com/watch?v=Zr3hEYRa1vE' },

      { id:'v-HHNp8gUHYP8', kind:'video', videoId:'HHNp8gUHYP8',
        title:'FEELING LOST in Life? Most Important Teaching of the Gita', speaker:'Swami Mukundananda',
        lang:['English'], audience:'both', conf:'H', scope:'~15 min',
        covers:'Purpose and anxiety application', fit:'Life-application entry point',
        url:'https://www.youtube.com/watch?v=HHNp8gUHYP8' }
    ],
    alsoCover:'Sadhguru on the Gita (Isha channel); Swami Tattwamayananda (SF Vedanta); Arsha Vidya Gurukulam; ' +
              'Swami Dayananda Saraswati (Arsha Vidya archives). For chanting: Swami Brahmananda’s ' +
              '"Bhagavad Gita Chanting — Complete 18 Chapters with subtitles" on ChinmayaChannel.'
  },

  /* ============================ 2. VEDAS ============================ */
  vedas: {
    id:'vedas', num:'02', glyph:'quadrant', title:'The Four Vedas', sanskrit:'चतुर्वेद',
    tagline:'Ṛg · Yajur · Sāma · Atharva — recited, not merely read',
    blurb:'The Vedas survive as an oral tradition before they survive as a text. The centre of gravity here is ' +
          'the Government of India’s Vedic Heritage Portal (IGNCA), which archives recitation by śākhā.',
    accent:'#e0653f',
    items:[
      { id:'vedas-ignca', kind:'external', title:'Authentic Veda recitation — all four Vedas, multiple śākhās',
        speaker:'Vedic Heritage Portal, IGNCA (Government of India)', lang:['Sanskrit'], audience:'both', conf:'H',
        scope:'550+ hours of audio-visual content covering 18,000+ Vedic mantras (per IGNCA; portal launched 27 March 2023, project director Sudhir Lal)',
        covers:'Rigveda / Yajurveda / Samaveda / Atharvaveda recitation by traditional reciters; Prakriti and Vikriti pāṭhas',
        fit:'The most authoritative recitation archive; a UNESCO-recognised oral tradition',
        url:'https://vedicheritage.gov.in/',
        licence:'Copyrighted (Govt of India) — embed / link only, no re-hosting' },

      { id:'vedas-samhitas', kind:'external', title:'Saṃhitās browsable by recension',
        speaker:'Vedic Heritage Portal, IGNCA', lang:['Sanskrit'], audience:'both', conf:'H',
        scope:'Organised by recension', 
        covers:'Shakala Rigveda; Shukla and Krishna Yajurveda; Kauthuma, Jaiminiya and Ranayaniya Samaveda; Shaunaka and Paippalada Atharvaveda',
        fit:'Deep-link target when a user wants one specific Samhita',
        url:'https://vedicheritage.gov.in/samhitas/' },

      { id:'vedas-aryasamaj', kind:'search', title:'Vedas with Hindi bhāṣya (Arya Samaj tradition)',
        speaker:'Various Arya Samaj channels (Satwalekar / Tulsi Ram Sharma style)', lang:['Hindi'], audience:'devotional', conf:'M',
        scope:'Varies', covers:'Sanskrit + Hindi meaning',
        fit:'Hindi-reading devotees and scholars',
        search:'आर्य समाज वेद भाष्य हिंदी' },

      { id:'vedas-sfvedanta', kind:'channel', title:'The Vedas — introductory lectures',
        speaker:'Swami Tattwamayananda (SF Vedanta)', lang:['English'], audience:'secular', conf:'M',
        scope:'Several', covers:'Structure, meaning, the "search for immortality"',
        fit:'Scholarly and accessible at the same time',
        url:'https://www.youtube.com/user/SFVedanta', search:'Vedas' },

      { id:'vedas-vedantany', kind:'channel', title:'What are the Vedas — talks',
        speaker:'Vedanta Society of New York', lang:['English'], audience:'secular', conf:'M',
        scope:'Several', covers:'Overview within a Vedanta framework',
        fit:'Skeptic-friendly conceptual introduction',
        url:'https://www.youtube.com/@VedantaNY', search:'Vedas' }
    ]
  },

  /* ============================ 3. UPANISHADS ============================ */
  upanishads: {
    id:'upanishads', num:'03', glyph:'concentric', title:'Upanishads', sanskrit:'उपनिषद्',
    tagline:'The Mukhya ten, and roughly twenty more',
    blurb:'Where the library meets philosophy of mind. Sarvapriyananda’s series are the strongest bridge to ' +
          'consciousness studies; Paramarthananda and Arsha Vidya carry the systematic Śaṅkara-based reading.',
    accent:'#5b9dd9',
    items:[
      { id:'upa-sarvapriyananda', kind:'channel', title:'Mandukya, Katha, Kena, Isha, Mundaka (separate series)',
        speaker:'Swami Sarvapriyananda / Vedanta Society of New York', lang:['English'], audience:'secular', conf:'H',
        scope:'Many multi-part series',
        covers:'Verse-by-verse Advaita exposition; links to consciousness studies and philosophy of mind',
        fit:'Best-in-class for the consciousness / cognitive-science bridge; skeptic-friendly',
        url:'https://www.youtube.com/@VedantaNY', search:'Mandukya Upanishad' },

      { id:'upa-drigdrishya', kind:'channel', title:'Drig Drishya Viveka',
        speaker:'Swami Sarvapriyananda', lang:['English'], audience:'secular', conf:'H',
        scope:'Multi-part', covers:'Seer / seen analysis — perception and the self',
        fit:'Direct tie to philosophy of mind',
        url:'https://www.youtube.com/@VedantaNY', search:'Drig Drishya Viveka' },

      { id:'upa-paramarthananda', kind:'external', title:'All principal Upanishads',
        speaker:'Swami Paramarthananda (Arsha Vidya)', lang:['English'], audience:'both', conf:'H',
        scope:'Isha in 20 classes; all Mukhya Upanishads',
        covers:'Rigorous, systematic, Śaṅkara-based', fit:'Serious learners',
        url:'https://arshavidyacenter.org/swami-talks/swami-paramathananda/' },

      { id:'upa-arshavidya', kind:'external', title:'Upanishad video series',
        speaker:'Arsha Vidya Gurukulam', lang:['English'], audience:'both', conf:'H',
        scope:'Kaivalya, Chandogya and others', covers:'Traditional gurukulam teaching',
        fit:'Systematic study. Verified example: Kaivalya Upanishad by Swami Pratyagbodhananda',
        url:'https://arshavidya.org/category/video/upanishad-videos/' },

      { id:'upa-tattwamayananda', kind:'channel', title:'Upanishad lectures',
        speaker:'Swami Tattwamayananda (SF Vedanta)', lang:['English'], audience:'secular', conf:'H',
        scope:'Isha, Brihadaranyaka (Maitreyi) and others',
        covers:'Verse exposition with Western-philosophy references', fit:'Academic and interfaith fit',
        url:'https://www.youtube.com/user/SFVedanta', search:'Upanishad' },

      { id:'upa-acharyaprashant', kind:'external', title:'Upanishad discourses (Hindi)',
        speaker:'Acharya Prashant', lang:['Hindi'], audience:'secular', conf:'M',
        scope:'Large series', covers:'Philosophical, non-devotional',
        fit:'Large audience; skeptic-friendly',
        url:'https://acharyaprashant.org', search:'Acharya Prashant Upanishad' },

      { id:'upa-chinmaya-hi', kind:'channel', title:'Upanishads (Hindi)',
        speaker:'Chinmaya Mission Hindi / Swami Tejomayananda', lang:['Hindi'], audience:'devotional', conf:'M',
        scope:'Various', covers:'Traditional exposition', fit:'Devotional and conceptual',
        url:'https://www.youtube.com/chinmayachannel', search:'उपनिषद' },

      { id:'v-mJ3sJ984bsQ', kind:'video', videoId:'mJ3sJ984bsQ',
        title:'Philosophy of the Upanishads (retreat talk)', speaker:'Swami Tattwamayananda',
        lang:['English'], audience:'secular', conf:'H', scope:'~1.5 hr',
        covers:'Overview of Upanishadic thought', fit:'Standalone introduction',
        url:'https://www.youtube.com/watch?v=mJ3sJ984bsQ' },

      { id:'v-jY7yY6oZxn0', kind:'video', videoId:'jY7yY6oZxn0',
        title:'Open Secret (Advaita talk)', speaker:'Swami Sarvapriyananda',
        lang:['English'], audience:'secular', conf:'H', scope:'~1.5 hr',
        covers:'The nature of the Self and of consciousness', fit:'Popular gateway talk',
        url:'https://www.youtube.com/watch?v=jY7yY6oZxn0' }
    ],
    note:'<strong>On "the 30":</strong> the Mukhya ten — Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, ' +
         'Aitareya, Chandogya, Brihadaranyaka — are covered by Sarvapriyananda, Paramarthananda and Arsha Vidya. ' +
         'The minor Upanishads (Shvetashvatara, Kaushitaki, Maitri, Jabala, Kaivalya, Amritabindu, Tejobindu, Nadabindu, ' +
         'Yogatattva, Paingala, Subala, Vajrasuchika, Atma, Sarvasara, Narayana, Hamsa, Garbha, Mahanarayana, Akshi, ' +
         'Adhyatma) are best sourced from the Arsha Vidya and Swami Paramarthananda archives — search each by name on ' +
         'those verified channels.'
  },

  /* ============================ 4. EPICS ============================ */
  epics: {
    id:'epics', num:'04', glyph:'bow', title:'Ramayana & Mahabharata', sanskrit:'रामायण · महाभारत',
    tagline:'Katha on one side, close reading on the other',
    blurb:'Two very different modes are deliberately kept side by side: the traditional katha performance ' +
          'lineage, and analytical, non-preachy scholarship on dharma and moral dilemma.',
    accent:'#c85a8a',
    items:[
      { id:'epic-morari', kind:'channel', title:'Ram Katha (Ramcharitmanas)',
        speaker:'Morari Bapu / Chitrakutdham Talgajarda (official)', lang:['Hindi'], audience:'devotional', conf:'H',
        scope:'900+ kathas over 60 years', covers:'Tulsidas’ Ramcharitmanas narration',
        fit:'The most renowned Ram Katha exponent',
        url:'https://www.youtube.com/@MorariBapu', search:'Ram Katha' },

      { id:'epic-rambhadracharya', kind:'channel', title:'Ram Katha and discourses',
        speaker:'Jagadguru Rambhadracharya', lang:['Hindi'], audience:'devotional', conf:'M',
        scope:'Many', covers:'Ramcharitmanas and Ramayana scholarship',
        fit:'Blind polymath saint-scholar. Cross-check against jagadgururambhadracharya.org',
        url:'https://www.youtube.com/channel/UC_NrFqoEJROpYRY9Rm2RKfQ', search:'राम कथा' },

      { id:'epic-devkinandan', kind:'channel', title:'Bhagwat and Ram Katha',
        speaker:'Devkinandan Thakur Ji Maharaj', lang:['Hindi'], audience:'devotional', conf:'H',
        scope:'Many', covers:'Katha storytelling', fit:'Popular devotional',
        url:'https://www.youtube.com/@DevkinandanThakurJiMaharaj', search:'कथा' },

      { id:'epic-jayakishori', kind:'channel', title:'Devotional katha and talks',
        speaker:'Jaya Kishori', lang:['Hindi'], audience:'devotional', conf:'H',
        scope:'Many (~3.5M subscribers)', covers:'Katha plus motivational talks',
        fit:'Youth and devotional audience',
        url:'https://www.youtube.com/channel/UCfwa_zKl8-zC9rQDWIEixgg', search:'कथा' },

      { id:'epic-ramcharitmanas-chinmaya', kind:'channel', title:'Ramcharitmanas chanting (Uttar Kand and others)',
        speaker:'Swami Tejomayananda / Chinmaya Mission', lang:['Hindi'], audience:'devotional', conf:'M',
        scope:'Multiple', covers:'Doha and chaupai recitation', fit:'Devotional and study use',
        url:'https://www.youtube.com/chinmayachannel', search:'Ramcharitmanas' },

      { id:'epic-ami-ganatra', kind:'playlist', title:'Mahabharata Unravelled',
        speaker:'Ami Ganatra', lang:['English'], audience:'secular', conf:'H',
        scope:'Playlist of talks', covers:'Lesser-known facets, dharma, close reading',
        fit:'Analytical and non-preachy; educated audience',
        playlistId:'PL6WVSL3D1Ek_YvoRY_PHIkcxIhZrxcbBJ',
        url:'https://www.youtube.com/playlist?list=PL6WVSL3D1Ek_YvoRY_PHIkcxIhZrxcbBJ' },

      { id:'epic-bibek-debroy', kind:'search', title:'Bibek Debroy on the Mahabharata',
        speaker:'Bibek Debroy (unabridged 10-volume translator)', lang:['English'], audience:'secular', conf:'M',
        scope:'Interviews and lectures', covers:'Translation, textual history, critical edition',
        fit:'Textual-scholarship angle', search:'Bibek Debroy Mahabharata' },

      { id:'v-lGlgywCl7a8', kind:'video', videoId:'lGlgywCl7a8',
        title:'Mahabharata Unravelled — IndicTalks', speaker:'Ami Ganatra',
        lang:['English'], audience:'secular', conf:'H', scope:'~1 hr',
        covers:'Overview of her scholarship', fit:'Standalone introduction',
        url:'https://www.youtube.com/watch?v=lGlgywCl7a8' },

      { id:'v-gFbzX8qr-ls', kind:'video', videoId:'gFbzX8qr-ls',
        title:'Lessons of War from Ramayana & Mahabharata', speaker:'Ami Ganatra',
        lang:['English'], audience:'secular', conf:'H', scope:'~1 hr',
        covers:'Comparative analysis', fit:'Strategy and ethics angle',
        url:'https://www.youtube.com/watch?v=gFbzX8qr-ls' },

      { id:'v-yPRufctxAO0', kind:'video', videoId:'yPRufctxAO0',
        title:'Mahabharata Explained: The Truth Behind India’s Greatest Epic', speaker:'Ami Ganatra',
        lang:['English'], audience:'secular', conf:'H', scope:'~1 hr',
        covers:'Krishna, dharma, moral dilemmas', fit:'Skeptic-friendly',
        url:'https://www.youtube.com/watch?v=yPRufctxAO0' }
    ]
  },

  /* ============================ 5. AYURVEDA ============================ */
  ayurveda: {
    id:'ayurveda', num:'05', glyph:'tridosha', title:'Ayurveda', sanskrit:'आयुर्वेद',
    tagline:'Charaka · Suśruta · Aṣṭāṅga Hṛdayam',
    blurb:'Deliberately weighted towards BAMS coursework rather than wellness content. Every item here is ' +
          'search-resolved rather than embedded, because the playlist ids were not independently verified.',
    accent:'#4fa87a',
    caution:'Prioritise channels run by qualified BAMS / MD (Ayurveda) practitioners and avoid pseudo-medical ' +
            '"cure-all" hype. Cross-check authenticity against the NCISM (National Commission for Indian System of ' +
            'Medicine) BAMS curriculum, which prescribes Charaka Samhita with the Chakrapani commentary, Sushruta ' +
            'Samhita and Ashtanga Hridayam as core texts.',
    items:[
      { id:'ayu-charaka-bams', kind:'search', title:'Charaka Samhita — BAMS lectures',
        speaker:'BAMS educators (Soul of Medico, Charak Ayurved Classes, Dr. V.K. Pathak, Dr. Manojkumar Chaudhari)',
        lang:['Hindi'], audience:'secular', conf:'M',
        scope:'Course-length', covers:'Samhita study, AIAPGET / AMO preparation',
        fit:'Students; clinically framed', search:'Charak Samhita BAMS lecture' },

      { id:'ayu-shloka', kind:'search', title:'Charaka Samhita shloka recitation',
        speaker:'Dr. Anil Kumar Patel and others', lang:['Hindi'], audience:'secular', conf:'M',
        scope:'Chapter-wise', covers:'Shloka recitation with meaning',
        fit:'Memorisation and exam aid', search:'Charak Samhita shloka recitation BAMS' },

      { id:'ayu-simplified', kind:'search', title:'Charaka Samhita simplified / Ayurveda basics',
        speaker:'Simplified Ayurveda and similar', lang:['English'], audience:'secular', conf:'M',
        scope:'Various', covers:'Dosha theory, dinacharya, ritucharya',
        fit:'General wellness audience', search:'Charaka Samhita simplified BAMS' },

      { id:'ayu-ncism', kind:'external', title:'NCISM — BAMS curriculum (authenticity reference)',
        speaker:'National Commission for Indian System of Medicine', lang:['English'], audience:'secular', conf:'H',
        scope:'Reference', covers:'The prescribed core Ayurvedic texts and syllabus',
        fit:'Use as the vetting baseline before adding any Ayurveda channel',
        url:'https://ncismindia.org' }
    ]
  },

  /* ============================ 6. YOGA ============================ */
  yoga: {
    id:'yoga', num:'06', glyph:'lotus', title:'Yoga, Wellness & Practice', sanskrit:'योग',
    tagline:'योगश्चित्तवृत्तिनिरोधः — Yoga is the stilling of the movements of mind',
    blurb:'Split between the philosophy of the Yoga Sutras and authentic guided practice from the Satyananda / ' +
          'Bihar tradition.',
    accent:'#8a7ad4',
    items:[
      { id:'yoga-isha', kind:'channel', title:'Patanjali Yoga Sutras — talks',
        speaker:'Sadhguru / Isha Foundation', lang:['English'], audience:'devotional', conf:'H',
        scope:'Many', covers:'Yoga philosophy, chitta vritti nirodha',
        fit:'Broad popular audience',
        url:'https://www.youtube.com/channel/UCSdHDyBNo6MeTYOGe8p7uJw', search:'Patanjali Yoga Sutras' },

      { id:'yoga-vedantany', kind:'channel', title:'Yoga Sutras / Vedanta and yoga',
        speaker:'Swami Sarvapriyananda', lang:['English'], audience:'secular', conf:'M',
        scope:'Several talks', covers:'A philosophical reading of the Sutras',
        fit:'Intellectual audience',
        url:'https://www.youtube.com/@VedantaNY', search:'Yoga Sutras' },

      { id:'yoga-bihar', kind:'channel', title:'Yoga Nidra, pranayama and satsang — Satyananda / Bihar tradition',
        speaker:'Bihar School of Yoga (official)', lang:['English','Hindi'], audience:'both', conf:'H',
        scope:'Many', covers:'Authentic Yoga Nidra, hatha, meditation; original Satyananda and Niranjanananda recordings',
        fit:'Serious practitioners',
        url:'https://www.youtube.com/channel/UCqe_Dy4AEPLcBkrSyvDclMQ', search:'Yoga Nidra' },

      { id:'yoga-bihar-hi', kind:'channel', title:'Pranayama and asana — daily practice (Hindi)',
        speaker:'Bihar School of Yoga and others', lang:['Hindi'], audience:'both', conf:'M',
        scope:'Many', covers:'Guided practice', fit:'Home practitioners',
        url:'https://www.youtube.com/channel/UCqe_Dy4AEPLcBkrSyvDclMQ', search:'प्राणायाम' },

      { id:'v-vWlL1J_O7Ug', kind:'video', videoId:'vWlL1J_O7Ug',
        title:'Patanjali — Father of Modern Yoga', speaker:'Sadhguru',
        lang:['English'], audience:'devotional', conf:'H', scope:'~10 min',
        covers:'Who Patanjali was', fit:'Introductory clip',
        url:'https://www.youtube.com/watch?v=vWlL1J_O7Ug' }
    ],
    note:'Yoga Publications Trust (Bihar Yoga’s publishing arm) states that it uses no social media; the Bihar ' +
         'School of Yoga channel above is the tradition’s official one. Also worth covering: Art of Living ' +
         '(Sri Sri Ravi Shankar) and Isha Hatha Yoga via their official channels — search and vet first.'
  },

  /* ============================ 7. SCIENCE ============================ */
  science: {
    id:'science', num:'07', glyph:'orbit', title:'Astronomy, Mathematics & Science', sanskrit:'गणित · ज्योतिष',
    tagline:'Śulbasūtras → Āryabhaṭa → Brahmagupta → the Kerala School',
    blurb:'The documented record is strong enough that it needs no embellishment. This section is restricted to ' +
          'NPTEL / IIT-grade sources and explicitly flags the sensationalist genre it excludes.',
    accent:'#3fb0b8',
    items:[
      { id:'sci-nptel-math', kind:'playlist', title:'Mathematics in India — From Vedic Period to Modern Times',
        speaker:'NPTEL / Profs. M. D. Srinivas, M. S. Sriram, K. Ramasubramanian (IIT Bombay)',
        lang:['English'], audience:'secular', conf:'H', rigour:'rigorous',
        scope:'~40 lectures',
        covers:'Śulbasūtras → Aryabhata → Brahmagupta → Kerala School infinite series → Ramanujan, including Indian versus Greek proof methods',
        fit:'Gold-standard rigorous scholarship',
        playlistId:'PLbMVogVj5nJThf31TNSQzuN7zqxe7HdRN',
        url:'https://www.youtube.com/playlist?list=PLbMVogVj5nJThf31TNSQzuN7zqxe7HdRN' },

      { id:'sci-iks-iitgn', kind:'external', title:'Indian Knowledge Systems talks',
        speaker:'IIT Gandhinagar IKS / Prof. Michel Danino', lang:['English'], audience:'secular', conf:'H',
        rigour:'rigorous', scope:'Many',
        covers:'Archaeology, IKS, history of science, Sarasvati and Harappan studies',
        fit:'Rigorous academic', url:'https://iks.iitgn.ac.in/', search:'IIT Gandhinagar IKS' }
    ],
    note:'<strong>Rigour flag.</strong> NPTEL, IIT Gandhinagar / Bombay, and Profs. K. Ramasubramanian (IIT Bombay, ' +
         'Cell for Indian Science &amp; Technology in Sanskrit; editor of <em>Gaṇita-Yuktibhāṣā</em>, ' +
         '<em>Tantrasaṅgraha</em>, <em>Karaṇapaddhati</em>), M. D. Srinivas and Michel Danino are <em>rigorous</em>. ' +
         'Topics to source here — Surya Siddhanta, Aryabhatiya, Brahmasphutasiddhanta, the Kerala School and Mādhava, ' +
         'Śulbasūtras, Pāṇini→BNF, Jyotisha, Bhaskaracharya’s Lilavati and Siddhanta Shiromani, wootz steel, the ' +
         'Delhi Iron Pillar. Generic "ancient India had jets and nukes" videos are <em>sensationalist</em> — exclude ' +
         'them, or label them clearly.'
  },

  /* ============================ 8. ARCHITECTURE ============================ */
  architecture: {
    id:'architecture', num:'08', glyph:'vastu', title:'Temple Architecture & Symbolism', sanskrit:'वास्तु · शिल्प',
    tagline:'Nāgara · Drāviḍa · Vesara',
    blurb:'The smallest and most heavily caveated section, because this is where YouTube sensationalism is worst. ' +
          'Treat every item as provisional until vetted against archaeology.',
    accent:'#c9973f',
    caution:'Much Kailasa and Ellora content on YouTube is "ancient aliens"-style speculation — titles like ' +
            '"The Indian Temple That Scientists Can’t Understand" or "built with alien technology". The ' +
            'documented facts: Kailasa (Ellora Cave 16) is a monolithic Shiva temple commissioned under the ' +
            'Rashtrakuta king Krishna I (756–773 CE), carved top-down. For rigorous archaeology use ASI-linked, ' +
            'museum, or academic (IIT Gandhinagar art-history) talks.',
    items:[
      { id:'arch-kailasa', kind:'playlist', title:'Kailasa Temple / Ellora explainers',
        speaker:'Various (mixed quality)', lang:['English'], audience:'secular', conf:'M', rigour:'vet-each',
        scope:'Playlist', covers:'Monolithic rock-cut engineering, top-down excavation',
        fit:'Popular interest — vet each video individually',
        playlistId:'PLMq6102Nm46jJIMiC9xsUGqlZXEIqO5Bw',
        url:'https://www.youtube.com/playlist?list=PLMq6102Nm46jJIMiC9xsUGqlZXEIqO5Bw' }
    ],
    note:'<strong>Structures still to cover</strong> — Brihadeeswarar (Thanjavur), Konark, Khajuraho, Hampi and the ' +
         'Vittala musical pillars, Rani ki Vav, Ajanta and Ellora, Meenakshi, Sanchi, Modhera Sun Temple, Angkor Wat, ' +
         'Prambanan — plus the Nāgara / Drāviḍa / Vesara styles and Vastu and Shilpa Shastra (Mayamatam, Manasara). ' +
         'Source these from academic art-history lectures; search each by name and vet against archaeology, not speculation.'
  },

  /* ============================ 9. VEDANTA ============================ */
  vedanta: {
    id:'vedanta', num:'09', glyph:'shatkona', title:'Vedanta, Darśanas & Other Scriptures', sanskrit:'वेदान्त · दर्शन',
    tagline:'Nyāya · Vaiśeṣika · Sāṃkhya · Yoga · Mīmāṃsā · Vedānta',
    blurb:'The prakaraṇa texts that traditionally precede the Upanishads, plus the six darśanas and the Purāṇic ' +
          'literature.',
    accent:'#7f9ae0',
    items:[
      { id:'ved-sarvapriyananda-prakarana', kind:'channel',
        title:'Vivekachudamani, Vedantasara, Tattva Bodha, Panchadasi, Drig Drishya Viveka',
        speaker:'Swami Sarvapriyananda / Vedanta Society of New York', lang:['English'], audience:'secular', conf:'H',
        scope:'Multiple series', covers:'The core Advaita prakaraṇa texts', fit:'Systematic Vedanta',
        url:'https://www.youtube.com/@VedantaNY', search:'Vivekachudamani' },

      { id:'ved-paramarthananda-darshanas', kind:'external',
        title:'Brahma Sutras, Panchadasi, the six darśanas, prakaraṇa texts',
        speaker:'Swami Paramarthananda (Arsha Vidya)', lang:['English'], audience:'both', conf:'H',
        scope:'Extensive', covers:'Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, Vedanta',
        fit:'Advanced learners',
        url:'https://arshavidyacenter.org/swami-talks/swami-paramathananda/' },

      { id:'ved-acharyaprashant-ashtavakra', kind:'external', title:'Ashtavakra Gita, Yoga Vasistha (Hindi)',
        speaker:'Acharya Prashant', lang:['Hindi'], audience:'secular', conf:'M',
        scope:'Many', covers:'Non-dual texts', fit:'Skeptical and psychological audience',
        url:'https://acharyaprashant.org', search:'Acharya Prashant Ashtavakra Gita' },

      { id:'ved-puranas', kind:'channel', title:'Puranas and Bhagavata katha',
        speaker:'Chinmaya Mission / Gita Press', lang:['Hindi','English'], audience:'devotional', conf:'M',
        scope:'Many', covers:'Bhagavata, Shiva and Vishnu Purana', fit:'Devotional',
        url:'https://www.youtube.com/chinmayachannel', search:'Purana' }
    ],
    note:'Also to cover via the channels above plus search: Brahma Sutras (Sarvapriyananda and Paramarthananda), ' +
         'Dharmashastra, Arthashastra, Natya Shastra and rasa theory (academic aesthetics talks), Kalidasa ' +
         '(Sanskrit-literature lectures), and Tantra basics — prefer Muktabodha-linked academic sources over ' +
         'sensational content.'
  },

  /* ============================ 10. SANSKRIT ============================ */
  sanskrit: {
    id:'sanskrit', num:'10', glyph:'akshara', title:'Sanskrit Learning', sanskrit:'संस्कृतम्',
    tagline:'Pravesha → Parichaya → reading the texts unmediated',
    blurb:'The one section with a genuine linear syllabus. Samskrita Bharati’s graded courses are the spine.',
    accent:'#d4864f',
    items:[
      { id:'sans-parichaya', kind:'playlist', title:'Sanskrit Course — Level 2 (Parichaya)',
        speaker:'Samskrita Bharati', lang:['Sanskrit','English'], audience:'secular', conf:'H',
        scope:'Playlist', covers:'Structured spoken and reading Sanskrit',
        fit:'Learners who want to read the texts directly',
        playlistId:'PLWV98cyTzbXyK6n--Y_h3N67I_LHl1F03',
        url:'https://www.youtube.com/playlist?list=PLWV98cyTzbXyK6n--Y_h3N67I_LHl1F03' },

      { id:'sans-nptel', kind:'search', title:'NPTEL Sanskrit courses',
        speaker:'NPTEL / IIT', lang:['English'], audience:'secular', conf:'M',
        scope:'Full course', covers:'Academic Sanskrit', fit:'University learners',
        search:'NPTEL Sanskrit' },

      { id:'sans-shikshanam', kind:'external', title:'Study Sanskrit through the Bhagavad Gita',
        speaker:'Samskrita Bharati (Samskrita Shikshanam)', lang:['Sanskrit','English'], audience:'secular', conf:'H',
        scope:'Recorded classes', covers:'Learn the language via the Gita', fit:'Text-focused learners',
        url:'https://www.samskritashikshanam.in/' },

      { id:'v-xxoY5rKvDqM', kind:'video', videoId:'xxoY5rKvDqM',
        title:'Samskrita Bharati Pravesha (Level 1) — introduction', speaker:'Samskrita Bharati educators',
        lang:['Sanskrit','English'], audience:'secular', conf:'H', scope:'Series opener',
        covers:'Beginner Sanskrit', fit:'Absolute beginners',
        url:'https://www.youtube.com/watch?v=xxoY5rKvDqM' }
    ]
  }
};

/* ---------------- Open-source / public-domain text library ---------------- */
const OPEN_LIBRARY = [
  { name:'Max Müller, <em>Sacred Books of the East</em> (50 vols) — Archive.org',
    hosts:'Classic translations of the Vedas, Upanishads, Dharmashastra and more',
    licence:'Public Domain (published 1879–1910)', rehost:'yes',
    url:'https://archive.org/details/TheSacredBooksOfTheEast' },
  { name:'Ralph T. H. Griffith — Veda translations',
    hosts:'Rig / Sama / (White) Yajur / Atharva Veda in English',
    licence:'Public Domain (1890s; Griffith d. 1906)', rehost:'yes',
    url:'https://sacred-texts.com/hin/rigveda/index.htm',
    url2:'https://en.wikisource.org/wiki/The_Hymns_of_the_Rigveda' },
  { name:'LibriVox',
    hosts:'Bhagavad Gita (Sir Edwin Arnold, "The Song Celestial"), Upanishads audio',
    licence:'Public Domain in the US — verify local copyright abroad', rehost:'yes',
    url:'https://librivox.org/bhagavad-gita-by-sir-edwin-arnold/' },
  { name:'Wikisource',
    hosts:'Scriptures plus older translations',
    licence:'Source texts PD; contributor annotations CC BY-SA', rehost:'attrib',
    url:'https://en.wikisource.org/' },
  { name:'sacred-texts.com (Internet Sacred Text Archive)',
    hosts:'Large Hinduism e-text archive',
    licence:'Custom ISTA licence — verbatim non-commercial redistribution OK; underlying old texts PD; site formatting © J. B. Hare',
    rehost:'partial', url:'https://sacred-texts.com/hin/' },
  { name:'sanskritdocuments.org',
    hosts:'Sanskrit e-texts (Devanagari, IAST)',
    licence:'Restrictive free-for-personal-use (NOT Creative Commons; no resale, must attribute and link; some hosted texts carry their own copyrights)',
    rehost:'no', url:'https://sanskritdocuments.org/' },
  { name:'GRETIL (Göttingen)',
    hosts:'Machine-readable Sanskrit / Pali / Indic e-texts',
    licence:'Mixed — some datasets CC-BY 4.0 (e.g. Zenodo deposits), others contributor-restricted',
    rehost:'verify', url:'https://gretil.sub.uni-goettingen.de/gretil.html' },
  { name:'Wisdom Library (wisdomlib.org)',
    hosts:'Translated texts, dictionaries, commentaries (Rigveda / Wilson, Manusmriti / Medhatithi, Shankara bhashyas)',
    licence:'Mixed (PD source plus site content)', rehost:'verify',
    url:'https://www.wisdomlib.org/' },
  { name:'Muktabodha Digital Library',
    hosts:'3,000+ Sanskrit manuscripts, 500+ searchable e-texts (Tantra, Kashmir Śaivism, Vedic ritual)',
    licence:'CC BY-NC 4.0 (non-commercial; private-study downloads)', rehost:'noncommercial',
    url:'https://muktabodha.org/digital-library/' },
  { name:'Vedic Heritage Portal (IGNCA)',
    hosts:'Authentic Veda recitation — 550+ hours, 18,000+ mantras',
    licence:'Copyrighted (Govt of India) — reproduction needs written permission from IGNCA', rehost:'no',
    url:'https://vedicheritage.gov.in/' },
  { name:'National Mission for Manuscripts',
    hosts:'Manuscript catalogues and scans',
    licence:'Government; check terms', rehost:'verify',
    url:'https://namami.gov.in' }
];

const REHOST_LABEL = {
  yes:          { text:'Re-host: yes',              tone:'ok' },
  attrib:       { text:'Re-host: yes, with attribution', tone:'ok' },
  partial:      { text:'Re-host: partial',          tone:'warn' },
  noncommercial:{ text:'Non-commercial only',       tone:'warn' },
  verify:       { text:'Verify per item',           tone:'warn' },
  no:           { text:'Embed / link only',         tone:'stop' }
};

/* ---------------- The documented record (opening essay) ---------------- */
const RECORD = [
  { h:'Śulbasūtras · c. 800–500 BCE',
    p:'Ritual-geometry appendices to the Vedas containing an explicit statement of what is now called the ' +
      'Pythagorean theorem. As the MacTutor History of Mathematics archive (University of St Andrews) notes, the ' +
      'Baudhāyana Śulbasūtra states the special (square) case and the Kātyāyana Śulbasūtra the general rectangle ' +
      'case — <em>"The rope which is stretched along the length of the diagonal of a rectangle produces an area ' +
      'which the vertical and horizontal sides make together."</em> The Śulbasūtras also give a strikingly accurate ' +
      'value for √2.' },
  { h:'Āryabhaṭa · b. 476 CE',
    p:'The <em>Āryabhaṭīya</em> (499 CE) gives a place-value system, an accurate approximation of π, and a ' +
      'sophisticated treatment of planetary periods and eclipses.' },
  { h:'Brahmagupta · 628 CE',
    p:'The <em>Brāhmasphuṭasiddhānta</em> gives the first known systematic rules for arithmetic with <strong>zero</strong> ' +
      'and with negative numbers.' },
  { h:'The Kerala School · c. 1340–1425 onward',
    p:'Mādhava of Saṅgamagrāma and his successors through Nīlakaṇṭha and Jyeṣṭhadeva’s <em>Yuktibhāṣā</em> derived ' +
      'infinite series for π, sine and cosine — the "Mādhava–Leibniz" and related series — roughly two to three ' +
      'centuries before Newton and Leibniz. Established in modern scholarship by K. V. Sarma, M. D. Srinivas, ' +
      'M. S. Sriram and K. Ramasubramanian.' },
  { h:'Pāṇini · c. 4th century BCE',
    p:'The <em>Aṣṭādhyāyī</em> is a formal generative grammar of Sanskrit. In "‘Pānini-Backus Form’ suggested," ' +
      '<em>Communications of the ACM</em>, Vol. 10, No. 3 (March 1967), p. 137 (DOI 10.1145/363162.363165), Peter ' +
      'Zilahy Ingerman wrote that <em>"Backus was not the first to use the form with which his name has become ' +
      'associated… Panini… invented a notation which is equivalent in its power to that of Backus,"</em> and proposed ' +
      'renaming Backus–Naur Form the "Pāṇini–Backus Form." Recent computational-linguistics work argues Pāṇini’s ' +
      'system is actually <em>more</em> powerful than context-free BNF, not merely equivalent.' },
  { h:'Medicine and metallurgy',
    p:'The <em>Suśruta Saṃhitā</em> describes surgical procedures including reconstructive and plastic surgery; the ' +
      '<em>Charaka Saṃhitā</em> systematises internal medicine. In metallurgy, wootz / crucible steel and the ' +
      'rust-resistant Delhi Iron Pillar are documented achievements.' }
];

const DEBUNKED = {
  h:'What this library does <em>not</em> claim',
  p:'Claims that the Vedas encode quantum mechanics, nuclear weapons or functional aircraft are <strong>not</strong> ' +
    'supported by evidence. The <em>Vaimānika Śāstra</em>, often cited as "ancient Indian aeronautics," was dictated ' +
    'by Pandit Subbaraya Shastry (1866–1940) during <strong>1918–1923</strong> — with 1923 technical drawings by the ' +
    'draughtsman T. K. Ellappa — and first revealed in 1952 by G. R. Josyer. In "A Critical Study of the Work ' +
    '‘Vymanika Shastra’," <em>Scientific Opinion</em> (1974), H. S. Mukunda, S. M. Deshpande, H. R. Nagendra, ' +
    'A. Prabhu and S. P. Govindaraju of the Indian Institute of Science, Bangalore dated the text to no earlier than ' +
    '1904 and concluded: <em>"Any reader by now would have concluded the obvious – that the planes described above are ' +
    'the best poor concoctions, rather than expressions of something real."</em> Presenting the documented record ' +
    'honestly is both more accurate and more persuasive than the pseudo-scientific version.'
};

const EMBED_NOTES = [
  'Embedding is generally permitted via the official YouTube IFrame Player API, provided you comply with YouTube’s Terms of Service and API Services Terms and do not strip branding or controls.',
  'Downloading or re-hosting YouTube videos is prohibited by YouTube’s Terms, except via official YouTube-provided means. Do not scrape or mirror videos into the app.',
  'Some videos and channels disable embedding. Check <code>status.embeddable</code> via the YouTube Data API before bulk-embedding, and fall back gracefully to a link-out for non-embeddable items.',
  'Respect each channel’s own content-use policy — Vedanta Society NY publishes one at vedantany.org/content-policy; Isha content is copyrighted with its own usage guidelines.',
  'For content hosted directly (offline or PWA), use only the public-domain and open resources in the Open Library, with each licence honoured.'
];

const PHASES = [
  { n:'Phase 1', t:'MVP — highest stability',
    d:'Embed the verified flagship channels and playlists: Vedanta Society NY, Swami Mukundananda / HOLY BHAGAVAD GITA, ' +
      'Chinmaya "Geeta Capsules", Swami Paramarthananda’s Gita, Jaya Row, NPTEL "Mathematics in India", Samskrita ' +
      'Bharati Parichaya, and the Vedic Heritage Portal recitations. Validate every id via the YouTube Data API first.' },
  { n:'Phase 2', t:'Devotional and analytical breadth',
    d:'Add Hindi devotional (Gita Press, Morari Bapu, ISKCON / BBT, Sadhak Sanjivani, Jaya Kishori, Devkinandan Thakur) ' +
      'and the analytical epics (Ami Ganatra). Confirm all M-confidence playlist ids by API search using the given ' +
      'search terms before embedding.' },
  { n:'Phase 3', t:'Offline library and audience toggle',
    d:'Layer in the open-source downloadable library for offline reading and audio, honouring each licence, and ship ' +
      'the Secular ↔ Devotional toggle.' },
  { n:'Thresholds', t:'What changes the plan',
    d:'If a channel is deleted or an id returns <code>embeddable=false</code>, fall back to the channel URL plus the ' +
      'search term. If legal review flags any M-confidence or restricted-licence item, drop to link-out rather than ' +
      'embed or host.' }
];

const CAVEATS = [
  'Subscriber and quality signals were only independently confirmable for a few channels — Acharya Prashant ~60.6M per vidIQ July 2026; Gaur Gopal Das ~5M; Jaya Kishori ~3.5M. Treat other counts as unverified.',
  'Several specific playlist ids are marked M (channel verified, list to confirm). Do not embed these blindly — resolve them via the API. All full URLs given are as returned by live search, but ids still require pre-embed validation.',
  'Ayurveda, temple architecture and "Indian science" YouTube spaces contain heavy sensationalism. Each item should be vetted before inclusion — favour BAMS / MD-credentialed, ASI / museum, and NPTEL / IIT sources.',
  'The Pāṇini–BNF connection is a real 1967 ACM proposal by Ingerman, but nuanced: modern scholarship argues Pāṇini’s rule formalism is arguably more powerful than context-free BNF, not merely equivalent. Present it as documented history, not as "ancient computers."',
  'The Vaimānika Śāstra should be presented only as a debunked 20th-century text (dictated 1918–1923; IISc 1974 study), never as evidence of ancient aviation.'
];

const CATS = Object.values(LIBRARY);
