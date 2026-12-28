function applyMenuTranslations(lang) {
  const dict = translations[lang] || translations.en;
  const map = {
    ".site-menu-toggle__label--menu": "menu_open",
    ".site-menu-toggle__label--close": "menu_close",
    '#site-menu a[href*="index.html"] [data-roll]': "menu_home",
    '#site-menu a[href*="situations.html"] [data-roll]': "menu_situations",
    '#site-menu a[href*="culture.html"] [data-roll]': "menu_culture",
    '#site-menu a[href*="about.html"] [data-roll]': "menu_about",
    '#site-menu a[href*="chatGali.html"] [data-roll]': "menu_chat",
    '.site-menu__secondary a[href*="e5aBok"] [data-roll]': "menu_suggest",
    '.site-menu__secondary a[href*="EqxPaB"] [data-roll]': "menu_feedback",
  };

  Object.entries(map).forEach(([selector, key]) => {
    const el = document.querySelector(selector);
    if (el && dict[key]) {
      el.textContent = dict[key];
    }
  });
}

const translations = {
  en: {
nav_culture: "Culture",
culture_page_title: "Where are you<br />today?",
culture_page_desc: "Saying the words right is half of it. These are the small habits that make people answer you warmly.",
culture_main_label: "The one to remember",
culture_main_title: "Right hand, always.",
culture_main_desc: "Hand over money, food, or a gift with your right hand — or with both. The left hand is reserved for the bathroom, so using it to give something reads as rude, even from a visitor who means well.",
culture_before_label: "Before you walk in",
culture_do_title: "Do this",
culture_do_1: "Greet with “Permisi” before asking anything",
culture_do_2: "Take and give with your right hand",
culture_do_3: "Ask before taking someone’s photo",
culture_do_4: "Accept tea or snacks, even a sip",
culture_skip_title: "Skip this",
culture_skip_1: "Pointing with your index finger",
culture_skip_2: "Bargaining hard at a fixed-price shop",
culture_skip_3: "Putting your feet up toward people",
culture_skip_4: "Raising your voice to be understood",
culture_matters_label: "Right hand matters most in",
culture_matters_1_title: "Stall",
culture_matters_1_desc: "Paying and taking change",
culture_matters_2_title: "Food",
culture_matters_2_desc: "Passing dishes",
culture_matters_3_title: "Small Talk",
culture_matters_3_desc: "Shaking hands",
culture_matters_4_title: "School",
culture_matters_4_desc: "Handing in work",
culture_tips_label: "All tips",
culture_tips_title: "Small habits, big difference",
culture_tips_count: "8 tips",
culture_filter_all: "All",
culture_filter_greeting: "Greeting",
culture_filter_eating: "Eating",
culture_filter_money: "Money",
culture_filter_speaking: "Speaking",
culture_tip1_cat: "Visiting",
culture_tip1_title: "Shoes off indoors",
culture_tip1_desc: "Look at the doorway. If there are sandals outside a home or a prayer room, yours come off too.",
culture_tip2_cat: "Money",
culture_tip2_title: "Small notes save time",
culture_tip2_desc: "Many stalls cannot break a large note early in the day. Keep 2.000 and 5.000 notes for drinks and parking.",
culture_tip3_cat: "Speaking",
culture_tip3_title: "Soften it with “ya”",
culture_tip3_desc: "Adding ya at the end turns an order into a request. “Nggak pedas, ya” lands much softer than “nggak pedas”.",
culture_tip4_cat: "Greeting",
culture_tip4_title: "Use Bapak and Ibu",
culture_tip4_desc: "For anyone older, Pak or Bu is safer than a name. It is polite without being stiff.",
culture_tip5_cat: "Time",
culture_tip5_title: "“Jam karet” is real",
culture_tip5_desc: "Social plans can run late. For an appointment, confirm the time the day before.",
culture_tip6_cat: "Speaking",
culture_tip6_title: "Point with your thumb",
culture_tip6_desc: "Pointing with the index finger is blunt. Gesture with an open hand or your thumb instead.",

culture_tip7_cat: "Eating",
culture_tip7_title: "Wait for the host's cue",
culture_tip7_desc: "At a shared meal, let the oldest person or host take food first. Once they say “Silakan,” dig in.",

culture_tip8_cat: "Eating",
culture_tip8_title: "Spoon in right, fork in left",
culture_tip8_desc: "Most local dishes are eaten with a spoon, using the fork to push food onto it. Knives rarely appear at the table.",

    menu_open: "Menu",
menu_close: "Close",
menu_home: "Home",
menu_situations: "Situations",
menu_culture: "Culture",
menu_about: "About",
menu_chat: "Ask Gali",
menu_suggest: "Suggest a Phrase",
menu_feedback: "Feedback",

    gali_page_title: "Ask Gali",
    gali_page_desc:
      "Ask how to say something, what a word means, or whether it sounds polite. Gali answers in English and Bahasa Indonesia, with audio.",
    gali_status: "Online · replies in EN & ID",
    gali_clear: "Clear",
    gali_input_placeholder: "Ask Gali anything...",
    gali_try_title: "Try Asking",
    gali_try_q1: "How do I say “no spicy”?",
    gali_try_q1_desc: "For ordering at a food stall",
    gali_try_q2: "How do I ask for QRIS?",
    gali_try_q2_desc: "Paying at cafes and small shops",
    gali_try_q3: "What does “gas” mean?",
    gali_try_q3_desc: "Slang you hear on the minibus",
    gali_disclaimer: "Gali can make mistakes. Check important things with a local.",
    nav_home: "Home",
    nav_chat: "Chat Gali",
    gali_good_label: "WHAT GALI IS GOOD AT",
    gali_good_title: "Three kinds of questions",
    gali_good1_title: "SAY IT",
    gali_good1_desc: "Turn what you mean into a phrase people actually use.",
    gali_good2_title: "MEANING",
    gali_good2_desc: "Slang, signs, and words you heard but did not catch.",
    gali_good3_title: "MANNERS",
    gali_good3_desc: "Check whether it is polite before you say it.",
    gali_ask_this: "Ask this",
    gali_demo_q1: "How do I ask for food that’s not spicy?",
    gali_demo_a1_note: "“Not spicy, please.” Adding ya softens it.",
    gali_demo_q2: "Is “Bang” polite?",
    gali_demo_a2: "Yes — to a younger man.",
    gali_demo_a2_note: "Polite and friendly for addressing a guy your age or slightly older.",
    gali_fab_label: "Ask Gali",
    hero_title: " TALK<br class='md:hidden' /> LIKE<br class='max-md:hidden' /> THE LOCALS DO",
    hero_subtitle: "Real phrases. Real places. Real manners.",
    hero_explorer_button: "Start exploring",
    hero_chat_button: "Chat with Gali",
    nav_menu: "MENU",
    btn_ask: "Ask Gali",
    nav_close: "Close",
    sit_label: "Situations",
    sit_title: "SITUATION",
    sit_title_1: "Find your",
    sit_title_2: "SITUATION",
    sit_subtitle: "Pick where you are. Gali brings the phrases you need there.",
    sit_see_all: "See all 6 situations",
    stall_badge: "Most popular",
    stall_info: "8 phrases · Local Phrases",
    stall_title: "STALL",
    stall_desc: "Buying snacks, asking prices, and saying thanks at a small food stall.",
    phrase_how_much: "How much is this?",
    phrase_cheaper: "Can it be cheaper?",
    phrase_thanks: "Thank you, ma'am!",
    btn_open_stall: "Open Stall",
    card_school_title: "SCHOOL",
    card_school_desc: "In class & with teachers · 5 phrases",
    card_minibus_title: "MINIBUS",
    card_minibus_desc: "Getting around town · 6 phrases",
    card_smalltalk_title: "SMALL TALK",
    card_smalltalk_desc: "Meeting new people · 10 phrases",
    card_emergency_title: "EMERGENCY",
    card_emergency_desc: "When you need help · 6 phrases",
    potd_label: "PHRASE OF THE DAY",
    potd_title: "Thank you very much!",
    potd_meaning: '"Thank you very much!"',
    potd_btn_listen: "Listen",
    potd_btn_slow: "Slow",
    potd_culture_title: "CULTURE TIP",
    potd_culture_desc: "Give and take things with your right hand. In Indonesia it is a sign of respect.",
    potd_more_tips: "More culture tips",
    how_label: "HOW IT WORKS",
    how_title_1: "Three steps to your first ",
    how_title_2: "CONVERSATION",
    how_desc: "Start from the left. Each step takes just seconds.",
    how_step1_title: "Pick your place",
    how_step1_desc: "Warung, school, angkot — choose the situation you are in.",
    how_step2_title: "Listen & repeat",
    how_step2_desc: "Play it, slow it down if you need, then say it out loud.",
    how_step3_title: 'Ask <span class="max-md:hidden">Gali</span>',
    how_step3_desc: "Stuck? Ask how to say it, or whether it sounds polite.",
    how_panel_step1: "STEP 1 · PICK YOUR PLACE",
    how_panel_title: "Where are you today?",
    cat_shop: "Local Shop",
    cat_school: "School",
    cat_transit: "Public Transit",
    cat_intro: "Introduction",
    cat_emergency: "Emergency",
    cat_all: "All Situations",
    phrases_8: "8 phrases",
    phrases_6: "6 phrases",
    total_8: "8 in total",
    local_phrases_title: "Local Phrases of Nusantara",
    local_phrases_desc: "Learn everyday survival phrases from various regions across Indonesia.",
    why_label: "WHY GAULINGO",
    why_title_1: "Not your usual ",
    why_title_2: "PHRASEBOOK",
    why_desc: "Most phrasebooks teach sentences nobody says. Gaulingo teaches what people actually say, and how to say it politely.",
    why_usual_title: "Usual phrasebook",
    why_usual_item1: "Textbook sentences nobody says",
    why_usual_item2: "Read only, no audio",
    why_usual_item3: "No context or manners",
    why_usual_item4: "One language only",
    why_gali_item1: "Everyday phrases locals actually use",
    why_gali_item2: "Audio for every phrase, with slow mode",
    why_gali_item3: "A culture tip in every situation",
    why_gali_item4: "Local languages across Indonesia",
    ai_label: "AI BUDDY",
    ai_title_1: "Stuck? Just ask ",
    ai_title_2: "GALI.",
    ai_desc: "Ask how to say something, what a word means, or whether it sounds polite. Gali answers in simple English and Bahasa Indonesia, with audio.",
    ai_try: "Try asking",
    ai_q1: 'How do I say "no spicy"?',
    ai_q2: 'Is "Bang" polite?',
    ai_q3: "Teach me to bargain",
    ai_q4: 'What does "gas" mean?',
    ai_btn_chat: "Start chatting",
    ai_disclaimer: "Gali can make mistakes. Check important info with a local.",
    faq_label: "FAQ",
    faq_title_1: "STILL GOT ",
    faq_title_2: "QUESTIONS?",
    faq_ans_label: "Gali's Answer",
    faq_q1: "What is Gaulingo?",
    faq_a1: "A free website with everyday Indonesian phrases for real situations — warung, school, angkot, even emergencies. Every phrase comes with audio, a culture tip, and a short quiz. Gali is one tap away if you get stuck.",
    faq_q2: "Do I need an account?",
    faq_a2: "No account needed! You can start learning and practicing all phrases right away.",
    faq_q3: "Which languages are included?",
    faq_a3: "We feature everyday local languages across Indonesia, explained in English and Indonesian.",
    faq_q4: "Does it work on my phone?",
    faq_a4: "Yes! Gaulingo is fully responsive and optimized for mobile screens.",
    faq_q5: "Who checks the translations?",
    faq_a5: "All phrases and audio are curated and verified directly by native speakers.",
    faq_q6: "Is Gaulingo free?",
    faq_a6: "Yes, 100% free to use.",
    faq_footer_title: "Question not listed here?",
    faq_footer_desc: "Ask Gali directly — he answers in English and Bahasa Indonesia.",
    faq_footer_btn: "Ask Gali",
    footer_terms: "Terms and Conditions",
    footer_privacy: "Privacy Policy",
    footer_socials: "Socials",
    footer_contacts: "Contacts",
    footer_based: "Based in",
    footer_languages: "Languages",
    footer_languages_val: "Indonesian & English",
    footer_nav: "Navigation",
    footer_nav_home: "Home",
    footer_nav_sit: "Situations",
    footer_nav_practice: "Practice",
    footer_nav_culture: "Culture",
    footer_nav_about: "About",
    footer_nav_chat: "Chat with Gali",
    footer_tagline: "Say it like a local.<br />Everyday Indonesian phrases<br />for real places.",
    sit_page_home: "Home",
    sit_page_situations: "Situations",
    sit_page_title: "WHERE ARE YOU TODAY?",
    sit_page_subtitle: "Pick the place you are in. Gali brings the phrases, the pronunciation, and the manners that go with it.",
    sit_page_search_ph: "Search a phrase or a place...",
    sit_page_search_btn: "Search",
    cta_tagline: "NO SIGN-UP · NO APP · JUST OPEN IT",
    cta_title_1: "Ready to",
    cta_title_2: "conversation?",
    cta_subtitle: "Start with one phrase today. Tomorrow you will use it.",
    cta_btn_explore: "START EXPLORING",
    cta_btn_chat: "CHAT WITH GALI",
    rd_food_title: "FOOD",
    rd_food_desc: "Ordering food and asking what is in it.",
    filter_all: "All",
    filter_everyday: "Everyday",
    filter_travel: "Travel",
    filter_urgent: "Urgent",
    sit_count_6: "6 situations",
    sort_most_used: "Most used",
    sort_alphabetical: "Alphabetical (A-Z)",
    sort_newest: "Newest",
    chat_today: "TODAY",
    chat_welcome: "Halo! I'm Gali. Ask me how to say something, what a word means, or whether it sounds polite.",
    chat_sample_q: "How do I bargain without sounding rude?",
    chat_sample_intro: "Start soft, with a smile:",
    chat_sample_trans: '"Could it be a little less?"',
    chat_sample_tip: 'Tip: <span class="font-bold text-nila">sedikit</span> (a little) turns it into a request, not a demand.',
    chat_gali_menu: "Chat Gali",
    chat_gali_title: "CHAT GALI",
    about_hero_title: "WE BUILT THIS<br />FOR THE PAUSE",
    about_hero_subtitle: "For the second you know what to say and the words won't come.",
    about_story_label: "The Story",
    about_story_title: "Phrasebooks teach the wrong sentences.",
    about_story_desc: "Phrasebooks teach “Where is the train station?”. What you need every day is asking a price, saying “not spicy”, and saying thanks like a person. We built Gaulingo after watching exchange students go quiet at the stall next door.",
    about_story_quote: "“The grammar was never the hard part. Knowing which hand to use was.”",
    about_story_quote_author: "Exchange student, one week in Bogor",
    about_stat1_title: "situations",
    about_stat1_desc: "Where visitors get stuck",
    about_stat2_title: "phrases",
    about_stat2_desc: "Checked by native speakers",
    about_stat3_title: "languages",
    about_stat3_desc: "Indonesian, Sundanese, ETC.",
    about_team_label: "THE TEAM",
    about_team_title: "Three students, one school",
    about_check_label: "HOW WE CHECKED IT",
    about_check_title: "Vetted for real-life conversations.",
    about_check_1: "Taken from real-life situations, not a dictionary.",
    about_check_2: "Read aloud and refined by a native speaker.",
    about_check_3: "Cultural tips verified by a teacher.",
    about_built_label: "BUILT WITH",
    about_built_desc: "Deployed straight from GitHub via Vercel.",
    about_built_btn: "See the repository",
    marquee_terakota: "LET'S CHAT ✱ SIX PLACES, REAL WORDS ✱ NO SIGN-UP ✱ LET'S CHAT ✱ SIX PLACES, REAL WORDS ✱ NO SIGN-UP ✱ LET'S CHAT ✱ SIX PLACES, REAL WORDS ✱ NO SIGN-UP ✱",
    marquee_matahari: "HOW MUCH IS THIS? ✱ EXCUSE ME, QUICK QUESTION? ✱ THANK YOU, MA'AM! ✱ CAN IT BE CHEAPER? ✱ THANK YOU! ✱ SEE YOU AROUND ✱",
    em_crumb: "Emergency",
    em_hero_title: "Emergency",
    em_hero_desc: "When you need help fast and there is no time to look a word up.",
    em_list_heading: "Phrases for emergencies",
    em_tip1_title: "112 works nationwide",
    em_tip1_desc: "112 reaches emergency services anywhere in Indonesia, free, from any phone.",
    em_tip2_title: "Say tolong first",
    em_tip2_desc: "Tolong is the word people react to. Say it before you try to explain anything else.",
    em_also1_title: "MINIBUS",
    em_also1_desc: "If you are lost",
    em_also2_title: "SCHOOL",
    em_also2_desc: "Asking staff",
    em_also3_title: "SMALL TALK",
    em_also3_desc: "Asking a stranger",
    em_prev_title: "Food",
    em_next_title: "Stall",
    mb_crumb: "Minibus",
    mb_hero_title: "Minibus",
    mb_hero_desc: "Crossing town by angkot and ojek, and getting off at the right corner.",
    mb_list_heading: "Phrases for minibus",
    mb_tip1_title: "Kiri means stop",
    mb_tip1_desc: "Drivers listen for kiri, not for stop. Say it one corner early so you are not carried past.",
    mb_tip2_title: "Keep small notes",
    mb_tip2_desc: "Fares are small and exact change is expected. Coins and small notes save everyone time.",
    mb_also1_title: "EMERGENCY",
    mb_also1_desc: "If you get lost",
    mb_also2_title: "STALL",
    mb_also2_desc: "Buying on the way",
    mb_also3_title: "SMALL TALK",
    mb_also3_desc: "Chatting on board",
    mb_prev_title: "School",
    mb_next_title: "Small talk",
    food_crumb: "Food",
    food_hero_title: "Food",
    food_hero_desc: "Ordering a meal, asking what is in it, and saying it was good.",
    food_list_heading: "Phrases for eating",
    food_tip1_title: "Nggak pedas is relative",
    food_tip1_desc: "Not spicy still often arrives with some chilli. Add sedikit saja if you want almost none.",
    food_tip2_title: "Eat with your right hand",
    food_tip2_desc: "If you eat without cutlery, use your right hand only. The left is kept for other things.",
    food_also1_title: "STALL",
    food_also1_desc: "Snacks and prices",
    food_also2_title: "SMALL TALK",
    food_also2_desc: "Eating together",
    food_also3_title: "MINIBUS",
    food_also3_desc: "Getting there",
    food_prev_title: "Small talk",
    food_next_title: "Emergency",
    st_crumb: "Small talk",
    st_hero_title: "Small talk",
    st_hero_desc: "The first two minutes with someone new, and how to keep it going.",
    st_list_heading: "Phrases for small talk",
    st_p1_meaning: "“Nice to meet you, I am Sam.”",
    st_p2_meaning: "“Where are you from?”",
    st_p3_meaning: "“Have you been here long?”",
    st_p4_meaning: "“It is fun here, is it not.”",
    st_p5_meaning: "“Can I get your contact?”",
    st_p6_meaning: "“See you again!”",
    st_tag_opening: "Opening",
    st_tag_asking: "Asking",
    st_tag_smalltalk: "Small talk",
    st_tag_closing: "Closing",
    st_tip1_title: "Dari mana is friendly",
    st_tip1_desc: "Being asked where you are from is warmth, not an interrogation. Answer short and ask it back.",
    st_tip2_title: "Kakak and adik",
    st_tip2_desc: "Call someone slightly older kakak and someone younger adik. It softens a first meeting.",
    st_also1_title: "SCHOOL",
    st_also1_desc: "Classmates",
    st_also2_title: "FOOD",
    st_also2_desc: "Eating together",
    st_also3_title: "STALL",
    st_also3_desc: "Chat at the shop",
    st_prev_title: "Minibus",
    st_next_title: "Food",
    stall_crumb: "Stall",
    stall_hero_title: "Stall",
    stall_hero_desc: "The small shop on every corner. Snacks, drinks, a quick chat, and the price you ask for yourself.",
    stall_pill_phrases: "6 phrases",
    stall_pill_langs: "Indonesian + 10 local languages",
    stall_pill_time: "About 4 minutes",
    stall_list_heading: "Phrases for the stall",
    stall_local_lang: "Local Language",
    stall_tips_label: "CULTURE TIPS",
    stall_tip1_title: "Use your right hand",
    stall_tip1_desc: "Give and take money or goods with your right hand. The left hand is considered impolite.",
    stall_tip2_title: "Bargain, but gently",
    stall_tip2_desc: "Asking for a lower price is normal at a traditional market. At a minimarket the price is fixed.",
    stall_stuck_title: "Stuck on one of these?",
    stall_stuck_desc: "Ask Gali how to say it your way, or whether it sounds polite.",
    stall_stuck_btn: "Ask Gali",
    stall_also_label: "ALSO USEFUL HERE",
    stall_also1_title: "FOOD",
    stall_also1_desc: "Ordering a meal",
    stall_also2_title: "Minibus",
    stall_also2_desc: "Getting there",
    stall_also3_title: "SMALL TALK",
    stall_also3_desc: "Small talk after",
    stall_prev_label: "Previous",
    stall_prev_title: "EMERGENCY",
    stall_next_label: "Next",
    stall_next_title: "School",
    sit_badge_popular: "Most popular",
    school_crumb: "School",
    school_hero_title: "School",
    school_hero_desc: "In class and in the hallway. Teachers, classmates, and the words that keep it polite.",
    school_list_heading: "Phrases for school",
    school_tip1_title: "Use Pak and Bu",
    school_tip1_desc: "Address any teacher as Pak for a man or Bu for a woman. A first name on its own sounds rude.",
    school_tip2_title: "Say permisi to leave",
    school_tip2_desc: "Say permisi before stepping out of a classroom, even in the middle of a lesson.",
    school_also1_title: "Small Talk",
    school_also1_desc: "Meeting classmates",
    school_also2_title: "STALL",
    school_also2_desc: "Buying snacks",
    school_also3_title: "Food",
    school_also3_desc: "Lunch after class",
    school_prev_title: "Stall",
    school_next_title: "Minibus",
  },
  id: {// --- CULTURE PAGE (ID) ---
nav_culture: "Budaya",
culture_page_title: "Mau ke mana<br />hari ini?",
culture_page_desc: "Mengucapkan kata yang tepat baru setengahnya. Kebiasaan kecil inilah yang membuat orang menjawabmu dengan ramah.",

culture_main_label: "Yang paling penting",
culture_main_title: "Selalu tangan kanan.",
culture_main_desc: "Berikan uang, makanan, atau hadiah dengan tangan kanan — atau dengan kedua tangan. Tangan kiri identik dengan urusan kamar mandi, jadi menggunakannya untuk memberi bisa dianggap kurang sopan meski niatmu baik.",

culture_before_label: "Sebelum masuk",
culture_do_title: "Lakukan ini",
culture_do_1: "Ucapkan “Permisi” sebelum bertanya apa pun",
culture_do_2: "Menerima dan memberi dengan tangan kanan",
culture_do_3: "Minta izin sebelum memotret orang",
culture_do_4: "Terima teh atau camilan, meski cuma sedikit",

culture_skip_title: "Hindari ini",
culture_skip_1: "Menunjuk dengan jari telunjuk",
culture_skip_2: "Menawar terlalu keras di toko harga pas",
culture_skip_3: "Mengarahkan telapak kaki ke arah orang",
culture_skip_4: "Meninggikan suara agar dimengerti",

culture_matters_label: "Tangan kanan paling penting saat",
culture_matters_1_title: "Warung",
culture_matters_1_desc: "Membayar dan menerima kembalian",
culture_matters_2_title: "Makan",
culture_matters_2_desc: "Mengoper makanan",
culture_matters_3_title: "Obrolan",
culture_matters_3_desc: "Berjabat tangan",
culture_matters_4_title: "Sekolah",
culture_matters_4_desc: "Mengumpulkan tugas",

culture_tips_label: "Semua tips",
culture_tips_title: "Kebiasaan kecil, dampak besar",
culture_tips_count: "8 tips",
culture_filter_all: "Semua",
culture_filter_greeting: "Sapaan",
culture_filter_eating: "Makan",
culture_filter_money: "Uang",
culture_filter_speaking: "Berbicara",

culture_tip1_cat: "Berkunjung",
culture_tip1_title: "Lepas alas kaki di dalam",
culture_tip1_desc: "Perhatikan pintu masuk. Kalau ada sandal di depan rumah atau mushola, lepas sandalmu juga.",

culture_tip2_cat: "Uang",
culture_tip2_title: "Uang kecil menghemat waktu",
culture_tip2_desc: "Banyak warung belum ada kembalian besar di pagi hari. Siapkan uang 2.000 dan 5.000 untuk minum dan parkir.",

culture_tip3_cat: "Berbicara",
culture_tip3_title: "Lembutkan dengan “ya”",
culture_tip3_desc: "Menambah ya di akhir mengubah perintah jadi permintaan. “Nggak pedas, ya” terdengar jauh lebih sopan daripada “nggak pedas”.",

culture_tip4_cat: "Sapaan",
culture_tip4_title: "Gunakan Bapak dan Ibu",
culture_tip4_desc: "Untuk orang yang lebih tua, Pak atau Bu lebih aman daripada memanggil nama. Sopan tanpa terasa kaku.",

culture_tip5_cat: "Waktu",
culture_tip5_title: "“Jam karet” itu nyata",
culture_tip5_desc: "Acara santai sering mundur. Untuk janji penting, konfirmasi lagi waktunya sehari sebelumnya.",

culture_tip6_cat: "Berbicara",
culture_tip6_title: "Tunjuk pakai jempol",
culture_tip6_desc: "Menunjuk dengan jari telunjuk terasa kurang halus. Gunakan telapak tangan terbuka atau jempol saja.",

culture_tip7_cat: "Makan",
culture_tip7_title: "Tunggu aba-aba tuan rumah",
culture_tip7_desc: "Saat makan bersama, biarkan yang paling tua atau tuan rumah mengambil duluan. Begitu dibilang “Silakan,” baru makan.",

culture_tip8_cat: "Makan",
culture_tip8_title: "Sendok di kanan, garpu di kiri",
culture_tip8_desc: "Kebanyakan makanan lokal dimakan pakai sendok, dengan garpu untuk mendorong makanan. Pisau jarang ada di meja.",

    menu_open: "Menu",
menu_close: "Tutup",
menu_home: "Beranda",
menu_situations: "Situasi",
menu_culture: "Budaya",
menu_about: "Tentang",
menu_chat: "Tanya Gali",
menu_suggest: "Usulkan Frasa",
menu_feedback: "Masukan",

    gali_page_title: "Tanya Gali",
    gali_page_desc:
      "Tanyakan cara mengucapkan sesuatu, arti kata, atau apakah kalimatmu terdengar sopan. Gali menjawab dalam bahasa Inggris dan Bahasa Indonesia, lengkap dengan audio.",
    gali_status: "Online · membalas dalam EN & ID",
    gali_clear: "Hapus",
    gali_input_placeholder: "Tanya apa aja ke Gali...",
    gali_try_title: "Coba Tanyakan",
    gali_try_q1: "Gimana cara bilang “nggak pedas”?",
    gali_try_q1_desc: "Buat pesan makanan di warung",
    gali_try_q2: "Gimana cara tanya QRIS?",
    gali_try_q2_desc: "Bayar di kafe dan toko kecil",
    gali_try_q3: "Apa arti kata “gas”?",
    gali_try_q3_desc: "Bahasa gaul yang sering didengar di jalan",
    gali_disclaimer: "Gali bisa saja salah. Pastikan hal penting dengan warga lokal.",
    nav_home: "Beranda",
    nav_chat: "Chat Gali",
    gali_good_label: "KEAHLIAN GALI",
    gali_good_title: "Tiga jenis pertanyaan",
    gali_good1_title: "CARA BILANG",
    gali_good1_desc: "Ubah maksudmu jadi ungkapan yang beneran dipakai orang.",
    gali_good2_title: "ARTI KATA",
    gali_good2_desc: "Bahasa gaul, papan tanda, dan kata yang kurang jelas terdengar.",
    gali_good3_title: "KESOPANAN",
    gali_good3_desc: "Cek apakah kalimatmu sudah sopan sebelum diucapkan.",
    gali_ask_this: "Tanyakan ini",
    gali_demo_q1: "Gimana cara pesan makanan yang nggak pedas?",
    gali_demo_a1_note: "Artinya nggak pedas. Tambahan “ya” bikin terdengar lebih halus.",
    gali_demo_q2: "Apakah panggilan “Bang” itu sopan?",
    gali_demo_a2: "Iya — untuk laki-laki yang lebih muda atau sebaya.",
    gali_demo_a2_note: "Sopan dan akrab untuk menyapa laki-laki sebaya atau sedikit lebih tua.",
    gali_fab_label: "Tanya Gali",
    hero_title: "BICARA<br class='md:hidden' /> SEPERTI<br class='max-md:hidden' /> ORANG LOKAL",
    hero_subtitle: "Frasa nyata. Tempat nyata. Sopan santun nyata.",
    hero_explorer_button: "Mulai menjelajah",
    hero_chat_button: "Chat dengan Gali",
    nav_menu: "MENU",
    btn_ask: "Tanya Gali",
    nav_close: "Tutup",
    sit_label: "SITUASI",
    sit_title: "SITUASIMU",
    sit_title_1: "Temukan",
    sit_title_2: "SITUASIMU",
    sit_subtitle: "Pilih lokasimu. Gali memberikan frasa yang kamu butuhkan di sana.",
    sit_see_all: "Lihat semua 6 situasi",
    stall_badge: "Paling populer",
    stall_info: "8 frasa · Bahasa Daerah",
    stall_title: "WARUNG",
    stall_desc: "Membeli camilan, menanyakan harga, dan mengucapkan terima kasih di warung makan kecil.",
    phrase_how_much: "Berapa harganya?",
    phrase_cheaper: "Bisa lebih murah?",
    phrase_thanks: "Terima kasih, Bu!",
    btn_open_stall: "Buka Warung",
    card_school_title: "SEKOLAH",
    card_school_desc: "Di kelas & bersama guru · 5 frasa",
    card_minibus_title: "ANGKOT",
    card_minibus_desc: "Keliling kota · 6 frasa",
    card_smalltalk_title: "NGOBROL SANTAI",
    card_smalltalk_desc: "Kenalan dengan orang baru · 10 frasa",
    card_emergency_title: "DARURAT",
    card_emergency_desc: "Saat kamu butuh bantuan · 6 frasa",
    potd_label: "FRASA HARI INI",
    potd_title: "Terima kasih banyak!",
    potd_meaning: '"Terima kasih banyak!"',
    potd_btn_listen: "Dengarkan",
    potd_btn_slow: "Lambat",
    potd_culture_title: "TIPS BUDAYA",
    potd_culture_desc: "Gunakan tangan kanan saat memberi atau menerima sesuatu. Di Indonesia ini adalah bentuk rasa hormat.",
    potd_more_tips: "Tips budaya lainnya",
    local_phrases_title: "Frasa Daerah Nusantara",
    local_phrases_desc: "Pelajari bahasa lokal untuk bertahan hidup di berbagai daerah.",
    how_label: "CARA KERJA",
    how_title_1: "Tiga langkah untuk mulai ",
    how_title_2: "NGOBROL",
    how_desc: "Mulai dari kiri. Setiap langkah hanya butuh beberapa detik.",
    how_step1_title: 'Pilih <span class="max-md:hidden">tempatmu</span>',
    how_step1_desc: "Warung, sekolah, angkot — pilih situasi di mana kamu berada.",
    how_step2_title: 'Dengarkan <span class="max-md:hidden">& ulangi</span>',
    how_step2_desc: "Putar, perlambat jika perlu, lalu ucapkan dengan lantang.",
    how_step3_title: 'Tanya <span class="max-md:hidden">Gali</span>',
    how_step3_desc: "Bingung? Tanya saja cara mengatakannya, atau apakah terdengar sopan.",
    how_panel_step1: "LANGKAH 1 · PILIH TEMPATMU",
    how_panel_title: "Kamu lagi di mana hari ini?",
    cat_shop: "Warung",
    cat_school: "Sekolah",
    cat_transit: "Transportasi Umum",
    cat_intro: "Perkenalan",
    cat_emergency: "Darurat",
    cat_all: "Semua Situasi",
    phrases_8: "8 frasa",
    phrases_6: "6 frasa",
    total_8: "Total 8",
    why_label: "MENGAPA GAULINGO",
    why_title_1: "Bukan buku frasa ",
    why_title_2: "BIASA",
    why_desc: "Kebanyakan buku frasa mengajarkan kalimat yang tidak pernah diucapkan orang. Gaulingo mengajarkan apa yang benar-benar dikatakan warga lokal, dan cara mengucapkannya dengan sopan.",
    why_usual_title: "Buku frasa biasa",
    why_usual_item1: "Kalimat di buku teks yang tak pernah dipakai",
    why_usual_item2: "Hanya dibaca, tidak ada audio",
    why_usual_item3: "Tanpa konteks atau tata krama",
    why_usual_item4: "Hanya satu bahasa",
    why_gali_item1: "Frasa sehari-hari yang benar-benar dipakai warga lokal",
    why_gali_item2: "Audio untuk setiap frasa, lengkap dengan mode lambat",
    why_gali_item3: "Tips budaya di setiap situasi",
    why_gali_item4: "Berbagai bahasa daerah di Indonesia",
    ai_label: "TEMAN AI",
    ai_title_1: "Bingung? Tanya aja ",
    ai_title_2: "GALI.",
    ai_desc: "Tanyakan cara mengucapkan sesuatu, arti sebuah kata, atau apakah kalimatmu terdengar sopan. Gali menjawab dalam bahasa Inggris sederhana dan Bahasa Indonesia, lengkap dengan audio.",
    ai_try: "Coba tanyakan",
    ai_q1: 'Gimana cara bilang "nggak pedas"?',
    ai_q2: 'Apakah panggilan "Bang" sopan?',
    ai_q3: "Ajarin cara menawar harga",
    ai_q4: 'Apa arti kata "gas"?',
    ai_btn_chat: "Mulai ngobrol",
    ai_disclaimer: "Gali bisa saja salah. Pastikan informasi penting dengan warga lokal.",
    faq_label: "FAQ",
    faq_title_1: "MASIH PUNYA ",
    faq_title_2: "PERTANYAAN?",
    faq_ans_label: "Jawaban Gali",
    faq_q1: "Apa itu Gaulingo?",
    faq_a1: "Website gratis berisi frasa Bahasa Indonesia sehari-hari untuk situasi nyata — warung, sekolah, angkot, hingga kondisi darurat. Setiap frasa dilengkapi audio, tips budaya, dan kuis singkat. Gali siap membantu jika kamu bingung.",
    faq_q2: "Apakah saya perlu buat akun?",
    faq_a2: "Tidak perlu akun! Kamu bisa langsung belajar dan latihan semua frasa secara gratis.",
    faq_q3: "Bahasa apa saja yang tersedia?",
    faq_a3: "Tersedia berbagai bahasa daerah di Indonesia dengan penjelasan bahasa Indonesia dan Inggris.",
    faq_q4: "Apakah bisa dibuka di HP?",
    faq_a4: "Bisa banget! Gaulingo dirancang responsif dan nyaman dibuka di layar HP.",
    faq_q5: "Siapa yang mengecek terjemahannya?",
    faq_a5: "Semua frasa dan audio disusun serta diverifikasi langsung oleh penutur asli (native speaker).",
    faq_q6: "Apakah Gaulingo gratis?",
    faq_a6: "Ya, 100% gratis digunakan.",
    faq_footer_title: "Pertanyaan belum ada di sini?",
    faq_footer_desc: "Tanya Gali langsung — dia bisa menjawab dalam bahasa Inggris dan Bahasa Indonesia.",
    faq_footer_btn: "Tanya Gali",
    footer_terms: "Syarat dan Ketentuan",
    footer_privacy: "Kebijakan Privasi",
    footer_socials: "Media Sosial",
    footer_contacts: "Kontak",
    footer_based: "Berbasis di",
    footer_languages: "Bahasa",
    footer_languages_val: "Indonesia & Inggris",
    footer_nav: "Navigasi",
    footer_nav_home: "Beranda",
    footer_nav_sit: "Situasi",
    footer_nav_practice: "Latihan",
    footer_nav_culture: "Budaya",
    footer_nav_about: "Tentang",
    footer_nav_chat: "Chat sama Gali",
    footer_tagline: "Bicara seperti warga lokal.<br />Frasa bahasa Indonesia sehari-hari<br />untuk tempat nyata.",
    sit_page_home: "Beranda",
    sit_page_situations: "Situasi",
    sit_page_title: "KAMU LAGI DI MANA HARI INI?",
    sit_page_subtitle: "Pilih lokasi kamu. Gali memberikan frasa, pengucapan, dan tata krama yang sesuai.",
    sit_page_search_ph: "Cari frasa atau tempat...",
    sit_page_search_btn: "Cari",
    cta_tagline: "TANPA DAFTAR · TANPA APLIKASI · LANGSUNG BUKA",
    cta_title_1: "Siap mulai",
    cta_title_2: "ngobrol?",
    cta_subtitle: "Mulai dari satu frasa hari ini. Besok langsung kepakai.",
    cta_btn_explore: "MULAI EKSPLORASI",
    cta_btn_chat: "NGOBROL SAMA GALI",
    rd_food_title: "MAKANAN",
    rd_food_desc: "Memesan makanan dan menanyakan isinya.",
    filter_all: "Semua",
    filter_everyday: "Sehari-hari",
    filter_travel: "Perjalanan",
    filter_urgent: "Darurat",
    sit_count_6: "6 situasi",
    sort_most_used: "Paling sering",
    sort_alphabetical: "Abjad (A-Z)",
    sort_newest: "Terbaru",
    chat_today: "HARI INI",
    chat_welcome: "Halo! Aku Gali. Tanya aja cara ngucapin sesuatu, arti kata, atau apakah kalimatmu terdengar sopan.",
    chat_sample_q: "Gimana cara nawar tanpa terdengar kasar?",
    chat_sample_intro: "Mulai dengan santai sambil senyum:",
    chat_sample_trans: '"Bisa dikurangin dikit nggak?"',
    chat_sample_tip: 'Tip: kata <span class="font-bold text-nila">sedikit</span> bikin kalimatnya terdengar kayak permintaan, bukan maksa.',
    chat_gali_menu: "Chat Gali",
    chat_gali_title: "CHAT GALI",
    about_hero_title: "KAMI MEMBUAT INI<br />UNTUK JEDA ITU",
    about_hero_subtitle: "Untuk detik saat kamu tahu ingin bicara apa, tapi kata-katanya tak kunjung keluar.",
    about_story_label: "Ceritanya",
    about_story_title: "Buku frasa mengajarkan kalimat yang salah.",
    about_story_desc: "Buku frasa mengajarkan “Di mana stasiun kereta?”. Padahal yang kamu butuhkan setiap hari adalah menanyakan harga, bilang “tidak pedas”, dan berterima kasih dengan tulus. Kami membangun Gaulingo setelah melihat pelajar pertukaran terdiam di warung sebelah.",
    about_story_quote: "“Tata bahasa tidak pernah jadi bagian tersulit. Tahu tangan mana yang harus dipakai, itu yang sulit.”",
    about_story_quote_author: "Pelajar pertukaran, seminggu di Bogor",
    about_stat1_title: "situasi",
    about_stat1_desc: "Tempat pengunjung sering bingung",
    about_stat2_title: "frasa",
    about_stat2_desc: "Dicek langsung oleh penutur asli",
    about_stat3_title: "bahasa",
    about_stat3_desc: "Indonesia, Sunda, dll.",
    about_team_label: "TIM KAMI",
    about_team_title: "Tiga siswa, satu sekolah",
    about_check_label: "CARA KAMI MENGECEKNYA",
    about_check_title: "Teruji untuk obrolan nyata.",
    about_check_1: "Diambil dari situasi sehari-hari, bukan kamus.",
    about_check_2: "Dibaca lantang dan disempurnakan penutur asli.",
    about_check_3: "Tips budaya diverifikasi oleh guru.",
    about_built_label: "DIBANGUN DENGAN",
    about_built_desc: "Di-deploy langsung dari GitHub lewat Vercel.",
    about_built_btn: "Lihat repositori",
    marquee_terakota: "AYO NGOBROL ✱ ENAM TEMPAT, KATA ASLI ✱ TANPA DAFTAR ✱ AYO NGOBROL ✱ ENAM TEMPAT, KATA ASLI ✱ TANPA DAFTAR ✱ AYO NGOBROL ✱ ENAM TEMPAT, KATA ASLI ✱ TANPA DAFTAR ✱",
    marquee_matahari: "BERAPA HARGANYA? ✱ PERMISI, MAU TANYA? ✱ TERIMA KASIH, BU! ✱ BOLEH KURANG? ✱ MAKASIH YA! ✱ SAMPAI JUMPA ✱",
    em_crumb: "Darurat",
    em_hero_title: "Darurat",
    em_hero_desc: "Saat kamu butuh bantuan cepat dan tidak ada waktu mencari kata.",
    em_list_heading: "Frasa saat darurat",
    em_tip1_title: "112 berlaku nasional",
    em_tip1_desc: "112 menghubungi layanan darurat di mana saja di Indonesia, gratis, dari ponsel mana pun.",
    em_tip2_title: "Ucapkan tolong duluan",
    em_tip2_desc: "Tolong adalah kata yang paling cepat direspons orang. Ucapkan sebelum menjelaskan hal lain.",
    em_also1_title: "ANGKOT",
    em_also1_desc: "Kalau tersesat",
    em_also2_title: "SEKOLAH",
    em_also2_desc: "Bertanya ke staf",
    em_also3_title: "OBROLAN RINGAN",
    em_also3_desc: "Bertanya ke orang asing",
    em_prev_title: "Makanan",
    em_next_title: "Warung",
    mb_crumb: "Angkot",
    mb_hero_title: "Angkot",
    mb_hero_desc: "Menyeberangi kota naik angkot dan ojek, lalu turun di persimpangan yang tepat.",
    mb_list_heading: "Frasa saat naik angkot",
    mb_tip1_title: '"Kiri" artinya berhenti',
    mb_tip1_desc: "Sopir mendengarkan kata kiri, bukan stop. Ucapkan satu tikungan lebih awal supaya tidak kelewatan.",
    mb_tip2_title: "Siapkan uang kecil",
    mb_tip2_desc: "Ongkosnya kecil dan biasanya butuh uang pas. Koin dan pecahan kecil menghemat waktu semua orang.",
    mb_also1_title: "DARURAT",
    mb_also1_desc: "Kalau tersesat",
    mb_also2_title: "WARUNG",
    mb_also2_desc: "Beli di jalan",
    mb_also3_title: "OBROLAN RINGAN",
    mb_also3_desc: "Ngobrol di dalam",
    mb_prev_title: "Sekolah",
    mb_next_title: "Obrolan ringan",
    food_crumb: "Makanan",
    food_hero_title: "Makanan",
    food_hero_desc: "Memesan makanan, menanyakan isinya, dan memuji rasanya enak.",
    food_list_heading: "Frasa saat makan",
    food_tip1_title: '"Nggak pedas" itu relatif',
    food_tip1_desc: 'Tidak pedas sering kali masih ada sedikit cabai. Tambahkan "sedikit saja" kalau ingin hampir tanpa cabai.',
    food_tip2_title: "Makan dengan tangan kanan",
    food_tip2_desc: "Kalau makan tanpa sendok garpu, gunakan tangan kanan saja. Tangan kiri dipakai untuk hal lain.",
    food_also1_title: "WARUNG",
    food_also1_desc: "Camilan dan harga",
    food_also2_title: "OBROLAN RINGAN",
    food_also2_desc: "Makan bersama",
    food_also3_title: "ANGKOT",
    food_also3_desc: "Perjalanan ke sana",
    food_prev_title: "Obrolan ringan",
    food_next_title: "Darurat",
    st_crumb: "Obrolan ringan",
    st_hero_title: "Obrolan ringan",
    st_hero_desc: "Dua menit pertama saat bertemu orang baru, dan cara menjaganya tetap mengalir.",
    st_list_heading: "Frasa untuk obrolan ringan",
    st_p1_meaning: "“Nepangkeun, abdi Sam.” (Sunda)",
    st_p2_meaning: "“Ti mana kawitna?” (Sunda)",
    st_p3_meaning: "“Tos lami di dieu?” (Sunda)",
    st_p4_meaning: "“Ramé nya di dieu.” (Sunda)",
    st_p5_meaning: "“Kénging nyuhunkeun kontak?” (Sunda)",
    st_p6_meaning: "“Pendak deui engké!” (Sunda)",
    st_tag_opening: "Pembuka",
    st_tag_asking: "Bertanya",
    st_tag_smalltalk: "Basa-basi",
    st_tag_closing: "Penutup",
    st_tip1_title: '"Dari mana" itu ramah',
    st_tip1_desc: "Ditanya asal daerah adalah bentuk keramahan, bukan interogasi. Jawab singkat lalu tanya balik.",
    st_tip2_title: "Kakak dan adik",
    st_tip2_desc: "Panggil orang yang sedikit lebih tua dengan kakak dan yang lebih muda dengan adik agar suasana lebih akrab.",
    st_also1_title: "SEKOLAH",
    st_also1_desc: "Teman sekelas",
    st_also2_title: "MAKANAN",
    st_also2_desc: "Makan bersama",
    st_also3_title: "WARUNG",
    st_also3_desc: "Ngobrol di warung",
    st_prev_title: "Angkot",
    st_next_title: "Makanan",
    stall_crumb: "Warung",
    stall_hero_title: "Warung",
    stall_hero_desc: "Toko kecil di setiap sudut jalan. Camilan, minuman, obrolan singkat, dan menawar harga sendiri.",
    stall_pill_phrases: "6 frasa",
    stall_pill_langs: "Bahasa Indonesia + 10 bahasa daerah",
    stall_pill_time: "Sekitar 4 menit",
    stall_list_heading: "Frasa di warung",
    stall_local_lang: "Bahasa Daerah",
    stall_tips_label: "TIPS BUDAYA",
    stall_tip1_title: "Gunakan tangan kanan",
    stall_tip1_desc: "Berikan dan terima uang atau barang dengan tangan kanan. Tangan kiri dianggap kurang sopan.",
    stall_tip2_title: "Menawar dengan ramah",
    stall_tip2_desc: "Menawar harga adalah hal wajar di pasar tradisional. Di minimarket, harganya sudah pas.",
    stall_stuck_title: "Bingung sama salah satunya?",
    stall_stuck_desc: "Tanya Gali cara mengucapkannya dengan gayamu, atau apakah sudah terdengar sopan.",
    stall_stuck_btn: "Tanya Gali",
    stall_also_label: "BERGUNA JUGA DI SINI",
    stall_also1_title: "MAKANAN",
    stall_also1_desc: "Memesan makanan",
    stall_also2_title: "Angkot",
    stall_also2_desc: "Perjalanan ke sana",
    stall_also3_title: "OBROLAN RINGAN",
    stall_also3_desc: "Ngobrol setelahnya",
    stall_prev_label: "Sebelumnya",
    stall_prev_title: "DARURAT",
    stall_next_label: "Selanjutnya",
    stall_next_title: "Sekolah",
    sit_badge_popular: "Paling populer",
    school_crumb: "Sekolah",
    school_hero_title: "Sekolah",
    school_hero_desc: "Di kelas dan di lorong sekolah. Guru, teman sekelas, dan kata-kata sopan yang dipakai.",
    school_list_heading: "Frasa di sekolah",
    school_tip1_title: "Panggil Pak dan Bu",
    school_tip1_desc: "Sapa guru laki-laki dengan Pak dan guru perempuan dengan Bu. Memanggil nama langsung dianggap tidak sopan.",
    school_tip2_title: "Ucapkan permisi saat keluar",
    school_tip2_desc: "Ucapkan permisi sebelum melangkah keluar kelas, meskipun di tengah pelajaran.",
    school_also1_title: "Obrolan Ringan",
    school_also1_desc: "Kenalan dengan teman sekelas",
    school_also2_title: "WARUNG",
    school_also2_desc: "Beli jajanan",
    school_also3_title: "Makanan",
    school_also3_desc: "Makan siang sepulang sekolah",
    school_prev_title: "Warung",
    school_next_title: "Angkot",
  },
};

const langButtons = document.querySelectorAll(".site-lang__item");
const currentLang = localStorage.getItem("gaulingo_lang") || "en";

const setLanguage = (lang) => {
  langButtons.forEach((btn) => {
    const isSelected = btn.textContent.trim().toLowerCase() === lang;
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  const pack = translations[lang] || translations.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (pack[key]) {
      el.innerHTML = pack[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (pack[key]) {
      el.placeholder = pack[key];
    }
  });
  applyMenuTranslations(lang);
  const fabTrigger = document.getElementById("gali-floating-trigger");
  if (fabTrigger) {
    const fabLabel = fabTrigger.querySelector("span:last-child, p");
    if (fabLabel) {
      fabLabel.textContent = lang === "id" ? "Tanya Gali" : "Ask Gali";
    }
    fabTrigger.setAttribute(
      "aria-label",
      lang === "id" ? "Buka chat dengan Gali" : "Open chat with Gali"
    );
  }

  // 2. Paksa terjemahkan teks di kartu langkah 3 jika elemennya ada
  const step3Btn = document.querySelector('[data-step-btn="3"]');
  if (step3Btn) {
    const step3Title = step3Btn.querySelector("h3");
    const step3Desc = step3Btn.querySelector(".step-desc");
    if (step3Title && pack.how_step3_title) {
      step3Title.innerHTML = pack.how_step3_title;
    }
    if (step3Desc && pack.how_step3_desc) {
      step3Desc.textContent = pack.how_step3_desc;
    }
  }


  localStorage.setItem("gaulingo_lang", lang);
};

langButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const selectedLang = e.target.textContent.trim().toLowerCase();
    setLanguage(selectedLang);
    setTimeout(() => {
      window.location.reload();
    }, 100);
  });
});

setLanguage(currentLang);

document.querySelectorAll("[data-roll]").forEach((el) => {
  const text = el.textContent.trim();
  const chars = [...text]
    .map((ch, i) => {
      const c = ch === " " ? "&nbsp;" : ch;
      return `<span class="roll-char" style="--i: ${i}"><span class="roll-top">${c}</span><span class="roll-bot">${c}</span></span>`;
    })
    .join("");
  el.innerHTML = `<span class="sr-only">${text}</span><span class="roll inline-flex" aria-hidden="true">${chars}</span>`;
});

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lenis =
  !reduceMotion && window.Lenis
    ? new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true })
    : null;
if (lenis) {
  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}
const scrollToY = (y) =>
  lenis
    ? lenis.scrollTo(y, { duration: 1.4 })
    : window.scrollTo({
        top: y,
        behavior: reduceMotion ? "auto" : "smooth",
      });

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  const target =
    a.getAttribute("href").length > 1 &&
    document.querySelector(a.getAttribute("href"));
  if (!target) return;
  a.addEventListener("click", (e) => {
    e.preventDefault();
    scrollToY(target.getBoundingClientRect().top + window.scrollY);
  });
});

const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");
const menuToggle = document.getElementById("menu-toggle");

const setMenu = (open) => {
  if (!header || !menu || !menuToggle) return;
  header.classList.toggle("is-nav-open", open);
  menu.classList.toggle("is-open", open);
  menu.toggleAttribute("inert", !open);
  menu.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (lenis) open ? lenis.stop() : lenis.start();
};

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () =>
    setMenu(!menu.classList.contains("is-open")),
  );
}

document.addEventListener("keydown", (e) => {
  if (!menu || !menuToggle) return;
  if (e.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

const frasaDefault = {
  daerah: "",
  topik: "terima kasih",
  asli: "Terima kasih banyak!",
  baca: "teh-REE-mah KAH-see BAH-nyak",
  arti_id: "Terima kasih banyak!",
  arti_en: "Thank you very much!",
};

const dataFrasaLokal = [
  { daerah: "Minang", topik: "terima kasih", asli: "Tarimo kasih banyak yo, Sanak!", baca: "tah-REE-mo KAH-seeh BAH-nyak yo SAH-nahk", arti_id: "Terima kasih banyak ya, Saudara!", arti_en: "Thank you very much, friend!" },
  { daerah: "Minang", topik: "apa kabar", asli: "Ba'a kaba kini?", baca: "ba-AH KAH-bah KEE-nee", arti_id: "Apa kabar sekarang?", arti_en: "How are you doing?" },
  { daerah: "Minang", topik: "permisi numpang lewat", asli: "Permisi, numpang lalu ciek.", baca: "per-MEE-see NOOM-pahng LAH-loo CHEE-ek", arti_id: "Permisi, numpang lewat sebentar.", arti_en: "Excuse me, coming through." },
  { daerah: "Minang", topik: "berapa harganya", asli: "Bara harago iko ciek?", baca: "bah-RAH hah-RAH-go EE-ko CHEE-ek", arti_id: "Berapa harga yang ini satu?", arti_en: "How much is one of these?" },
  { daerah: "Minang", topik: "sudah makan belum", asli: "Lah makan atau alun?", baca: "lah MAH-kan AH-tow AH-loon", arti_id: "Sudah makan atau belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Minang", topik: "mau pergi ke mana", asli: "Ka pai kama tuh?", baca: "kah PAH-ee KAH-mah tooh", arti_id: "Mau pergi ke mana tuh?", arti_en: "Where are you heading?" },
  { daerah: "Minang", topik: "enak sekali sedap", asli: "Lamak bana raso samba ko!", baca: "LAH-mahk BAH-nah RAH-so SAHM-bah ko", arti_id: "Enak sekali rasa lauk ini!", arti_en: "This dish tastes delicious!" },
  { daerah: "Minang", topik: "hati-hati di jalan", asli: "Elok-elok di jalan yo!", baca: "EH-lok EH-lok dee JAH-lan yo", arti_id: "Hati-hati di jalan ya!", arti_en: "Take care on the road!" },
  { daerah: "Minang", topik: "tolong bantu", asli: "Bisa tolong bantu ambo sabanta?", baca: "BEE-sah TO-long BAHN-too AHM-bo sah-BAHN-tah", arti_id: "Bisa tolong bantu saya sebentar?", arti_en: "Could you help me for a moment?" },
  { daerah: "Minang", topik: "sampai jumpa lagi ketemu", asli: "Basuo wak baliak yo!", baca: "bah-SOO-oh wahk BAH-lee-ak yo", arti_id: "Sampai ketemu lagi ya!", arti_en: "See you again soon!" },
  { daerah: "Minang", topik: "jangan pedas tidak pedas", asli: "Jan padeh-padeh bana yo!", baca: "jahn PAH-deh PAH-deh BAH-nah yo", arti_id: "Jangan pedas-pedas sekali ya!", arti_en: "Not too spicy, please!" },
  { daerah: "Minang", topik: "boleh kurang tawar harga murah", asli: "Bisa kurang saketek haragonyo?", baca: "BEE-sah KOO-rahng sah-KEH-tek hah-rah-GO-nyo", arti_id: "Bisa kurang sedikit harganya?", arti_en: "Can you lower the price a bit?" },
  { daerah: "Minang", topik: "di mana toilet kamar mandi wc", asli: "Dima kamar mandi disiko?", baca: "dee-MAH KAH-mar MAHN-dee dee-SEE-ko", arti_id: "Di mana kamar mandi di sini?", arti_en: "Where is the restroom here?" },
  { daerah: "Minang", topik: "tidak mengerti kurang paham", asli: "Maaf, ambo indak mangarati.", baca: "MAH-ahf AHM-bo EEN-dahk mah-ngah-RAH-tee", arti_id: "Maaf, saya tidak mengerti.", arti_en: "Sorry, I don't understand." },
  { daerah: "Minang", topik: "siapa namamu kenalan", asli: "Sia namo sanak?", baca: "SEE-ah NAH-mo SAH-nahk", arti_id: "Siapa nama kamu?", arti_en: "What is your name?" },
  { daerah: "Minang", topik: "dari mana asalmu", asli: "Dari ma asa sanak?", baca: "DAH-ree mah AH-sah SAH-nahk", arti_id: "Dari mana asal kamu?", arti_en: "Where are you from?" },
  { daerah: "Minang", topik: "tidak apa-apa santai saja", asli: "Indak baa doh, santai se.", baca: "EEN-dahk BAH-ah doh SAHN-tai seh", arti_id: "Tidak apa-apa kok, santai saja.", arti_en: "No worries, just take it easy." },
  { daerah: "Minang", topik: "lapar sekali haus", asli: "Lapar bana paruik ambo!", baca: "LAH-par BAH-nah pah-ROO-eek AHM-bo", arti_id: "Lapar sekali perut saya!", arti_en: "My stomach is starving!" },
  { daerah: "Minang", topik: "belok kiri arah jalan", asli: "Belok kida di muko tu yo!", baca: "BEH-lok KEE-dah dee MOO-ko too yo", arti_id: "Belok kiri di depan situ ya!", arti_en: "Turn left right up ahead!" },
  { daerah: "Minang", topik: "selamat pagi", asli: "Salamaik pagi, sanak!", baca: "sah-LAH-maik PAH-gee SAH-nahk", arti_id: "Selamat pagi, kawan!", arti_en: "Good morning, friend!" },
  { daerah: "Minang", topik: "pesan ini mau beli order", asli: "Ambo nio pasan nan iko ciek.", baca: "AHM-bo NEE-o PAH-sahn nahn EE-ko CHEE-ek", arti_id: "Saya mau pesan yang ini satu.", arti_en: "I would like to order one of these." },
  { daerah: "Minang", topik: "bayar di mana kasir", asli: "Dima tampek mambayianyo?", baca: "dee-MAH TAHM-pek mahm-bah-YEE-ah-nyo", arti_id: "Di mana tempat bayarnya?", arti_en: "Where do I pay for this?" },
  { daerah: "Minang", topik: "minta air putih minum", asli: "Bisa mintak aia putiah angek?", baca: "BEE-sah MEEN-tahk AH-ee-ah POO-tee-ah AH-ngek", arti_id: "Bisa minta air putih hangat?", arti_en: "Could I get some warm water?" },
  { daerah: "Minang", topik: "tunggu sebentar sabar", asli: "Tunggu sabanta yo, jan kama-kama.", baca: "TOONG-goo sah-BAHN-tah yo jahn KAH-mah KAH-mah", arti_id: "Tunggu sebentar ya, jangan ke mana-mana.", arti_en: "Wait a moment, don't go anywhere." },
  { daerah: "Minang", topik: "ngopi nongkrong yuk ajak", asli: "Mari wak mangopi dulu!", baca: "MAH-ree wahk mah-NGO-pee DOO-loo", arti_id: "Ayo kita ngopi dulu!", arti_en: "Let's grab some coffee first!" },
  { daerah: "Minang", topik: "panas sekali cuaca terik", asli: "Paneh bana ari kini ko!", baca: "PAH-neh BAH-nah AH-ree KEE-nee ko", arti_id: "Panas sekali hari ini!", arti_en: "It is super hot today!" },
  { daerah: "Minang", topik: "bagus keren cantik indah", asli: "Rancak bana iko mah!", baca: "RAHN-chahk BAH-nah EE-ko mah", arti_id: "Bagus sekali ini!", arti_en: "This looks amazing!" },
  { daerah: "Minang", topik: "pamit pulang sudah malam", asli: "Lah malam, ambo pamit pulang dulu yo.", baca: "lah MAH-lahm AHM-bo PAH-meet POO-lahng DOO-loo yo", arti_id: "Sudah malam, saya pamit pulang dulu ya.", arti_en: "It's getting late, I'll head home now." },
  { daerah: "Minang", topik: "kabari kalau sudah sampai", asli: "Jan lupo kabari kalau lah tibo yo!", baca: "jahn LOO-po kah-BAH-ree KAH-low lah TEE-bo yo", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to text when you arrive!" },
  { daerah: "Minang", topik: "senang kenalan bertemu", asli: "Sanang bana dapek bakawan jo sanak!", baca: "SAH-nahng BAH-nah DAH-pek bah-KAH-wahn jo SAH-nahk", arti_id: "Senang sekali bisa berteman denganmu!", arti_en: "So happy to meet and be friends with you!" },
  { daerah: "Bali", topik: "terima kasih", asli: "Matur suksma pisan!", baca: "mah-TOOR SUKS-mah PEE-sahn", arti_id: "Terima kasih banyak sekali!", arti_en: "Thank you very much!" },
  { daerah: "Bali", topik: "apa kabar", asli: "Kenken kabare?", baca: "KEN-ken kah-BAH-ray", arti_id: "Bagaimana kabarnya?", arti_en: "How is it going?" },
  { daerah: "Bali", topik: "permisi numpang lewat", asli: "Ampura, tiang ngelintang dumun.", baca: "ahm-POO-rah TEE-ahng ngeh-LEEN-tahng DOO-moon", arti_id: "Maaf, saya permisi lewat dulu.", arti_en: "Excuse me, let me pass through." },
  { daerah: "Bali", topik: "berapa harganya", asli: "Kuda aji niki?", baca: "KOO-dah AH-jee NEE-kee", arti_id: "Berapa harga barang ini?", arti_en: "How much does this cost?" },
  { daerah: "Bali", topik: "sudah makan belum", asli: "Suba madaar apa konden?", baca: "SOO-bah mah-DAH-ar AH-pah KON-den", arti_id: "Sudah makan atau belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Bali", topik: "mau pergi ke mana", asli: "Lakar kija ne?", baca: "LAH-kar KEE-jah neh", arti_id: "Mau pergi ke mana ini?", arti_en: "Where are you going?" },
  { daerah: "Bali", topik: "enak sekali sedap", asli: "Jaen pesan ajengane niki!", baca: "JAH-en PEH-sahn ah-jeng-AH-neh NEE-kee", arti_id: "Enak sekali makanan ini!", arti_en: "This food is super tasty!" },
  { daerah: "Bali", topik: "hati-hati di jalan", asli: "Adeng-adeng di jalan nah!", baca: "AH-deng AH-deng dee JAH-lan nah", arti_id: "Pelan-pelan dan hati-hati di jalan ya!", arti_en: "Be careful on the way!" },
  { daerah: "Bali", topik: "tolong bantu", asli: "Dados tulungin tiang ajebos?", baca: "DAH-dos too-LOO-ngeen TEE-ahng ah-JEH-bos", arti_id: "Boleh tolong bantu saya sebentar?", arti_en: "Can you give me a quick hand?" },
  { daerah: "Bali", topik: "sampai jumpa lagi ketemu", asli: "Ketemu buin manian nah!", baca: "keh-TEH-moo BOO-een mah-NEE-ahn nah", arti_id: "Ketemu lagi nanti ya!", arti_en: "See you again later!" },
  { daerah: "Bali", topik: "jangan pedas tidak pedas", asli: "Sampunang lalah-lalah nah!", baca: "sahm-POO-nahng LAH-lah LAH-lah nah", arti_id: "Jangan pedas-pedas ya!", arti_en: "Please don't make it too spicy!" },
  { daerah: "Bali", topik: "boleh kurang tawar harga murah", asli: "Dados kirangin malih akidik?", baca: "DAH-dos kee-RAH-ngeen MAH-leeh ah-KEE-deek", arti_id: "Boleh dikurangi lagi sedikit harganya?", arti_en: "Could you lower the price a little?" },
  { daerah: "Bali", topik: "di mana toilet kamar mandi wc", asli: "Ring dija wenten kamar mandi?", baca: "reeng DEE-jah WEN-ten KAH-mar MAHN-dee", arti_id: "Di sebelah mana ada kamar mandi?", arti_en: "Where can I find the restroom?" },
  { daerah: "Bali", topik: "tidak mengerti kurang paham", asli: "Ampura, tiang ten ngerti.", baca: "ahm-POO-rah TEE-ahng ten NGER-tee", arti_id: "Maaf, saya tidak mengerti.", arti_en: "Sorry, I don't understand." },
  { daerah: "Bali", topik: "siapa namamu kenalan", asli: "Sira pesengan ragane?", baca: "SEE-rah peh-SENG-ahn rah-GAH-neh", arti_id: "Siapa nama Anda?", arti_en: "What is your name?" },
  { daerah: "Bali", topik: "dari mana asalmu", asli: "Saking dija ragane?", baca: "SAH-keeng DEE-jah rah-GAH-neh", arti_id: "Dari mana asal Anda?", arti_en: "Where do you come from?" },
  { daerah: "Bali", topik: "tidak apa-apa santai saja", asli: "Ten kenapi, santai manten.", baca: "ten keh-NAH-pee SAHN-tai MAHN-ten", arti_id: "Tidak apa-apa, santai saja.", arti_en: "It's okay, no problem at all." },
  { daerah: "Bali", topik: "lapar sekali haus", asli: "Seduk pesan basang tiange!", baca: "SEH-dook PEH-sahn BAH-sahng tee-AH-ngeh", arti_id: "Lapar sekali perut saya!", arti_en: "I'm really hungry!" },
  { daerah: "Bali", topik: "belok kiri arah jalan", asli: "Belok kebot ring ajeng nah!", baca: "BEH-lok KEH-bot reeng AH-jeng nah", arti_id: "Belok kiri di depan ya!", arti_en: "Turn left up ahead!" },
  { daerah: "Bali", topik: "selamat pagi", asli: "Rahajeng semeng!", baca: "rah-HAH-jeng SEH-meng", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Bali", topik: "pesan ini mau beli order", asli: "Tiang mesen sane niki siki.", baca: "TEE-ahng MEH-sen SAH-neh NEE-kee SEE-kee", arti_id: "Saya pesan yang ini satu.", arti_en: "I'd like to order one of these." },
  { daerah: "Bali", topik: "bayar di mana kasir", asli: "Ring dija tiang mayah niki?", baca: "reeng DEE-jah TEE-ahng MAH-yah NEE-kee", arti_id: "Di sebelah mana saya bayar ini?", arti_en: "Where should I pay for this?" },
  { daerah: "Bali", topik: "minta air putih minum", asli: "Dados tiang nunas yeh putih?", baca: "DAH-dos TEE-ahng NOO-nahs yeh POO-teeh", arti_id: "Boleh saya minta air putih?", arti_en: "May I have some plain water?" },
  { daerah: "Bali", topik: "tunggu sebentar sabar", asli: "Antosang ajebos nah, sampunang kija-kija.", baca: "ahn-TO-sahng ah-JEH-bos nah sahm-POO-nahng KEE-jah KEE-jah", arti_id: "Tunggu sebentar ya, jangan ke mana-mana.", arti_en: "Please wait a bit, stay right here." },
  { daerah: "Bali", topik: "ngopi nongkrong yuk ajak", asli: "Mai iraga ngopi dumun!", baca: "MAI ee-RAH-gah NGO-pee DOO-moon", arti_id: "Ayo kita ngopi dulu!", arti_en: "Come on, let's get coffee first!" },
  { daerah: "Bali", topik: "panas sekali cuaca terik", asli: "Panes pesan gumi ne jani!", baca: "PAH-nes PEH-sahn GOO-mee neh JAH-nee", arti_id: "Panas sekali cuacanya hari ini!", arti_en: "The weather is scorching today!" },
  { daerah: "Bali", topik: "bagus keren cantik indah", asli: "Becik pesan niki!", baca: "BEH-cheek PEH-sahn NEE-kee", arti_id: "Bagus sekali ini!", arti_en: "This is really nice!" },
  { daerah: "Bali", topik: "pamit pulang sudah malam", asli: "Suba peteng, tiang pamit budal dumun nah.", baca: "SOO-bah PEH-teng TEE-ahng PAH-meet BOO-dahl DOO-moon nah", arti_id: "Sudah malam, saya pamit pulang dulu ya.", arti_en: "It's night already, I'll head home first." },
  { daerah: "Bali", topik: "kabari kalau sudah sampai", asli: "Sampunang lali ngabarin yen suba teked nah!", baca: "sahm-POO-nahng LAH-lee ngah-BAH-reen yen SOO-bah TEH-ked nah", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to let me know once you arrive!" },
  { daerah: "Bali", topik: "senang kenalan bertemu", asli: "Liang pesan keneh tiange kenal sareng ragane!", baca: "LEE-ahng PEH-sahn KEH-neh tee-AH-ngeh KEH-nahl SAH-reng rah-GAH-neh", arti_id: "Senang sekali hati saya bisa kenal dengan Anda!", arti_en: "I'm really glad to meet you!" },
  { daerah: "Sunda", topik: "terima kasih", asli: "Hatur nuhun pisan!", baca: "HAH-toor NOO-hoon PEE-sahn", arti_id: "Terima kasih banyak sekali!", arti_en: "Thank you very much!" },
  { daerah: "Sunda", topik: "apa kabar", asli: "Kumaha damang?", baca: "koo-MAH-hah DAH-mahng", arti_id: "Bagaimana kabarnya, sehat?", arti_en: "How are you doing?" },
  { daerah: "Sunda", topik: "permisi numpang lewat", asli: "Punten, ngiring ngalangkung.", baca: "POON-ten NGEE-reeng ngah-LAHNG-koong", arti_id: "Permisi, numpang lewat.", arti_en: "Excuse me, passing through." },
  { daerah: "Sunda", topik: "berapa harganya", asli: "Sabaraha hargana ieu téh?", baca: "sah-bah-RAH-hah har-GAH-nah EE-yuh teh", arti_id: "Berapa harganya ini?", arti_en: "How much is this?" },
  { daerah: "Sunda", topik: "sudah makan belum", asli: "Tos tuang teu acan?", baca: "tos TOO-ahng tuh AH-chahn", arti_id: "Sudah makan belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Sunda", topik: "mau pergi ke mana", asli: "Badé angkat ka mana?", baca: "BAH-day AHNG-kaht kah MAH-nah", arti_id: "Mau pergi ke mana?", arti_en: "Where are you off to?" },
  { daerah: "Sunda", topik: "enak sekali sedap", asli: "Raoseun pisan tuangeunana!", baca: "rah-O-suhn PEE-sahn too-ahng-UH-nah-nah", arti_id: "Enak sekali makanannya!", arti_en: "The food is really delicious!" },
  { daerah: "Sunda", topik: "hati-hati di jalan", asli: "Ati-ati di jalanna nya!", baca: "AH-tee AH-tee dee jah-LAHN-nah nyah", arti_id: "Hati-hati di jalannya ya!", arti_en: "Safe travels on the road!" },
  { daerah: "Sunda", topik: "tolong bantu", asli: "Tiasa pangbantosan abdi sakedap?", baca: "tee-AH-sah pahng-bahn-TO-sahn AHB-dee sah-KEH-dahp", arti_id: "Bisa tolong bantu saya sebentar?", arti_en: "Could you help me out for a second?" },
  { daerah: "Sunda", topik: "sampai jumpa lagi ketemu", asli: "Pendak deui engké nya!", baca: "PEN-dahk DUH-ee ENG-kay nyah", arti_id: "Ketemu lagi nanti ya!", arti_en: "See you again soon!" },
  { daerah: "Sunda", topik: "jangan pedas tidak pedas", asli: "Ulah lada-lada teuing nya!", baca: "OO-lah LAH-dah LAH-dah TUH-eeng nyah", arti_id: "Jangan terlalu pedas ya!", arti_en: "Not too spicy, please!" },
  { daerah: "Sunda", topik: "boleh kurang tawar harga murah", asli: "Tiasa kirang sakedik hargana?", baca: "tee-AH-sah KEE-rahng sah-KEH-deek har-GAH-nah", arti_id: "Bisa kurang sedikit harganya?", arti_en: "Can it be a little cheaper?" },
  { daerah: "Sunda", topik: "di mana toilet kamar mandi wc", asli: "Di mana jamban atanapi toilet?", baca: "dee MAH-nah JAHM-bahn ah-tah-NAH-pee TOY-let", arti_id: "Di mana kamar mandi atau toilet?", arti_en: "Where is the bathroom?" },
  { daerah: "Sunda", topik: "tidak mengerti kurang paham", asli: "Punten, abdi kirang ngartos.", baca: "POON-ten AHB-dee KEE-rahng NGAR-tos", arti_id: "Maaf, saya kurang mengerti.", arti_en: "Excuse me, I don't quite understand." },
  { daerah: "Sunda", topik: "siapa namamu kenalan", asli: "Saha jenengan anjeun?", baca: "SAH-hah jeh-NENG-ahn AHN-juhn", arti_id: "Siapa nama kamu?", arti_en: "What is your name?" },
  { daerah: "Sunda", topik: "dari mana asalmu", asli: "Ti mana kawit anjeun?", baca: "tee MAH-nah KAH-weet AHN-juhn", arti_id: "Dari mana asal kamu?", arti_en: "Where are you from?" },
  { daerah: "Sunda", topik: "tidak apa-apa santai saja", asli: "Teu sawios, santai wé.", baca: "tuh sah-WEE-os SAHN-tai way", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No problem, take it easy." },
  { daerah: "Sunda", topik: "lapar sekali haus", asli: "Lapar pisan beuteung abdi!", baca: "LAH-par PEE-sahn BUH-tuhng AHB-dee", arti_id: "Lapar sekali perut saya!", arti_en: "I'm super hungry!" },
  { daerah: "Sunda", topik: "belok kiri arah jalan", asli: "Péngkol kénca di payun nya!", baca: "PENG-kol KEN-chah dee PAH-yoon nyah", arti_id: "Belok kiri di depan ya!", arti_en: "Turn left up ahead!" },
  { daerah: "Sunda", topik: "selamat pagi", asli: "Wilujeng énjing!", baca: "wee-LOO-jeng EN-jeeng", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Sunda", topik: "pesan ini mau beli order", asli: "Abdi mesen nu ieu hiji.", baca: "AHB-dee MEH-sen noo EE-yuh HEE-jee", arti_id: "Saya pesan yang ini satu.", arti_en: "I want to order one of these." },
  { daerah: "Sunda", topik: "bayar di mana kasir", asli: "Di mana mayarna nya?", baca: "dee MAH-nah mah-YAR-nah nyah", arti_id: "Di mana bayarnya ya?", arti_en: "Where do I pay?" },
  { daerah: "Sunda", topik: "minta air putih minum", asli: "Tiasa nyuhunkeun cai hérang haneut?", baca: "tee-AH-sah nyoo-HOON-kuhn CHAH-ee HAY-rahng HAH-nuht", arti_id: "Bisa minta air putih hangat?", arti_en: "Can I get some warm water?" },
  { daerah: "Sunda", topik: "tunggu sebentar sabar", asli: "Antosan sakedap nya, ulah ka mana-mana.", baca: "ahn-TO-sahn sah-KEH-dahp nyah OO-lah kah MAH-nah MAH-nah", arti_id: "Tunggu sebentar ya, jangan ke mana-mana.", arti_en: "Wait a second, don't go anywhere." },
  { daerah: "Sunda", topik: "ngopi nongkrong yuk ajak", asli: "Hayu urang ngopi heula!", baca: "HAH-yoo OO-rahng NGO-pee HUH-lah", arti_id: "Ayo kita ngopi dulu!", arti_en: "Let's grab a coffee first!" },
  { daerah: "Sunda", topik: "panas sekali cuaca terik", asli: "Panas pisan dinten ieu téh!", baca: "PAH-nahs PEE-sahn DEEN-ten EE-yuh teh", arti_id: "Panas sekali hari ini!", arti_en: "It's so hot today!" },
  { daerah: "Sunda", topik: "bagus keren cantik indah", asli: "Saé pisan ieu mah!", baca: "SAH-ay PEE-sahn EE-yuh mah", arti_id: "Bagus sekali ini!", arti_en: "This is very good!" },
  { daerah: "Sunda", topik: "pamit pulang sudah malam", asli: "Tos wengi, abdi permios wangsul heula nya.", baca: "tos WUH-ngee AHB-dee per-MEE-os WAHNG-sool HUH-lah nyah", arti_id: "Sudah malam, saya permisi pulang dulu ya.", arti_en: "It's late, I'll excuse myself to go home." },
  { daerah: "Sunda", topik: "kabari kalau sudah sampai", asli: "Ulah hilap ngabaran upami tos dugi nya!", baca: "OO-lah HEE-lahp ngah-BAH-rahn oo-PAH-mee tos DOO-gee nyah", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to message when you get there!" },
  { daerah: "Sunda", topik: "senang kenalan bertemu", asli: "Bingah pisan tiasa wanoh sareng anjeun!", baca: "BEE-ngah PEE-sahn tee-AH-sah WAH-noh SAH-reng AHN-juhn", arti_id: "Senang sekali bisa kenalan dengan kamu!", arti_en: "So happy to get to know you!" },
  { daerah: "Bugis", topik: "terima kasih", asli: "Tarima kasi maega!", baca: "tah-REE-mah KAH-see mah-EH-gah", arti_id: "Terima kasih banyak!", arti_en: "Thank you very much!" },
  { daerah: "Bugis", topik: "apa kabar", asli: "Aga kareba?", baca: "AH-gah kah-RAY-bah", arti_id: "Apa kabar?", arti_en: "What's the news / How are you?" },
  { daerah: "Bugis", topik: "permisi numpang lewat", asli: "Tabe', lao riolo.", baca: "TAH-beh LAH-oh ree-O-lo", arti_id: "Permisi, numpang lewat duluan.", arti_en: "Excuse me, coming through." },
  { daerah: "Bugis", topik: "berapa harganya", asli: "Siaga ellinna iye?", baca: "see-AH-gah el-LEEN-nah EE-yeh", arti_id: "Berapa harganya ini?", arti_en: "How much is this?" },
  { daerah: "Bugis", topik: "sudah makan belum", asli: "Purani manre iyaré'ga dé'pa?", baca: "poo-RAH-nee MAHN-reh ee-yah-RAY-gah DEH-pah", arti_id: "Sudah makan atau belum?", arti_en: "Have you eaten or not yet?" },
  { daerah: "Bugis", topik: "mau pergi ke mana", asli: "Maélo lao kega?", baca: "mah-EH-lo LAH-oh KEH-gah", arti_id: "Mau pergi ke mana?", arti_en: "Where do you want to go?" },
  { daerah: "Bugis", topik: "enak sekali sedap", asli: "Macenning ladde' iye anré!", baca: "mah-CHEN-neeng LAHD-deh EE-yeh AHN-ray", arti_id: "Enak sekali makanan ini!", arti_en: "This food is super delicious!" },
  { daerah: "Bugis", topik: "hati-hati di jalan", asli: "Maka-makai ri laleng!", baca: "MAH-kah MAH-kah-ee ree LAH-leng", arti_id: "Hati-hati di jalan!", arti_en: "Be careful on the way!" },
  { daerah: "Bugis", topik: "tolong bantu", asli: "Weddikka muwéwanga cinampe?", baca: "wed-DEEK-kah moo-WEH-wahng-ah chee-NAHM-peh", arti_id: "Bisa tolong bantu saya sebentar?", arti_en: "Can you help me briefly?" },
  { daerah: "Bugis", topik: "sampai jumpa lagi ketemu", asli: "Siruntu' paimeng!", baca: "see-ROON-too pah-EE-meng", arti_id: "Sampai ketemu lagi!", arti_en: "See you again!" },
  { daerah: "Bugis", topik: "jangan pedas tidak pedas", asli: "Aja' mapedde' ladde'!", baca: "AH-jah mah-PED-deh LAHD-deh", arti_id: "Jangan terlalu pedas!", arti_en: "Don't make it too spicy!" },
  { daerah: "Bugis", topik: "boleh kurang tawar harga murah", asli: "Weddikka dikurangi cedde' ellinna?", baca: "wed-DEEK-kah dee-koo-RAH-ngee CHED-deh el-LEEN-nah", arti_id: "Boleh dikurangi sedikit harganya?", arti_en: "Can you reduce the price a bit?" },
  { daerah: "Bugis", topik: "di mana toilet kamar mandi wc", asli: "Kega monro kamar mandie?", baca: "KEH-gah MON-ro KAH-mar mahn-DEE-eh", arti_id: "Di mana letak kamar mandinya?", arti_en: "Where is the bathroom located?" },
  { daerah: "Bugis", topik: "tidak mengerti kurang paham", asli: "Addampengengnga, dé' upahang.", baca: "ahd-dahm-PENG-eng-ngah DEH oo-PAH-hahng", arti_id: "Maafkan saya, saya tidak paham.", arti_en: "Excuse me, I don't understand." },
  { daerah: "Bugis", topik: "siapa namamu kenalan", asli: "Niga asemmu?", baca: "NEE-gah ah-SEM-moo", arti_id: "Siapa namamu?", arti_en: "What is your name?" },
  { daerah: "Bugis", topik: "dari mana asalmu", asli: "Polé kega asengmu?", baca: "po-LAY KEH-gah ah-SENG-moo", arti_id: "Dari mana asalmu?", arti_en: "Where are you from?" },
  { daerah: "Bugis", topik: "tidak apa-apa santai saja", asli: "Dé' magaga, santai bawang.", baca: "DEH mah-GAH-gah SAHN-tai BAH-wahng", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No worries, just relax." },
  { daerah: "Bugis", topik: "lapar sekali haus", asli: "Malupu ladde'na!", baca: "mah-LOO-poo LAHD-deh-nah", arti_id: "Saya lapar sekali!", arti_en: "I am really hungry!" },
  { daerah: "Bugis", topik: "belok kiri arah jalan", asli: "Belo' kairi ri olo!", baca: "BEH-lo kah-EE-ree ree O-lo", arti_id: "Belok kiri di depan!", arti_en: "Turn left ahead!" },
  { daerah: "Bugis", topik: "selamat pagi", asli: "Salama' élé!", baca: "sah-LAH-mah EH-lay", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Bugis", topik: "pesan ini mau beli order", asli: "Maéloka' mappeseng iyaé séddi.", baca: "mah-EH-lo-kah mahp-PEH-seng ee-YAH-eh SED-dee", arti_id: "Saya mau pesan yang ini satu.", arti_en: "I'd like to order one of these." },
  { daerah: "Bugis", topik: "bayar di mana kasir", asli: "Kega monro tawajja'na?", baca: "KEH-gah MON-ro tah-WAHJ-jah-nah", arti_id: "Di mana tempat bayarnya?", arti_en: "Where is the payment counter?" },
  { daerah: "Bugis", topik: "minta air putih minum", asli: "Weddikka méllau uwai mapella?", baca: "wed-DEEK-kah MEL-low oo-WAI mah-PEL-lah", arti_id: "Boleh minta air putih hangat?", arti_en: "May I ask for some warm water?" },
  { daerah: "Bugis", topik: "tunggu sebentar sabar", asli: "Tajengnga' cinampe' deh, aja' mulao kega-kega.", baca: "tah-JENG-ngah chee-NAHM-peh deh AH-jah moo-LAH-oh KEH-gah KEH-gah", arti_id: "Tunggu saya sebentar ya, jangan ke mana-mana.", arti_en: "Wait for me a bit, don't go anywhere." },
  { daerah: "Bugis", topik: "ngopi nongkrong yuk ajak", asli: "Laoni mai mangopi riolo!", baca: "LAH-o-nee MAI mah-NGO-pee ree-O-lo", arti_id: "Ayo mari kita ngopi dulu!", arti_en: "Come on, let's have coffee first!" },
  { daerah: "Bugis", topik: "panas sekali cuaca terik", asli: "Mapella ladde' essoewe!", baca: "mah-PEL-lah LAHD-deh es-SO-eh-weh", arti_id: "Panas sekali hari ini!", arti_en: "Today is really hot!" },
  { daerah: "Bugis", topik: "bagus keren cantik indah", asli: "Makessing ladde' iyaé!", baca: "mah-KES-seeng LAHD-deh ee-YAH-eh", arti_id: "Bagus sekali ini!", arti_en: "This is super nice!" },
  { daerah: "Bugis", topik: "pamit pulang sudah malam", asli: "Wennini, pammopporangnga' lisu riolo deh.", baca: "wen-NEE-nee pahm-mop-po-RAHNG-ngah LEE-soo ree-O-lo deh", arti_id: "Sudah malam, permisi saya pulang dulu ya.", arti_en: "It's night already, excuse me while I head home." },
  { daerah: "Bugis", topik: "kabari kalau sudah sampai", asli: "Aja' muallupai mabbéré karéba rékko lettu'no!", baca: "AH-jah moo-ahl-LOO-pai mahb-BEH-ray kah-RAY-bah REK-ko LET-too-no", arti_id: "Jangan lupa kasih kabar kalau sudah sampai!", arti_en: "Don't forget to send word once you arrive!" },
  { daerah: "Bugis", topik: "senang kenalan bertemu", asli: "Masennang ladde' atikku sita sibawa iko!", baca: "mah-SEN-nahng LAHD-deh ah-TEEK-koo SEE-tah see-BAH-wah EE-ko", arti_id: "Senang sekali hatiku bertemu denganmu!", arti_en: "My heart is very glad to meet you!" },
  { daerah: "Jawa", topik: "terima kasih", asli: "Matur nuwun sanget!", baca: "mah-TOOR NOO-woon SAH-nget", arti_id: "Terima kasih banyak sekali!", arti_en: "Thank you very much!" },
  { daerah: "Jawa", topik: "apa kabar", asli: "Piye kabare, rek?", baca: "pee-YEH kah-BAH-ray rek", arti_id: "Gimana kabarnya, kawan?", arti_en: "How are you doing, friend?" },
  { daerah: "Jawa", topik: "permisi numpang lewat", asli: "Nuwun sewu, ndherek langkung.", baca: "NOO-woon SEH-woo NDEH-rek LAHNG-koong", arti_id: "Permisi, numpang lewat.", arti_en: "Excuse me, pardon me passing by." },
  { daerah: "Jawa", topik: "berapa harganya", asli: "Pinten regine niki?", baca: "PEEN-ten reh-GEE-neh NEE-kee", arti_id: "Berapa harganya ini?", arti_en: "How much is this?" },
  { daerah: "Jawa", topik: "sudah makan belum", asli: "Sampun dhahar napa dereng?", baca: "SAHM-poon DAH-har NAH-poh DEH-reng", arti_id: "Sudah makan apa belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Jawa", topik: "mau pergi ke mana", asli: "Ajeng tindak pundi?", baca: "AH-jeng TEEN-dahk POON-dee", arti_id: "Mau pergi ke mana?", arti_en: "Where are you going?" },
  { daerah: "Jawa", topik: "enak sekali sedap", asli: "Eco sanget dhaharanipun!", baca: "EH-choh SAH-nget dah-hah-rah-nee-POON", arti_id: "Enak sekali makanannya!", arti_en: "This meal is really delicious!" },
  { daerah: "Jawa", topik: "hati-hati di jalan", asli: "Ngatos-atos wonten margi nggih!", baca: "ngah-TOS AH-tos WON-ten MAR-gee nggeeh", arti_id: "Hati-hati di jalan ya!", arti_en: "Be careful on the road!" },
  { daerah: "Jawa", topik: "tolong bantu", asli: "Saged nyuwun tulung sekedhap?", baca: "SAH-ged NYOO-woon TOO-loong seh-KEH-dahp", arti_id: "Bisa minta tolong sebentar?", arti_en: "May I ask for your help a moment?" },
  { daerah: "Jawa", topik: "sampai jumpa lagi ketemu", asli: "Kepanggih malih nggih!", baca: "keh-PAHNG-geeh MAH-leeh nggeeh", arti_id: "Sampai ketemu lagi ya!", arti_en: "See you again!" },
  { daerah: "Jawa", topik: "jangan pedas tidak pedas", asli: "Ampun pedhes-pedhes nggih!", baca: "AHM-poon PEH-des PEH-des nggeeh", arti_id: "Jangan pedas-pedas ya!", arti_en: "Not too spicy, please!" },
  { daerah: "Jawa", topik: "boleh kurang tawar harga murah", asli: "Saged kirang sekedhik regine?", baca: "SAH-ged KEE-rahng seh-KEH-deek reh-GEE-neh", arti_id: "Bisa kurang sedikit harganya?", arti_en: "Can the price be lowered a bit?" },
  { daerah: "Jawa", topik: "di mana toilet kamar mandi wc", asli: "Wonten pundi kamar mandinipun?", baca: "WON-ten POON-dee KAH-mar mahn-dee-nee-POON", arti_id: "Di sebelah mana kamar mandinya?", arti_en: "Where is the bathroom?" },
  { daerah: "Jawa", topik: "tidak mengerti kurang paham", asli: "Nyuwun pangapunten, kula mboten ngertos.", baca: "NYOO-woon pah-ngah-POON-ten KOO-lo MBO-ten NGER-tos", arti_id: "Mohon maaf, saya tidak mengerti.", arti_en: "I'm sorry, I don't understand." },
  { daerah: "Jawa", topik: "siapa namamu kenalan", asli: "Sinten asmanipun panjenengan?", baca: "SEEN-ten ahs-mah-nee-POON pahn-jeh-NENG-ahn", arti_id: "Siapa nama Anda?", arti_en: "What is your name?" },
  { daerah: "Jawa", topik: "dari mana asalmu", asli: "Saking pundi asalipun?", baca: "SAH-keeng POON-dee ah-sah-lee-POON", arti_id: "Dari mana asalnya?", arti_en: "Where are you from?" },
  { daerah: "Jawa", topik: "tidak apa-apa santai saja", asli: "Mboten menapa-menapa, santai mawon.", baca: "MBO-ten meh-NAH-poh meh-NAH-poh SAHN-tai MAH-won", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No problem at all, just relax." },
  { daerah: "Jawa", topik: "lapar sekali haus", asli: "Kula luwe sanget!", baca: "KOO-lo LOO-way SAH-nget", arti_id: "Saya lapar sekali!", arti_en: "I'm very hungry!" },
  { daerah: "Jawa", topik: "belok kiri arah jalan", asli: "Belok ngiwa wonten ngajeng nggih!", baca: "BEH-lok NGEE-woh WON-ten NGAH-jeng nggeeh", arti_id: "Belok kiri di depan ya!", arti_en: "Turn left ahead!" },
  { daerah: "Jawa", topik: "selamat pagi", asli: "Sugeng enjang!", baca: "SOO-geng EN-jahng", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Jawa", topik: "pesan ini mau beli order", asli: "Kula pesen ingkang niki setunggal.", baca: "KOO-lo PEH-sen EENG-kahng NEE-kee seh-TOONG-gahl", arti_id: "Saya pesan yang ini satu.", arti_en: "I'd like to order one of these." },
  { daerah: "Jawa", topik: "bayar di mana kasir", asli: "Mbayaripun wonten pundi nggih?", baca: "mbah-yah-ree-POON WON-ten POON-dee nggeeh", arti_id: "Bayarnya di sebelah mana ya?", arti_en: "Where do I pay for this?" },
  { daerah: "Jawa", topik: "minta air putih minum", asli: "Saged nyuwun toya pethak anget?", baca: "SAH-ged NYOO-woon TO-yo PEH-tahk AH-nget", arti_id: "Bisa minta air putih hangat?", arti_en: "Could I have some warm plain water?" },
  { daerah: "Jawa", topik: "tunggu sebentar sabar", asli: "Entosi sekedhap nggih, ampun tindak pundi-pundi.", baca: "en-TO-see seh-KEH-dahp nggeeh AHM-poon TEEN-dahk POON-dee POON-dee", arti_id: "Tunggu sebentar ya, jangan pergi ke mana-mana.", arti_en: "Please wait a moment, don't go anywhere." },
  { daerah: "Jawa", topik: "ngopi nongkrong yuk ajak", asli: "Mangga ngopi rumiyin!", baca: "MAHNG-go NGO-pee roo-MEE-yeen", arti_id: "Mari ngopi dulu!", arti_en: "Let's grab some coffee first!" },
  { daerah: "Jawa", topik: "panas sekali cuaca terik", asli: "Dinten niki benter sanget!", baca: "DEEN-ten NEE-kee BEN-ter SAH-nget", arti_id: "Hari ini panas sekali!", arti_en: "It's super hot today!" },
  { daerah: "Jawa", topik: "bagus keren cantik indah", asli: "Sae sanget niki!", baca: "SAH-eh SAH-nget NEE-kee", arti_id: "Bagus sekali ini!", arti_en: "This is really great!" },
  { daerah: "Jawa", topik: "pamit pulang sudah malam", asli: "Sampun dalu, kula nyuwun pamit wangsul rumiyin.", baca: "SAHM-poon DAH-loo KOO-lo NYOO-woon PAH-meet WAHNG-sool roo-MEE-yeen", arti_id: "Sudah malam, saya mohon pamit pulang dulu.", arti_en: "It's late, I'll ask permission to head home now." },
  { daerah: "Jawa", topik: "kabari kalau sudah sampai", asli: "Ampun kesupen ngabari menawi sampun dugi nggih!", baca: "AHM-poon keh-SOO-pen ngah-BAH-ree meh-NAH-wee SAHM-poon DOO-gee nggeeh", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to let me know when you arrive!" },
  { daerah: "Jawa", topik: "senang kenalan bertemu", asli: "Remen sanget saged tepang kalih panjenengan!", baca: "REH-men SAH-nget SAH-ged TEH-pahng KAH-leeh pahn-jeh-NENG-ahn", arti_id: "Senang sekali bisa berkenalan dengan Anda!", arti_en: "Very pleased to get to know you!" },
  { daerah: "Batak", topik: "terima kasih", asli: "Mauliate godang ma di hamu!", baca: "mow-lee-AH-teh GO-dahng mah dee HAH-moo", arti_id: "Terima kasih banyak untukmu!", arti_en: "Thank you very much!" },
  { daerah: "Batak", topik: "apa kabar", asli: "Beha do baritam?", baca: "BEH-hah do bah-REE-tahm", arti_id: "Bagaimana kabarmu?", arti_en: "How are you doing?" },
  { daerah: "Batak", topik: "permisi numpang lewat", asli: "Santabi, mamolus jolo au.", baca: "sahn-TAH-bee mah-MO-loos JO-lo ow", arti_id: "Permisi, saya numpang lewat dulu.", arti_en: "Excuse me, let me pass through." },
  { daerah: "Batak", topik: "berapa harganya", asli: "Sadia argana on?", baca: "sah-DEE-ah ar-GAH-nah on", arti_id: "Berapa harganya ini?", arti_en: "How much does this cost?" },
  { daerah: "Batak", topik: "sudah makan belum", asli: "Nunga mangan ho manang daong?", baca: "NOO-ngah MAH-ngahn ho MAH-nahng DAH-ong", arti_id: "Sudah makan kamu atau belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Batak", topik: "mau pergi ke mana", asli: "Naeng lao tudia ho?", baca: "NAH-eng LAH-oh too-DEE-ah ho", arti_id: "Mau pergi ke mana kamu?", arti_en: "Where are you going?" },
  { daerah: "Batak", topik: "enak sekali sedap", asli: "Tabo hian do sipanganon on!", baca: "TAH-bo HEE-ahn do see-pah-NGAH-non on", arti_id: "Enak sekali makanan ini!", arti_en: "This food is super tasty!" },
  { daerah: "Batak", topik: "hati-hati di jalan", asli: "Manat-manat di dalan da!", baca: "MAH-naht MAH-naht dee DAH-lahn dah", arti_id: "Hati-hati di jalan ya!", arti_en: "Take care on the road!" },
  { daerah: "Batak", topik: "tolong bantu", asli: "Boi do urupanmu au satongkin?", baca: "BO-ee do oo-ROO-pahn-moo ow sah-TONG-keen", arti_id: "Bisa bantu saya sebentar?", arti_en: "Can you help me for a bit?" },
  { daerah: "Batak", topik: "sampai jumpa lagi ketemu", asli: "Pajumpang muse hita da!", baca: "pah-JOOM-pahng MOO-seh HEE-tah dah", arti_id: "Sampai ketemu lagi kita ya!", arti_en: "See you again!" },
  { daerah: "Batak", topik: "jangan pedas tidak pedas", asli: "Unang pagodanghu pedasna da!", baca: "OO-nahng pah-go-DAHNG-hoo peh-DAHS-nah dah", arti_id: "Jangan terlalu banyak pedasnya ya!", arti_en: "Don't make it too spicy!" },
  { daerah: "Batak", topik: "boleh kurang tawar harga murah", asli: "Boi do moru otik argana?", baca: "BO-ee do MO-roo O-teek ar-GAH-nah", arti_id: "Bisa berkurang sedikit harganya?", arti_en: "Can the price go down a little?" },
  { daerah: "Batak", topik: "di mana toilet kamar mandi wc", asli: "Didia do kamar mandi dison?", baca: "dee-DEE-ah do KAH-mar MAHN-dee dee-SON", arti_id: "Di mana kamar mandi di sini?", arti_en: "Where is the bathroom here?" },
  { daerah: "Batak", topik: "tidak mengerti kurang paham", asli: "Santabi, ndang huantusi.", baca: "sahn-TAH-bee ndahng hoo-ahn-TOO-see", arti_id: "Permisi/maaf, saya tidak mengerti.", arti_en: "Sorry, I don't understand." },
  { daerah: "Batak", topik: "siapa namamu kenalan", asli: "Ise do goarmu?", baca: "EE-seh do go-AR-moo", arti_id: "Siapa namamu?", arti_en: "What is your name?" },
  { daerah: "Batak", topik: "dari mana asalmu", asli: "Sian dia do haroroanmu?", baca: "SEE-ahn DEE-ah do hah-ro-RO-ahn-moo", arti_id: "Dari mana asalmu?", arti_en: "Where do you come from?" },
  { daerah: "Batak", topik: "tidak apa-apa santai saja", asli: "Ndang pola, santai ma.", baca: "ndahng PO-lah SAHN-tai mah", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No problem, take it easy." },
  { daerah: "Batak", topik: "lapar sekali haus", asli: "Male hian do butuhangku!", baca: "MAH-leh HEE-ahn do boo-too-HAHNG-koo", arti_id: "Lapar sekali perutku!", arti_en: "My stomach is super hungry!" },
  { daerah: "Batak", topik: "belok kiri arah jalan", asli: "Belok hambirang di jolo an!", baca: "BEH-lok hahm-BEE-rahng dee JO-lo ahn", arti_id: "Belok kiri di depan sana!", arti_en: "Turn left up ahead!" },
  { daerah: "Batak", topik: "selamat pagi", asli: "Horas manogot!", baca: "HO-rahs mah-NO-got", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Batak", topik: "pesan ini mau beli order", asli: "Huorder ma na on sada.", baca: "hoo-OR-der mah nah on SAH-dah", arti_id: "Saya pesan yang ini satu.", arti_en: "I'll order one of these." },
  { daerah: "Batak", topik: "bayar di mana kasir", asli: "Didia do inganan mambayar?", baca: "dee-DEE-ah do ee-NGAH-nahn mahm-BAH-yar", arti_id: "Di mana tempat membayarnya?", arti_en: "Where is the place to pay?" },
  { daerah: "Batak", topik: "minta air putih minum", asli: "Boi do pangido aek las satongkin?", baca: "BO-ee do pah-NGEE-do AH-ek lahs sah-TONG-keen", arti_id: "Bisa minta air hangat sebentar?", arti_en: "Could I get some warm water?" },
  { daerah: "Batak", topik: "tunggu sebentar sabar", asli: "Paima satongkin da, unang lao tudia-dia.", baca: "pah-EE-mah sah-TONG-keen dah OO-nahng LAH-oh too-DEE-ah DEE-ah", arti_id: "Tunggu sebentar ya, jangan pergi ke mana-mana.", arti_en: "Wait a moment, don't go anywhere." },
  { daerah: "Batak", topik: "ngopi nongkrong yuk ajak", asli: "Beta hita mangopi jolo!", baca: "BEH-tah HEE-tah mah-NGO-pee JO-lo", arti_id: "Ayo kita ngopi dulu!", arti_en: "Come on, let's grab coffee first!" },
  { daerah: "Batak", topik: "panas sekali cuaca terik", asli: "Mohop hian ari sadari on!", baca: "MO-hop HEE-ahn AH-ree sah-DAH-ree on", arti_id: "Panas sekali hari ini!", arti_en: "It's boiling hot today!" },
  { daerah: "Batak", topik: "bagus keren cantik indah", asli: "Uli hian on!", baca: "OO-lee HEE-ahn on", arti_id: "Bagus sekali ini!", arti_en: "This is very lovely!" },
  { daerah: "Batak", topik: "pamit pulang sudah malam", asli: "Nunga borngin, pamit mulak jolo au da.", baca: "NOO-ngah BOR-ngeen PAH-meet MOO-lahk JO-lo ow dah", arti_id: "Sudah malam, saya pamit pulang dulu ya.", arti_en: "It's night already, I'll head home now." },
  { daerah: "Batak", topik: "kabari kalau sudah sampai", asli: "Unang lupa paboa molo nunga sahat ho da!", baca: "OO-nahng LOO-pah pah-BO-ah MO-lo NOO-ngah SAH-haht ho dah", arti_id: "Jangan lupa kabari kalau kamu sudah sampai ya!", arti_en: "Don't forget to tell me once you've arrived!" },
  { daerah: "Batak", topik: "senang kenalan bertemu", asli: "Las hian rohangku boi mananda ho!", baca: "lahs HEE-ahn ro-HAHNG-koo BO-ee mah-NAHN-dah ho", arti_id: "Senang sekali hatiku bisa mengenalmu!", arti_en: "My heart is so glad to know you!" },
  { daerah: "Betawi", topik: "terima kasih", asli: "Makasih banyak ye, Bang!", baca: "mah-KAH-seeh BAH-nyak yeh bahng", arti_id: "Terima kasih banyak ya, Bang!", arti_en: "Thanks a whole lot, bro!" },
  { daerah: "Betawi", topik: "apa kabar", asli: "Gimana kabar lu sekarang?", baca: "gee-MAH-nah KAH-bar loo seh-KAH-rahng", arti_id: "Bagaimana kabarmu sekarang?", arti_en: "How are you doing now?" },
  { daerah: "Betawi", topik: "permisi numpang lewat", asli: "Permisi ye, numpang lewat.", baca: "per-MEE-see yeh NOOM-pahng LEH-waht", arti_id: "Permisi ya, numpang lewat.", arti_en: "Excuse me, coming through." },
  { daerah: "Betawi", topik: "berapa harganya", asli: "Berapaan nih harganya?", baca: "beh-RAH-pah-ahn neeh har-GAH-nyah", arti_id: "Berapa harganya ini?", arti_en: "How much is this?" },
  { daerah: "Betawi", topik: "sudah makan belum", asli: "Lu udah madang belom?", baca: "loo OO-dah MAH-dahng beh-LOM", arti_id: "Kamu sudah makan belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Betawi", topik: "mau pergi ke mana", asli: "Mau cabut ke mane lu?", baca: "mow CHAH-boot keh MAH-neh loo", arti_id: "Mau pergi ke mana kamu?", arti_en: "Where are you heading off to?" },
  { daerah: "Betawi", topik: "enak sekali sedap", asli: "Sedep bener dah ni makanan!", baca: "SEH-dep BEH-ner dah nee mah-KAH-nahn", arti_id: "Enak banget makanan ini!", arti_en: "This food is seriously good!" },
  { daerah: "Betawi", topik: "hati-hati di jalan", asli: "Ati-ati di jalan ye!", baca: "AH-tee AH-tee dee JAH-lan yeh", arti_id: "Hati-hati di jalan ya!", arti_en: "Be careful on the road!" },
  { daerah: "Betawi", topik: "tolong bantu", asli: "Bisa tolongin gue bentar gak?", baca: "BEE-sah TO-lo-ngeen goo-WEH BEN-tar gahk", arti_id: "Bisa tolong bantu saya sebentar?", arti_en: "Can you help me out for a sec?" },
  { daerah: "Betawi", topik: "sampai jumpa lagi ketemu", asli: "Ketemu lagi ye kapan-kapan!", baca: "keh-TEH-moo LAH-gee yeh KAH-pahn KAH-pahn", arti_id: "Sampai ketemu lagi kapan-kapan ya!", arti_en: "Catch you again sometime!" },
  { daerah: "Betawi", topik: "jangan pedas tidak pedas", asli: "Jangan pedes-pedes ye, Bang!", baca: "JAH-ngahn PEH-des PEH-des yeh bahng", arti_id: "Jangan pedas-pedas ya, Bang!", arti_en: "Not too spicy, please!" },
  { daerah: "Betawi", topik: "boleh kurang tawar harga murah", asli: "Boleh kurang dikit gak harganya?", baca: "BO-leh KOO-rahng DEE-keet gahk har-GAH-nyah", arti_id: "Boleh kurang sedikit tidak harganya?", arti_en: "Can you knock a bit off the price?" },
  { daerah: "Betawi", topik: "di mana toilet kamar mandi wc", asli: "Di mane ye kamar mandinya?", baca: "dee MAH-neh yeh KAH-mar mahn-DEE-nyah", arti_id: "Di mana ya kamar mandinya?", arti_en: "Where is the bathroom?" },
  { daerah: "Betawi", topik: "tidak mengerti kurang paham", asli: "Maap ye, gue kagak ngarti.", baca: "MAH-ahp yeh goo-WEH KAH-gahk NGAR-tee", arti_id: "Maaf ya, saya tidak mengerti.", arti_en: "Sorry, I don't get it." },
  { daerah: "Betawi", topik: "siapa namamu kenalan", asli: "Siape name lu?", baca: "see-AH-peh NAH-meh loo", arti_id: "Siapa nama kamu?", arti_en: "What's your name?" },
  { daerah: "Betawi", topik: "dari mana asalmu", asli: "Lu asal dari mane?", baca: "loo AH-sahl DAH-ree MAH-neh", arti_id: "Kamu asal dari mana?", arti_en: "Where are you from?" },
  { daerah: "Betawi", topik: "tidak apa-apa santai saja", asli: "Kagak ngapa-ngapa, santai aje.", baca: "KAH-gahk NGAH-pah NGAH-pah SAHN-tai AH-jeh", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No worries, just chill." },
  { daerah: "Betawi", topik: "lapar sekali haus", asli: "Laper bener dah perut gue!", baca: "LAH-per BEH-ner dah peh-ROOT goo-WEH", arti_id: "Lapar banget perut saya!", arti_en: "My stomach is super hungry!" },
  { daerah: "Betawi", topik: "belok kiri arah jalan", asli: "Belok kiri di depan ye!", baca: "BEH-lok KEE-ree dee deh-PAHN yeh", arti_id: "Belok kiri di depan ya!", arti_en: "Turn left up ahead!" },
  { daerah: "Betawi", topik: "selamat pagi", asli: "Met pagi ye, semangat!", baca: "met PAH-gee yeh seh-MAH-ngaht", arti_id: "Selamat pagi ya, semangat!", arti_en: "Good morning, have a great day!" },
  { daerah: "Betawi", topik: "pesan ini mau beli order", asli: "Bang, gue pesen yang ini satu ye.", baca: "bahng goo-WEH PEH-sen yahng EE-nee SAH-too yeh", arti_id: "Bang, saya pesan yang ini satu ya.", arti_en: "Bro, I'll order one of these." },
  { daerah: "Betawi", topik: "bayar di mana kasir", asli: "Bayarnya di sebelah mane nih?", baca: "bah-YAR-nyah dee seh-BEH-lah MAH-neh neeh", arti_id: "Bayarnya di sebelah mana nih?", arti_en: "Where do I pay around here?" },
  { daerah: "Betawi", topik: "minta air putih minum", asli: "Boleh minta aer putih anget gak?", baca: "BO-leh MEEN-tah AH-er POO-teeh AH-nget gahk", arti_id: "Boleh minta air putih hangat tidak?", arti_en: "Can I get some warm plain water?" },
  { daerah: "Betawi", topik: "tunggu sebentar sabar", asli: "Tunggu bentar ye, jangan ke mane-mane.", baca: "TOONG-goo BEN-tar yeh JAH-ngahn keh MAH-neh MAH-neh", arti_id: "Tunggu sebentar ya, jangan ke mana-mana.", arti_en: "Hold on a second, don't go anywhere." },
  { daerah: "Betawi", topik: "ngopi nongkrong yuk ajak", asli: "Yok ah kite ngopi dulu!", baca: "yok ah KEE-teh NGO-pee DOO-loo", arti_id: "Ayo kita ngopi dulu!", arti_en: "Come on, let's get coffee first!" },
  { daerah: "Betawi", topik: "panas sekali cuaca terik", asli: "Panas bener dah hari ini!", baca: "PAH-nahs BEH-ner dah HAH-ree EE-nee", arti_id: "Panas banget hari ini!", arti_en: "It's seriously hot today!" },
  { daerah: "Betawi", topik: "bagus keren cantik indah", asli: "Cakep bener dah ini!", baca: "CHAH-kep BEH-ner dah EE-nee", arti_id: "Bagus banget ini!", arti_en: "This looks super cool!" },
  { daerah: "Betawi", topik: "pamit pulang sudah malam", asli: "Udah malem nih, gue pamit balik dulu ye.", baca: "OO-dah MAH-lem neeh goo-WEH PAH-meet BAH-leek DOO-loo yeh", arti_id: "Sudah malam nih, saya pamit pulang dulu ya.", arti_en: "It's late already, I'm heading home now." },
  { daerah: "Betawi", topik: "kabari kalau sudah sampai", asli: "Jangan lupa kabarin kalo udah nyampe ye!", baca: "JAH-ngahn LOO-pah kah-BAH-reen KAH-lo OO-dah NYAHM-peh yeh", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to text when you get there!" },
  { daerah: "Betawi", topik: "senang kenalan bertemu", asli: "Seneng banget dah bisa kenalan ame lu!", baca: "SEH-neng BAH-nget dah BEE-sah keh-NAH-lahn AH-meh loo", arti_id: "Senang sekali bisa kenalan sama kamu!", arti_en: "Super stoked to get to know you!" },
  { daerah: "Banjar", topik: "terima kasih", asli: "Tarima kasih banyak lah!", baca: "tah-REE-mah KAH-seeh BAH-nyak lah", arti_id: "Terima kasih banyak ya!", arti_en: "Thank you very much!" },
  { daerah: "Banjar", topik: "apa kabar", asli: "Kayapa habar pian?", baca: "kah-YAH-pah HAH-bar PEE-ahn", arti_id: "Bagaimana kabar Anda?", arti_en: "How are you doing?" },
  { daerah: "Banjar", topik: "permisi numpang lewat", asli: "Permisi, umpat lalu lah.", baca: "per-MEE-see OOM-paht LAH-loo lah", arti_id: "Permisi, numpang lewat ya.", arti_en: "Excuse me, let me pass through." },
  { daerah: "Banjar", topik: "berapa harganya", asli: "Barapa harganya ngini?", baca: "bah-RAH-pah har-GAH-nyah NGEE-nee", arti_id: "Berapa harganya ini?", arti_en: "How much does this cost?" },
  { daerah: "Banjar", topik: "sudah makan belum", asli: "Sudah makan kah baluman?", baca: "SOO-dah MAH-kan kah bah-LOO-mahn", arti_id: "Sudah makan atau belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Banjar", topik: "mau pergi ke mana", asli: "Handak tulak ka mana pian?", baca: "HAHN-dahk TOO-lahk kah MAH-nah PEE-ahn", arti_id: "Mau pergi ke mana Anda?", arti_en: "Where are you going?" },
  { daerah: "Banjar", topik: "enak sekali sedap", asli: "Nyaman banar makanan ngini!", baca: "NYAH-mahn BAH-nar mah-KAH-nahn NGEE-nee", arti_id: "Enak sekali makanan ini!", arti_en: "This food is super tasty!" },
  { daerah: "Banjar", topik: "hati-hati di jalan", asli: "Baingat-ingat di jalan lah!", baca: "bah-EE-ngaht EE-ngaht dee JAH-lan lah", arti_id: "Hati-hati di jalan ya!", arti_en: "Be careful on the way!" },
  { daerah: "Banjar", topik: "tolong bantu", asli: "Kawa lah manulungi ulun satumat?", baca: "KAH-wah lah mah-noo-LOO-ngee OO-loon sah-TOO-maht", arti_id: "Bisa tolong bantu saya sebentar?", arti_en: "Can you help me for a moment?" },
  { daerah: "Banjar", topik: "sampai jumpa lagi ketemu", asli: "Batamuan pulang kaina lah!", baca: "bah-tah-MOO-ahn POO-lahng kah-EE-nah lah", arti_id: "Ketemu lagi nanti ya!", arti_en: "See you again later!" },
  { daerah: "Banjar", topik: "jangan pedas tidak pedas", asli: "Jangan padas-padas lah!", baca: "JAH-ngahn PAH-dahs PAH-dahs lah", arti_id: "Jangan pedas-pedas ya!", arti_en: "Not too spicy, please!" },
  { daerah: "Banjar", topik: "boleh kurang tawar harga murah", asli: "Kawa lah dikurangi sadikit harganya?", baca: "KAH-wah lah dee-koo-RAH-ngee sah-DEE-keet har-GAH-nyah", arti_id: "Bisa tidak dikurangi sedikit harganya?", arti_en: "Can the price be reduced a bit?" },
  { daerah: "Banjar", topik: "di mana toilet kamar mandi wc", asli: "Di mana kamar mandi di sini?", baca: "dee MAH-nah KAH-mar MAHN-dee dee SEE-nee", arti_id: "Di mana kamar mandi di sini?", arti_en: "Where is the bathroom here?" },
  { daerah: "Banjar", topik: "tidak mengerti kurang paham", asli: "Maaf lah, ulun kada mangarti.", baca: "MAH-ahf lah OO-loon KAH-dah mah-NGAR-tee", arti_id: "Maaf ya, saya tidak mengerti.", arti_en: "Sorry, I don't understand." },
  { daerah: "Banjar", topik: "siapa namamu kenalan", asli: "Siapa ngaran pian?", baca: "see-AH-pah NGAH-rahn PEE-ahn", arti_id: "Siapa nama Anda?", arti_en: "What is your name?" },
  { daerah: "Banjar", topik: "dari mana asalmu", asli: "Dari mana asal pian?", baca: "DAH-ree MAH-nah AH-sahl PEE-ahn", arti_id: "Dari mana asal Anda?", arti_en: "Where are you from?" },
  { daerah: "Banjar", topik: "tidak apa-apa santai saja", asli: "Kada papa, santai haja.", baca: "KAH-dah PAH-pah SAHN-tai HAH-jah", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No worries, just relax." },
  { daerah: "Banjar", topik: "lapar sekali haus", asli: "Lapar banar parut ulun!", baca: "LAH-par BAH-nar pah-ROOT OO-loon", arti_id: "Lapar sekali perut saya!", arti_en: "My stomach is starving!" },
  { daerah: "Banjar", topik: "belok kiri arah jalan", asli: "Biluk kiwa di hadapan lah!", baca: "BEE-look KEE-wah dee hah-DAH-pahn lah", arti_id: "Belok kiri di depan ya!", arti_en: "Turn left up ahead!" },
  { daerah: "Banjar", topik: "selamat pagi", asli: "Salamat baisukan!", baca: "sah-LAH-maht bah-ee-SOO-kahn", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Banjar", topik: "pesan ini mau beli order", asli: "Ulun handak mamasan nang ngini sabuting.", baca: "OO-loon HAHN-dahk mah-MAH-sahn nahng NGEE-nee sah-BOO-teeng", arti_id: "Saya mau pesan yang ini satu.", arti_en: "I'd like to order one of these." },
  { daerah: "Banjar", topik: "bayar di mana kasir", asli: "Di mana wadah mambayarnya lah?", baca: "dee MAH-nah WAH-dah mahm-bah-YAR-nyah lah", arti_id: "Di mana tempat bayarnya ya?", arti_en: "Where is the place to pay?" },
  { daerah: "Banjar", topik: "minta air putih minum", asli: "Kawa lah minta banyu putih hangat?", baca: "KAH-wah lah MEEN-tah BAH-nyoo POO-teeh HAH-ngaht", arti_id: "Bisa tidak minta air putih hangat?", arti_en: "Could I get some warm water?" },
  { daerah: "Banjar", topik: "tunggu sebentar sabar", asli: "Hadangi satumat lah, jangan ke mana-mana.", baca: "hah-DAH-ngee sah-TOO-maht lah JAH-ngahn keh MAH-nah MAH-nah", arti_id: "Tunggu sebentar ya, jangan ke mana-mana.", arti_en: "Wait a moment, don't go anywhere." },
  { daerah: "Banjar", topik: "ngopi nongkrong yuk ajak", asli: "Ayuha kita mangopi dahulu!", baca: "ah-YOO-hah KEE-tah mah-NGO-pee dah-HOO-loo", arti_id: "Ayo kita ngopi dulu!", arti_en: "Come on, let's grab coffee first!" },
  { daerah: "Banjar", topik: "panas sekali cuaca terik", asli: "Panas banar hari ngini lah!", baca: "PAH-nahs BAH-nar HAH-ree NGEE-nee lah", arti_id: "Panas sekali hari ini ya!", arti_en: "It's super hot today!" },
  { daerah: "Banjar", topik: "bagus keren cantik indah", asli: "Bungas banar ngini!", baca: "BOO-ngahs BAH-nar NGEE-nee", arti_id: "Bagus sekali ini!", arti_en: "This looks very lovely!" },
  { daerah: "Banjar", topik: "pamit pulang sudah malam", asli: "Sudah malam, ulun pamit bulik dahulu lah.", baca: "SOO-dah MAH-lahm OO-loon PAH-meet BOO-leek dah-HOO-loo lah", arti_id: "Sudah malam, saya pamit pulang dulu ya.", arti_en: "It's late already, I'll head home now." },
  { daerah: "Banjar", topik: "kabari kalau sudah sampai", asli: "Jangan kada ingat mangabari mun sudah sampai lah!", baca: "JAH-ngahn KAH-dah EE-ngaht mah-ngah-BAH-ree moon SOO-dah SAHM-pai lah", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to let me know when you arrive!" },
  { daerah: "Banjar", topik: "senang kenalan bertemu", asli: "Himung banar ulun kawa bakenalan lawan pian!", baca: "HEE-moong BAH-nar OO-loon KAH-wah bah-keh-NAH-lahn LAH-wahn PEE-ahn", arti_id: "Senang sekali saya bisa berkenalan dengan Anda!", arti_en: "I'm really happy to get to know you!" },
  { daerah: "Papua", topik: "terima kasih", asli: "Terima kasih banyak e, Kaka!", baca: "teh-REE-mah KAH-seeh BAH-nyak eh KAH-kah", arti_id: "Terima kasih banyak ya, Kak!", arti_en: "Thank you very much, friend!" },
  { daerah: "Papua", topik: "apa kabar", asli: "Apa kabar ko, Pace?", baca: "AH-pah KAH-bar ko PAH-cheh", arti_id: "Apa kabarmu, Kawan?", arti_en: "How are you doing, buddy?" },
  { daerah: "Papua", topik: "permisi numpang lewat", asli: "Permisi e, sa numpang lewat dulu.", baca: "per-MEE-see eh sah NOOM-pahng LEH-waht DOO-loo", arti_id: "Permisi ya, saya numpang lewat dulu.", arti_en: "Excuse me, coming through." },
  { daerah: "Papua", topik: "berapa harganya", asli: "Ini de pu harga berapa?", baca: "EE-nee deh poo HAR-gah beh-RAH-pah", arti_id: "Ini harganya berapa?", arti_en: "How much is this?" },
  { daerah: "Papua", topik: "sudah makan belum", asli: "Ko su makan ka belum?", baca: "ko soo MAH-kan kah beh-LOOM", arti_id: "Kamu sudah makan atau belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Papua", topik: "mau pergi ke mana", asli: "Ko mau pi ke mana?", baca: "ko mow pee keh MAH-nah", arti_id: "Kamu mau pergi ke mana?", arti_en: "Where are you going?" },
  { daerah: "Papua", topik: "enak sekali sedap", asli: "Makanan ini de enak skali!", baca: "mah-KAH-nahn EE-nee deh EH-nahk SKAH-lee", arti_id: "Makanan ini enak sekali!", arti_en: "This food is really delicious!" },
  { daerah: "Papua", topik: "hati-hati di jalan", asli: "Hati-hati di jalan e!", baca: "HAH-tee HAH-tee dee JAH-lan eh", arti_id: "Hati-hati di jalan ya!", arti_en: "Take care on the road!" },
  { daerah: "Papua", topik: "tolong bantu", asli: "Bisa bantu sa sebentar ka?", baca: "BEE-sah BAHN-too sah seh-BEN-tar kah", arti_id: "Bisa bantu saya sebentar?", arti_en: "Can you help me out for a bit?" },
  { daerah: "Papua", topik: "sampai jumpa lagi ketemu", asli: "Nanti tong ketemu lagi e!", baca: "NAHN-tee tong keh-TEH-moo LAH-gee eh", arti_id: "Nanti kita ketemu lagi ya!", arti_en: "We'll see each other again!" },
  { daerah: "Papua", topik: "jangan pedas tidak pedas", asli: "Jangan bikin pedis skali e!", baca: "JAH-ngahn BEE-keen PEH-dees SKAH-lee eh", arti_id: "Jangan bikin pedas sekali ya!", arti_en: "Don't make it too spicy!" },
  { daerah: "Papua", topik: "boleh kurang tawar harga murah", asli: "Bisa kurang sedikit ka, Kaka?", baca: "BEE-sah KOO-rahng seh-DEE-keet kah KAH-kah", arti_id: "Bisa kurang sedikit harganya, Kak?", arti_en: "Can you lower the price a little?" },
  { daerah: "Papua", topik: "di mana toilet kamar mandi wc", asli: "Kamar mandi ada di sebelah mana?", baca: "KAH-mar MAHN-dee AH-dah dee seh-BEH-lah MAH-nah", arti_id: "Kamar mandi ada di sebelah mana?", arti_en: "Which way is the bathroom?" },
  { daerah: "Papua", topik: "tidak mengerti kurang paham", asli: "Maaf e, sa tra mengerti.", baca: "MAH-ahf eh sah trah meh-NGER-tee", arti_id: "Maaf ya, saya tidak mengerti.", arti_en: "Sorry, I don't understand." },
  { daerah: "Papua", topik: "siapa namamu kenalan", asli: "Ko pu nama siapa?", baca: "ko poo NAH-mah see-AH-pah", arti_id: "Nama kamu siapa?", arti_en: "What is your name?" },
  { daerah: "Papua", topik: "dari mana asalmu", asli: "Ko asal dari mana?", baca: "ko AH-sahl DAH-ree MAH-nah", arti_id: "Kamu asal dari mana?", arti_en: "Where are you from?" },
  { daerah: "Papua", topik: "tidak apa-apa santai saja", asli: "Tra apa-apa, santai saja.", baca: "trah AH-pah AH-pah SAHN-tai SAH-jah", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No worries, just relax." },
  { daerah: "Papua", topik: "lapar sekali haus", asli: "Sa lapar skali ini!", baca: "sah LAH-par SKAH-lee EE-nee", arti_id: "Saya lapar sekali ini!", arti_en: "I'm super hungry right now!" },
  { daerah: "Papua", topik: "belok kiri arah jalan", asli: "Belok kiri di depan situ e!", baca: "BEH-lok KEE-ree dee deh-PAHN SEE-too eh", arti_id: "Belok kiri di depan situ ya!", arti_en: "Turn left right up ahead!" },
  { daerah: "Papua", topik: "selamat pagi", asli: "Selamat pagi e, Kaka!", baca: "seh-LAH-maht PAH-gee eh KAH-kah", arti_id: "Selamat pagi ya, Kak!", arti_en: "Good morning, friend!" },
  { daerah: "Papua", topik: "pesan ini mau beli order", asli: "Sa mau pesan yang ini satu e.", baca: "sah mow PEH-sahn yahng EE-nee SAH-too eh", arti_id: "Saya mau pesan yang ini satu ya.", arti_en: "I want to order one of these." },
  { daerah: "Papua", topik: "bayar di mana kasir", asli: "Bayarnya di sebelah mana e?", baca: "bah-YAR-nyah dee seh-BEH-lah MAH-nah eh", arti_id: "Bayarnya di sebelah mana ya?", arti_en: "Which way do I go to pay?" },
  { daerah: "Papua", topik: "minta air putih minum", asli: "Bisa minta air putih hangat ka?", baca: "BEE-sah MEEN-tah AH-eer POO-teeh HAH-ngaht kah", arti_id: "Bisa minta air putih hangat?", arti_en: "Could I get some warm water?" },
  { daerah: "Papua", topik: "tunggu sebentar sabar", asli: "Tunggu sebentar e, jangan pi mana-mana.", baca: "TOONG-goo seh-BEN-tar eh JAH-ngahn pee MAH-nah MAH-nah", arti_id: "Tunggu sebentar ya, jangan pergi ke mana-mana.", arti_en: "Wait a moment, don't go anywhere." },
  { daerah: "Papua", topik: "ngopi nongkrong yuk ajak", asli: "Mari tong pi ngopi dulu!", baca: "MAH-ree tong pee NGO-pee DOO-loo", arti_id: "Mari kita pergi ngopi dulu!", arti_en: "Come on, let's go get coffee first!" },
  { daerah: "Papua", topik: "panas sekali cuaca terik", asli: "Hari ini de panas skali e!", baca: "HAH-ree EE-nee deh PAH-nahs SKAH-lee eh", arti_id: "Hari ini panas sekali ya!", arti_en: "Today is scorching hot!" },
  { daerah: "Papua", topik: "bagus keren cantik indah", asli: "Ini de bagus skali!", baca: "EE-nee deh BAH-goos SKAH-lee", arti_id: "Ini bagus sekali!", arti_en: "This is super nice!" },
  { daerah: "Papua", topik: "pamit pulang sudah malam", asli: "Su malam ini, sa pamit pulang dulu e.", baca: "soo MAH-lahm EE-nee sah PAH-meet POO-lahng DOO-loo eh", arti_id: "Sudah malam ini, saya pamit pulang dulu ya.", arti_en: "It's night already, I'll head home now." },
  { daerah: "Papua", topik: "kabari kalau sudah sampai", asli: "Jangan lupa kas kabar kalau su sampai e!", baca: "JAH-ngahn LOO-pah kahs KAH-bar KAH-low soo SAHM-pai eh", arti_id: "Jangan lupa kasih kabar kalau sudah sampai ya!", arti_en: "Don't forget to send word once you get there!" },
  { daerah: "Papua", topik: "senang kenalan bertemu", asli: "Sa senang skali bisa kenal deng ko!", baca: "sah SEH-nahng SKAH-lee BEE-sah KEH-nahl deng ko", arti_id: "Saya senang sekali bisa kenal denganmu!", arti_en: "I'm so glad to get to know you!" },
  { daerah: "Makassar", topik: "terima kasih", asli: "Tarima kasi jai dudu!", baca: "tah-REE-mah KAH-see JAH-ee DOO-doo", arti_id: "Terima kasih banyak sekali!", arti_en: "Thank you very much!" },
  { daerah: "Makassar", topik: "apa kabar", asli: "Antekamma karebanta?", baca: "ahn-teh-KAHM-mah kah-reh-BAHN-tah", arti_id: "Bagaimana kabar Anda?", arti_en: "How are you doing?" },
  { daerah: "Makassar", topik: "permisi numpang lewat", asli: "Tabe', lalo riolo.", baca: "TAH-beh LAH-lo ree-O-lo", arti_id: "Permisi, numpang lewat duluan.", arti_en: "Excuse me, let me pass through." },
  { daerah: "Makassar", topik: "berapa harganya", asli: "Siapa ballinna anne?", baca: "see-AH-pah bahl-LEEN-nah AHN-neh", arti_id: "Berapa harganya ini?", arti_en: "How much is this?" },
  { daerah: "Makassar", topik: "sudah makan belum", asli: "Le'ba'maki' angnganre iareka tenapa?", baca: "leh-bah-MAH-kee ahng-NGAHN-reh ee-ah-REH-kah teh-NAH-pah", arti_id: "Sudah makan atau belum?", arti_en: "Have you eaten yet?" },
  { daerah: "Makassar", topik: "mau pergi ke mana", asli: "La'lampa kemaeki'?", baca: "lah-LAHM-pah keh-MAH-eh-kee", arti_id: "Mau pergi ke mana?", arti_en: "Where are you heading?" },
  { daerah: "Makassar", topik: "enak sekali sedap", asli: "Nyaman dudu anne kanrea!", baca: "NYAH-mahn DOO-doo AHN-neh kahn-REH-ah", arti_id: "Enak sekali makanan ini!", arti_en: "This food is super delicious!" },
  { daerah: "Makassar", topik: "hati-hati di jalan", asli: "Baji'-baji' ri aganga!", baca: "BAH-jee BAH-jee ree ah-GAHNG-ah", arti_id: "Hati-hati di jalan!", arti_en: "Be careful on the road!" },
  { daerah: "Makassar", topik: "tolong bantu", asli: "Kulleja' nibantu sinampe'?", baca: "kool-LEH-jah nee-BAHN-too see-NAHM-peh", arti_id: "Bisa tolong bantu saya sebentar?", arti_en: "Could you help me for a moment?" },
  { daerah: "Makassar", topik: "sampai jumpa lagi ketemu", asli: "Siruntu' poleki' sallang!", baca: "see-ROON-too po-LEH-kee SAHL-lahng", arti_id: "Sampai ketemu lagi nanti!", arti_en: "See you again later!" },
  { daerah: "Makassar", topik: "jangan pedas tidak pedas", asli: "Tea'mi lada dudu!", baca: "teh-AH-mee LAH-dah DOO-doo", arti_id: "Jangan terlalu pedas!", arti_en: "Not too spicy, please!" },
  { daerah: "Makassar", topik: "boleh kurang tawar harga murah", asli: "Kulleja' nikurangi sike'de' ballinna?", baca: "kool-LEH-jah nee-koo-RAH-ngee see-KEH-deh bahl-LEEN-nah", arti_id: "Bisa dikurangi sedikit harganya?", arti_en: "Can the price be lowered a bit?" },
  { daerah: "Makassar", topik: "di mana toilet kamar mandi wc", asli: "Kemae kamara' je'neka?", baca: "keh-MAH-eh KAH-mah-rah jeh-NEH-kah", arti_id: "Di mana kamar mandinya?", arti_en: "Where is the bathroom?" },
  { daerah: "Makassar", topik: "tidak mengerti kurang paham", asli: "Pammopporangnga', tena kupahangi.", baca: "pahm-mop-po-RAHNG-ngah TEH-nah koo-pah-HAH-ngee", arti_id: "Maafkan saya, saya tidak mengerti.", arti_en: "I'm sorry, I don't understand." },
  { daerah: "Makassar", topik: "siapa namamu kenalan", asli: "Inai arentu?", baca: "ee-NAH-ee ah-REN-too", arti_id: "Siapa namamu?", arti_en: "What is your name?" },
  { daerah: "Makassar", topik: "dari mana asalmu", asli: "Battukemaeki'?", baca: "baht-too-keh-MAH-eh-kee", arti_id: "Dari mana asal Anda?", arti_en: "Where are you from?" },
  { daerah: "Makassar", topik: "tidak apa-apa santai saja", asli: "Tena najai, santai maki'.", baca: "TEH-nah nah-JAH-ee SAHN-tai MAH-kee", arti_id: "Tidak apa-apa, santai saja.", arti_en: "No problem, just relax." },
  { daerah: "Makassar", topik: "lapar sekali haus", asli: "Cipuruk duduma' anne!", baca: "chee-POO-rook doo-DOO-mah AHN-neh", arti_id: "Saya lapar sekali ini!", arti_en: "I'm super hungry right now!" },
  { daerah: "Makassar", topik: "belok kiri arah jalan", asli: "Belo' kairi ri dallekang!", baca: "BEH-lo kah-EE-ree ree dahl-LEH-kahng", arti_id: "Belok kiri di depan!", arti_en: "Turn left up ahead!" },
  { daerah: "Makassar", topik: "selamat pagi", asli: "Salama' bari'basa'!", baca: "sah-LAH-mah bah-ree-BAH-sah", arti_id: "Selamat pagi!", arti_en: "Good morning!" },
  { daerah: "Makassar", topik: "pesan ini mau beli order", asli: "Ero'ja' appesang anne se're.", baca: "EH-ro-jah ahp-PEH-sahng AHN-neh SEH-reh", arti_id: "Saya mau pesan yang ini satu.", arti_en: "I would like to order one of these." },
  { daerah: "Makassar", topik: "bayar di mana kasir", asli: "Kemaeki' ammayara' anne?", baca: "keh-MAH-eh-kee ahm-mah-YAH-rah AHN-neh", arti_id: "Di mana tempat bayarnya?", arti_en: "Where do we pay for this?" },
  { daerah: "Makassar", topik: "minta air putih minum", asli: "Kulleja' appala' je'ne' bambang?", baca: "kool-LEH-jah ahp-PAH-lah JEH-neh BAHM-bahng", arti_id: "Bisa minta air hangat?", arti_en: "May I ask for some warm water?" },
  { daerah: "Makassar", topik: "tunggu sebentar sabar", asli: "Tayangnga' sinampe' deh, tea'ki' lalo kemae-kemae.", baca: "tah-YAHNG-ngah see-NAHM-peh deh teh-AH-kee LAH-lo keh-MAH-eh keh-MAH-eh", arti_id: "Tunggu saya sebentar ya, jangan ke mana-mana.", arti_en: "Wait for me a moment, don't go anywhere." },
  { daerah: "Makassar", topik: "ngopi nongkrong yuk ajak", asli: "Umba'ki' ngopi riolo!", baca: "OOM-bah-kee NGO-pee ree-O-lo", arti_id: "Ayo kita ngopi dulu!", arti_en: "Come on, let's grab coffee first!" },
  { daerah: "Makassar", topik: "panas sekali cuaca terik", asli: "Bambang dudu alloa anne!", baca: "BAHM-bahng DOO-doo ahl-LO-ah AHN-neh", arti_id: "Panas sekali hari ini!", arti_en: "It's really hot today!" },
  { daerah: "Makassar", topik: "bagus keren cantik indah", asli: "Baji' dudu anne!", baca: "BAH-jee DOO-doo AHN-neh", arti_id: "Bagus sekali ini!", arti_en: "This is very good!" },
  { daerah: "Makassar", topik: "pamit pulang sudah malam", asli: "Bangngimi, appala' kana ammotere'ja' riolo.", baca: "BAHNG-ngee-mee ahp-PAH-lah KAH-nah ahm-MO-teh-reh-jah ree-O-lo", arti_id: "Sudah malam, saya pamit pulang dulu.", arti_en: "It's night already, I'll excuse myself to go home." },
  { daerah: "Makassar", topik: "kabari kalau sudah sampai", asli: "Tea'ki' takkaluppa akkabara' punna battumaki'!", baca: "teh-AH-kee tahk-kah-LOOP-pah ahk-kah-BAH-rah POON-nah baht-too-MAH-kee", arti_id: "Jangan lupa kabari kalau sudah sampai ya!", arti_en: "Don't forget to send news once you arrive!" },
  { daerah: "Makassar", topik: "senang kenalan bertemu", asli: "Rannu dudu nyawaku assibuntulu' siagang ikatte!", baca: "RAHN-noo DOO-doo nyah-WAH-koo ahs-see-boon-TOO-loo see-AH-gahng ee-KAHT-teh", arti_id: "Senang sekali hatiku bertemu dengan Anda!", arti_en: "My heart is very glad to meet you!" },
];

let daerahTerpilih = null;
let kalimatDicari = "";

function normalisasiTeks(teks) {
  return teks
    .toLowerCase()
    .replace(/\bkemana\b/g, "ke mana")
    .replace(/\bdimana\b/g, "di mana")
    .replace(/\bgak\b|\bnggak\b|\bga\b/g, "tidak");
}

function renderKartuFrasa(frasa) {
  const elLabel = document.getElementById("potd-label");
  const elPhrase = document.getElementById("potd-phrase");
  const elPronunciation = document.getElementById("potd-pronunciation");
  const elMeaning = document.getElementById("potd-meaning");

  if (!elPhrase) return;

  const lang = localStorage.getItem("gaulingo_lang") || "en";

  if (elLabel) {
    elLabel.textContent = frasa.daerah
      ? `BAHASA ${frasa.daerah.toUpperCase()}`
      : translations[lang]?.potd_label || "PHRASE OF THE DAY";
  }

  elPhrase.textContent = frasa.asli;
  if (elPronunciation) elPronunciation.textContent = frasa.baca;
  if (elMeaning) {
    elMeaning.textContent = `"${lang === "id" ? frasa.arti_id : frasa.arti_en}"`;
  }
}

if (!document.getElementById("btn-daerah-style")) {
  const style = document.createElement("style");
  style.id = "btn-daerah-style";
  style.textContent = `
    .btn-daerah {
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    }
    .btn-daerah:hover,
    .btn-daerah.is-active {
      background-color: var(--color-nila, #243b7a) !important;
      color: #ffffff !important;
      border-color: var(--color-nila, #243b7a) !important;
    }
  `;
  document.head.appendChild(style);
}

function perbaruiTombolDaerah() {
  document.querySelectorAll(".btn-daerah").forEach((btn) => {
    const aktif = btn.dataset.daerah === daerahTerpilih;
    btn.classList.toggle("is-active", aktif);
    btn.classList.toggle("bg-nila", aktif);
    btn.classList.toggle("text-white", aktif);
    btn.classList.toggle("border-nila", aktif);
    btn.classList.toggle("bg-white", !aktif);
    btn.classList.toggle("text-nila", !aktif);
    btn.classList.toggle("border-nila/20", !aktif);

    if (aktif) {
      btn.style.backgroundColor = "var(--color-nila, #243b7a)";
      btn.style.color = "#ffffff";
      btn.style.borderColor = "var(--color-nila, #243b7a)";
    } else {
      btn.style.backgroundColor = "";
      btn.style.color = "";
      btn.style.borderColor = "";
    }
  });
}

function cariDanTampilkanFrasa() {
  const q = normalisasiTeks(kalimatDicari.trim());
  const lang = localStorage.getItem("gaulingo_lang") || "en";

  if (!q) {
    if (!daerahTerpilih) {
      renderKartuFrasa(frasaDefault);
      return;
    }
    const defaultDaerah = dataFrasaLokal.find(
      (item) =>
        item.daerah.toLowerCase() === daerahTerpilih.toLowerCase() &&
        item.topik === "terima kasih",
    );
    renderKartuFrasa(defaultDaerah || frasaDefault);
    return;
  }

  const cocok = dataFrasaLokal.find((item) => {
    const sesuaiDaerah =
      !daerahTerpilih ||
      item.daerah.toLowerCase() === daerahTerpilih.toLowerCase();

    const sesuaiKalimat =
      normalisasiTeks(item.topik).includes(q) ||
      normalisasiTeks(item.arti_id).includes(q) ||
      item.arti_en.toLowerCase().includes(q) ||
      item.asli.toLowerCase().includes(q);

    return sesuaiDaerah && sesuaiKalimat;
  });

  if (cocok) {
    if (!daerahTerpilih) {
      daerahTerpilih = cocok.daerah;
      perbaruiTombolDaerah();
    }
    renderKartuFrasa(cocok);
  } else {
    renderKartuFrasa({
      daerah: daerahTerpilih || "",
      asli: lang === "id" ? "Belum ketemu" : "Not found yet",
      baca:
        lang === "id"
          ? "Coba ketik: apa kabar, berapa harganya, numpang lewat"
          : "Try typing: how are you, how much, excuse me",
      arti_id: `Kalimat "${kalimatDicari}" belum ada di daftar`,
      arti_en: `Sentence "${kalimatDicari}" is not in the list yet`,
    });
  }
}

function initKartuBahasaLokal() {
  const tombolDaerah = document.querySelectorAll(".btn-daerah");
  const inputCari = document.getElementById("input-cari-frasa");

  tombolDaerah.forEach((btn) => {
    btn.addEventListener("click", () => {
      const daerah = btn.dataset.daerah;
      daerahTerpilih = daerahTerpilih === daerah ? null : daerah;
      perbaruiTombolDaerah();
      cariDanTampilkanFrasa();
    });
  });

  if (inputCari) {
    inputCari.addEventListener("input", (e) => {
      kalimatDicari = e.target.value;
      cariDanTampilkanFrasa();
    });
  }

  renderKartuFrasa(frasaDefault);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initKartuBahasaLokal);
} else {
  initKartuBahasaLokal();
}

const clamp01 = (n) => Math.min(Math.max(n, 0), 1);

const hero = document.getElementById("home");
if (hero) {
  const updateHero = () => {
    if (reduceMotion) return;
    const p = clamp01(window.scrollY / window.innerHeight);
    hero.style.setProperty("--hero-p", p.toFixed(4));
  };
  updateHero();
  window.addEventListener("scroll", updateHero, { passive: true });
}

if (header) {
  const updateHeader = () =>
    header.classList.toggle("is-visible", window.scrollY > 80);
  window.addEventListener("scroll", updateHeader, { passive: true });
}

const howTrack = document.getElementById("how-track");
if (howTrack) {
  const howPin = howTrack.querySelector(".how-pin");
  const howStage = howTrack.querySelector(".how-stage");
  const howTabs = [...howTrack.querySelectorAll(".how-step")];
  const howPanels = [...howTrack.querySelectorAll(".how-panel")];
  if (howPin && howStage && howTabs.length && howPanels.length) {
    let howActive = 0;
    const howRange = () => {
      const top = parseFloat(getComputedStyle(howPin).top) || 0;
      return {
        start: howTrack.getBoundingClientRect().top + window.scrollY - top,
        length: Math.max(howTrack.offsetHeight - howPin.offsetHeight, 1),
      };
    };
    const setHowStep = (i) => {
      howActive = i;
      howTabs.forEach((tab, j) => {
        tab.classList.toggle("is-active", j === i);
        tab.setAttribute("aria-selected", String(j === i));
      });
      howPanels.forEach((panel, j) =>
        panel.classList.toggle("is-active", j === i),
      );
      howStage.style.setProperty(
        "--c",
        howTabs[i].style.getPropertyValue("--c"),
      );
    };
    const updateHow = () => {
      const { start, length } = howRange();
      const raw = clamp01((window.scrollY - start) / length) * howTabs.length;
      const i = Math.min(howTabs.length - 1, Math.floor(raw));
      if (i !== howActive) setHowStep(i);
      howTabs[i].style.setProperty("--local", Math.min(raw - i, 1).toFixed(3));
    };
    howTabs.forEach((tab, i) =>
      tab.addEventListener("click", () => {
        const { start, length } = howRange();
        scrollToY(start + ((i + 0.1) / howTabs.length) * length);
      }),
    );

    window.addEventListener("scroll", updateHow, { passive: true });
    window.addEventListener("resize", updateHow);
    updateHow();
  }
}

document.querySelectorAll(".faq-item").forEach((item) => {
  const panel = item.querySelector("[data-faq-panel]");
  if (!panel) return;

  const content = document.createElement("div");
  content.className = "faq-panel__content";
  while (panel.firstChild) content.append(panel.firstChild);
  panel.append(content);
  panel.classList.remove(
    "mt-3",
    "bg-pasir",
    "p-5",
    "rounded-2xl",
    "flex",
    "items-center",
    "gap-4",
    "hidden",
  );
  panel.classList.add("faq-panel");
  panel.hidden = false;

  const button = item.querySelector("button");
  if (!button) return;

  button.addEventListener("click", () => {
    const willOpen = !item.classList.contains("is-open");
    document.querySelectorAll(".faq-item").forEach((faq) => {
      const isOpen = faq === item && willOpen;
      const faqButton = faq.querySelector("button");
      const faqPanel = faq.querySelector("[data-faq-panel]");
      if (!faqButton || !faqPanel) return;

      faq.classList.toggle("is-open", isOpen);
      faq.classList.toggle("is-active", isOpen);
      faqButton.classList.toggle("is-open", isOpen);
      faqButton.setAttribute("aria-expanded", String(isOpen));
      faqButton.querySelector("h3")?.classList.toggle("text-terakota", isOpen);
      faqButton.querySelector("h3")?.classList.toggle("text-nila", !isOpen);
      faqPanel.classList.toggle("is-open", isOpen);
      faqPanel.inert = !isOpen;
      faqPanel.setAttribute("aria-hidden", String(!isOpen));

      const icon = faqButton.querySelector("[data-faq-icon]");
      if (icon) {
        icon.textContent = isOpen ? "−" : "+";
        icon.classList.toggle("bg-nila", isOpen);
        icon.classList.toggle("text-white", isOpen);
        icon.classList.toggle("border", !isOpen);
        icon.classList.toggle("border-nila/20", !isOpen);
      }
    });
  });

  const isOpen = item.classList.contains("is-open");
  item.classList.toggle("is-active", isOpen);
  button.classList.toggle("is-open", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));
  button.querySelector("h3")?.classList.toggle("text-terakota", isOpen);
  button.querySelector("h3")?.classList.toggle("text-nila", !isOpen);
  panel.classList.toggle("is-open", isOpen);
  panel.inert = !isOpen;
  panel.setAttribute("aria-hidden", String(!isOpen));
  const icon = button.querySelector("[data-faq-icon]");
  if (icon) {
    icon.textContent = isOpen ? "−" : "+";
    icon.classList.toggle("bg-nila", isOpen);
    icon.classList.toggle("text-white", isOpen);
    icon.classList.toggle("border", !isOpen);
    icon.classList.toggle("border-nila/20", !isOpen);
  }
});

const revealEls = document.querySelectorAll(
  "main section:not(.full-bleed-section):not(#home), .faq-item, .site-menu__item, .how-step, [data-cta-reveal], [data-footer-reveal]",
);

revealEls.forEach((el, index) => {
  el.classList.add("reveal");
  el.dataset.revealFrom =
    el.dataset.ctaReveal || el.dataset.footerReveal || "up";
  el.style.setProperty("--reveal-delay", `${Math.min(index * 60, 240)}ms`);
});

if (!reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );

  document
    .querySelectorAll(".reveal")
    .forEach((el) => revealObserver.observe(el));
} else {
  document
    .querySelectorAll(".reveal")
    .forEach((el) => el.classList.add("is-visible"));
}

{
  const homeMain = document.querySelector("#home.sticky")?.closest("main");
  const mainContent = homeMain || document.querySelector("main");
  const footer = document.getElementById("site-footer");
  const scrollTopBtn = document.getElementById("scroll-to-top");
  let animationFrame = 0;

  function updateMainAnimation() {
    animationFrame = 0;
    if (!mainContent || !footer) return;

    if (reduceMotion) {
      mainContent.style.transform = "scale(1)";
      mainContent.style.borderRadius = "0";
      mainContent.style.clipPath = "none";
      mainContent.style.opacity = "1";
      mainContent.style.backgroundColor = "";
      document.documentElement.style.backgroundColor = "";
      return;
    }

    const windowHeight = window.innerHeight;
    const mainBottom =
      mainContent.offsetTop + mainContent.offsetHeight - window.scrollY;
    const progress = clamp01((windowHeight * 1.25 - mainBottom) / windowHeight);
    const easedProgress = progress * progress * (3 - 2 * progress);
    const radiusProgress = clamp01(progress * 2);
    const easedRadiusProgress =
      radiusProgress * radiusProgress * (3 - 2 * radiusProgress);
    mainContent.style.backgroundColor = "";
    document.documentElement.style.backgroundColor = "";
    const radius = easedRadiusProgress * 44;
    mainContent.style.transform = homeMain
      ? `translateY(${easedProgress * 24}px) scale(${1 - easedProgress * 0.08})`
      : `scale(${1 - easedProgress * 0.2})`;
    mainContent.style.borderRadius = `${radius}px ${radius}px 0 0`;
    mainContent.style.clipPath = `inset(0 round ${radius}px ${radius}px 0 0)`;
    mainContent.style.opacity = "1";
  }

  function requestMainAnimation() {
    if (!animationFrame) {
      animationFrame = requestAnimationFrame(updateMainAnimation);
    }
  }

  window.addEventListener("scroll", requestMainAnimation, { passive: true });
  window.addEventListener("resize", requestMainAnimation);
  requestMainAnimation();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => scrollToY(0));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cardsGrid = document.getElementById("cards-grid");
  const countEl = document.getElementById("situation-count");
  if (!cardsGrid) return;

  const cards = [...cardsGrid.querySelectorAll(".situation-card")];
  const sortContainer = document.getElementById("sort-dropdown-container");
  const sortButton = document.getElementById("sort-menu-button");
  const sortMenu = document.getElementById("sort-menu");
  const sortCaret = document.getElementById("sort-caret");
  const sortLabel = document.getElementById("sort-current-label");
  const sortOptions = document.querySelectorAll(".sort-option");

  const getCountLabel = () =>
    (localStorage.getItem("gaulingo_lang") || "en") === "id"
      ? "situasi"
      : countEl?.dataset.countLabel || "situations";

  const sortCards = (type) => {
    const compare = {
      "most-used": (a, b) =>
        Number(a.dataset.order || 0) - Number(b.dataset.order || 0),
      alphabetical: (a, b) =>
        (a.dataset.title || "").localeCompare(
          b.dataset.title || "",
          undefined,
          { sensitivity: "base" },
        ),
      newest: (a, b) =>
        Number(b.dataset.newest || 0) - Number(a.dataset.newest || 0),
    }[type];

    if (!compare) return;
    cards.sort(compare).forEach((card) => cardsGrid.appendChild(card));
  };

  const setSortMenuOpen = (open) => {
    if (!sortButton || !sortMenu) return;
    sortMenu.classList.toggle("hidden", !open);
    sortMenu.classList.toggle("flex", open);
    sortCaret?.classList.toggle("rotate-180", open);
    sortButton.setAttribute("aria-expanded", String(open));
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("bg-nila", selected);
        item.classList.toggle("text-white", selected);
        item.classList.toggle("border", !selected);
        item.classList.toggle("border-nila/25", !selected);
        item.classList.toggle("text-nila", !selected);
      });

      cards.forEach((card) => {
        const visible =
          filter === "all" ||
          (card.dataset.category || "").split(" ").includes(filter);
        card.style.display = visible ? "flex" : "none";
        if (visible) visibleCount++;
      });

      if (countEl) countEl.textContent = `${visibleCount} ${getCountLabel()}`;
    });
  });

  if (sortButton && sortMenu) {
    sortButton.addEventListener("click", () => {
      setSortMenuOpen(sortMenu.classList.contains("hidden"));
    });

    sortOptions.forEach((option) => {
      option.addEventListener("click", () => {
        const type = option.dataset.sort;
        if (!type) return;
        sortCards(type);
        const key = option.getAttribute("data-i18n");
        if (sortLabel) {
          if (key) sortLabel.setAttribute("data-i18n", key);
          sortLabel.textContent = option.textContent.trim();
        }
        sortOptions.forEach((item) =>
          item.classList.toggle("bg-nila/10", item === option),
        );
        setSortMenuOpen(false);
      });
    });

    document.addEventListener("click", (event) => {
      if (!sortContainer?.contains(event.target)) setSortMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setSortMenuOpen(false);
    });
  }
});

(() => {
  const stepColors = {
    1: "var(--color-nila, #243b7a)",
    2: "var(--color-terakota, #b54927)",
    3: "var(--color-hijau, #1f6f54)",
  };

  let waveTimer = null;
  let currentSpeed = 1;

  const stopAudioSimulation = () => {
    if (waveTimer) {
      clearInterval(waveTimer);
      waveTimer = null;
    }
    const playIcon = document.getElementById("how-audio-icon");
    if (playIcon) playIcon.className = "ph-fill ph-play text-lg";
    try {
      window.speechSynthesis?.cancel();
    } catch (_) {}
  };

  document.addEventListener("click", (e) => {
    const stepBtn = e.target.closest("[data-step-btn]");
    if (stepBtn) {
      const activeStep = stepBtn.dataset.stepBtn;
      stopAudioSimulation();

      document.querySelectorAll("[data-step-btn]").forEach((btn) => {
        const s = btn.dataset.stepBtn;
        const isSelected = s === activeStep;
        const numEl = btn.querySelector(".step-num");
        const descEl = btn.querySelector(".step-desc");

        btn.style.backgroundColor = isSelected ? stepColors[s] : "#ffffff";
        btn.style.color = isSelected ? "#ffffff" : "var(--color-nila, #243b7a)";

        if (numEl) numEl.style.color = isSelected ? "#ffffff" : stepColors[s];
        if (descEl) {
          descEl.style.color = isSelected
            ? "rgba(255, 255, 255, 0.85)"
            : "rgba(36, 59, 122, 0.75)";
        }
      });

      document.querySelectorAll("[data-step-panel]").forEach((panel) => {
        const isMatch = panel.dataset.stepPanel === activeStep;
        panel.style.display = isMatch ? "flex" : "none";
        panel.classList.toggle("hidden", !isMatch);
        panel.classList.toggle("flex", isMatch);
      });
      return;
    }

    const speedBtn = e.target.closest(".how-speed-btn");
    if (speedBtn) {
      currentSpeed = Number(speedBtn.dataset.speed) || 1;
      document.querySelectorAll(".how-speed-btn").forEach((b) => {
        const active = b === speedBtn;
        b.style.backgroundColor = active
          ? "var(--color-terakota, #b54927)"
          : "transparent";
        b.style.color = active ? "#ffffff" : "var(--color-nila, #243b7a)";
        b.style.border = active ? "none" : "1px solid rgba(36, 59, 122, 0.5)";
      });
      return;
    }

    const playBtn = e.target.closest("#how-audio-play");
    if (playBtn) {
      const playIcon = document.getElementById("how-audio-icon");
      const waveBars = document.querySelectorAll("#how-waveform .wave-bar");

      if (waveTimer) {
        stopAudioSimulation();
        return;
      }

      let idx = 0;
      if (playIcon) playIcon.className = "ph-fill ph-pause text-lg";
      waveBars.forEach((bar) => (bar.style.opacity = "0.3"));

      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance("Berapa harganya?");
          utter.lang = "id-ID";
          utter.rate = currentSpeed;
          window.speechSynthesis.speak(utter);
        }
      } catch (_) {}

      const intervalMs = currentSpeed === 0.5 ? 140 : 75;
      waveTimer = setInterval(() => {
        if (idx < waveBars.length) {
          waveBars[idx].style.opacity = "1";
          idx++;
        } else {
          stopAudioSimulation();
        }
      }, intervalMs);
      return;
    }

    const quizOpt = e.target.closest("[data-quiz-option]");
    if (quizOpt) {
      const isCorrect = quizOpt.dataset.correct === "true";

      document.querySelectorAll("[data-quiz-option]").forEach((item) => {
        item.style.border = "1px solid rgba(36, 59, 122, 0.5)";
        item.style.color = "var(--color-nila, #243b7a)";
        const icon = item.querySelector(".quiz-check");
        if (icon) icon.style.display = "none";
      });

      const activeColor = isCorrect
        ? "var(--color-hijau, #1f6f54)"
        : "var(--color-terakota, #b54927)";
      quizOpt.style.border = `2px solid ${activeColor}`;
      quizOpt.style.color = activeColor;

      const activeIcon = quizOpt.querySelector(".quiz-check");
      if (activeIcon) {
        activeIcon.style.display = "inline-block";
        activeIcon.style.color = activeColor;
      }

      const fbCorrect = document.getElementById("quiz-feedback-correct");
      const fbWrong = document.getElementById("quiz-feedback-wrong");
      if (fbCorrect) fbCorrect.style.display = isCorrect ? "flex" : "none";
      if (fbWrong) fbWrong.style.display = isCorrect ? "none" : "flex";
    }
  });
})();

(() => {
  const scriptUrl =
    document.currentScript?.src || new URL("../script.js", location.href).href;
  const galiAvatarUrl = new URL("./src/assets/Illustration.png", scriptUrl)
    .href;
  const galiAvatarHTML = `<img src="${galiAvatarUrl}" alt="Gali" class="h-full w-full rounded-full object-cover" />`;

  if (!document.getElementById("gali-chat-style")) {
    const style = document.createElement("style");
    style.id = "gali-chat-style";
    style.textContent = `
      @keyframes galiBounce {
        0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
        40% { transform: translateY(-4px); opacity: 1; }
      }
      .gali-dot {
        width: 6px; height: 6px; border-radius: 999px;
        background-color: var(--color-nila, #243b7a);
        display: inline-block;
        animation: galiBounce 1.2s infinite ease-in-out;
      }
      .gali-dot:nth-child(2) { animation-delay: 0.2s; }
      .gali-dot:nth-child(3) { animation-delay: 0.4s; }
    `;
    document.head.appendChild(style);
  }

  const galiFallbackList = [
    {
      keys: ["no spicy", "not spicy", "pedas", "pedes"],
      intro: "Easy! Say this to the seller:",
      phrase: "Nggak pedas, ya.",
      meaning: '"Not spicy, please."',
      tip: 'Tip: adding "ya" at the end makes it sound softer and friendlier.',
      chips: [],
      audioRequired: true,
    },
    {
      keys: ["bargain", "tawar", "kurang", "cheaper", "murah"],
      intro: "Start soft, with a smile:",
      phrase: "Boleh kurang sedikit?",
      meaning: '"Could it be a little less?"',
      tip: "Tip: sedikit (a little) turns it into a request, not a demand.",
      chips: [],
      audioRequired: true,
    },
  ];

  let galiAudioUrl = null;
  let galiAudioPlayer = null;

  async function playGaliAudio(text, rateOrButton = 1, maybeButton = null) {
    if (!text) return;

    let rate = 1;
    let button = maybeButton;
    if (typeof rateOrButton === "object" && rateOrButton !== null) {
      button = rateOrButton;
    } else if (typeof rateOrButton === "number") {
      rate = rateOrButton;
    }

    if (galiAudioPlayer) {
      galiAudioPlayer.pause();
      galiAudioPlayer = null;
    }
    if (galiAudioUrl) {
      URL.revokeObjectURL(galiAudioUrl);
      galiAudioUrl = null;
    }

    const original = button?.innerHTML;
    const resetButton = () => {
      if (button) {
        button.disabled = false;
        button.innerHTML = original;
      }
    };

    if (button) {
      button.disabled = true;
      button.innerHTML = '<i class="ph ph-spinner animate-spin text-sm"></i>';
    }

    try {
      const response = await fetch("/api/speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, rate }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Audio gagal (${response.status})`);
      }
      galiAudioUrl = URL.createObjectURL(await response.blob());
      galiAudioPlayer = new Audio(galiAudioUrl);
      galiAudioPlayer.onended = resetButton;
      galiAudioPlayer.onerror = resetButton;
      await galiAudioPlayer.play();
    } catch (error) {
      console.error("Gali audio error:", error);
      resetButton();
    }
  }

  window.playGaliAudio = playGaliAudio;

  async function tanyaGeminiGali(userMessage, historyArray) {
    const lang = localStorage.getItem("gaulingo_lang") || "en";

    historyArray.push({
      role: "user",
      parts: [{ text: userMessage }],
    });

    try {
      const response = await fetch("/api/gali", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          history: historyArray.slice(-10),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error || `HTTP ${response.status}`);
      }

      const parsed = data?.reply;
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Invalid response from Gali API");
      }

      const reply = {
        intro: parsed.intro || "Try saying this:",
        phrase: parsed.phrase || "Permisi, mau tanya...",
        meaning: parsed.meaning || '"Excuse me, I would like to ask..."',
        tip: parsed.tip || "Say it with a warm smile!",
        chips: Array.isArray(parsed.chips) ? parsed.chips.slice(0, 3) : [],
        audioRequired: parsed.audioRequired !== false,
      };

      historyArray.push({
        role: "model",
        parts: [{ text: JSON.stringify(reply) }],
      });

      return reply;
    } catch (err) {
      console.error("Gemini Gali Error:", err);
      return {
        intro: "Oops, Gali had a connection hiccup:",
        phrase: "Coba sebentar lagi, ya!",
        meaning: '"Please try again in a moment!"',
        tip: `Detail: ${err.message}`,
        chips: [],
        audioRequired: false,
      };
    }
  }

  function buatBubbleGaliHTML(reply) {
    return `
      <div class="flex items-end gap-2.5">
        <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
        <div class="flex-1 flex flex-col gap-2">
          <div class="border border-nila/15 rounded-2xl rounded-bl-xs p-3.5 bg-white shadow-2xs flex flex-col gap-2.5">
            <p class="text-xs text-nila/85">${reply.intro}</p>
            <div style="background-color: var(--color-krem, #f8f1e5)" class="p-3 rounded-xl flex items-center justify-between gap-3">
              <div>
                <p class="font-bold text-nila text-sm">${reply.phrase}</p>
                <p class="text-xs text-nila/65 mt-0.5">${reply.meaning}</p>
              </div>
              <button
                type="button"
                data-gali-speak="${(reply.phrase || "").replace(/"/g, "&quot;")}"
                style="background-color: var(--color-nila, #243b7a); color: #ffffff"
                class="w-9 h-9 rounded-full shrink-0 flex items-center justify-center hover:opacity-90 cursor-pointer"
                aria-label="Dengarkan pengucapan"
                title="Dengarkan pengucapan"
              >
                <i class="ph-fill ph-play text-xs"></i>
              </button>
            </div>
            <p class="text-[11px] text-nila/70 leading-relaxed">${reply.tip}</p>
          </div>
        </div>
      </div>
    `;
  }

  function buatBubbleUserHTML(text) {
    return `
      <div class="flex justify-end">
        <div
          style="background-color: var(--color-nila, #243b7a); color: #ffffff"
          class="px-4 py-2.5 rounded-2xl rounded-br-xs text-xs font-medium max-w-[82%] leading-relaxed"
        >
          ${text}
        </div>
      </div>
    `;
  }

  function buatTypingHTML() {
    return `
      <div class="gali-typing-row flex items-center gap-2.5">
        <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
        <div class="border border-nila/15 rounded-2xl px-4 py-3 bg-white flex items-center gap-1.5">
          <span class="gali-dot"></span>
          <span class="gali-dot"></span>
          <span class="gali-dot"></span>
        </div>
      </div>
    `;
  }

  function ensureGaliChatUI() {
    const isId = (localStorage.getItem("gaulingo_lang") || "en") === "id";

    if (!document.getElementById("gali-floating-trigger")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <button
            id="gali-floating-trigger"
            type="button"
            aria-controls="gali-drawer"
            aria-expanded="false"
            aria-label="${isId ? "Buka chat dengan Gali" : "Open chat with Gali"}"
            class="group fixed right-7 bottom-15 z-50 flex cursor-pointer flex-row-reverse items-center gap-2 border-0 bg-transparent p-0 text-left transition-opacity duration-200 max-md:right-4 max-md:bottom-4"
            data-open-gali
          >
            <span class="gali-avatar-slot h-15 w-15 shrink-0 overflow-hidden rounded-full border-4 border-nila bg-pasir shadow-xl transition-transform group-hover:scale-105"></span>
            <span class="rounded-full bg-white px-4 py-2 text-sm font-bold text-nila shadow-xl transition-colors group-hover:bg-nila group-hover:text-white">
              ${isId ? "Tanya Gali" : "Ask Gali"}
            </span>
          </button>
        `,
      );
    }

    if (!document.getElementById("gali-drawer-backdrop")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div id="gali-drawer-backdrop" class="fixed inset-0 z-50 hidden bg-nila/35"></div>',
      );
    }

    if (!document.getElementById("gali-drawer")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <aside
            id="gali-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="${isId ? "Chat dengan Gali" : "Chat with Gali"}"
            aria-hidden="true"
            class="fixed right-6 bottom-6 z-60 hidden h-160 w-100 max-h-[86vh] flex-col overflow-hidden rounded-3xl border border-nila/10 bg-white shadow-2xl max-md:inset-0 max-md:h-full max-md:max-h-full max-md:w-full max-md:rounded-none"
          >
            <div class="flex shrink-0 items-center justify-between border-b border-nila/10 bg-white px-5 py-4">
              <div class="flex items-center gap-3">
                <div class="gali-avatar-slot h-10 w-10 shrink-0"></div>
                <div>
                  <p class="text-sm font-bold leading-tight text-nila">Gali</p>
                  <p class="mt-0.5 flex items-center gap-1.5 text-xs text-nila/65">
                    <span class="inline-block h-2 w-2 rounded-full bg-hijau"></span>
                    ${isId ? "Online · membalas dalam ID & EN" : "Online · replies in EN & ID"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                id="gali-drawer-close"
                class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-krem text-sm font-bold text-nila hover:opacity-80"
                aria-label="${isId ? "Tutup chat" : "Close chat"}"
              >
                ✕
              </button>
            </div>
            <div id="gali-drawer-body" class="flex flex-1 flex-col gap-3.5 overflow-y-auto bg-white p-5"></div>
            <form id="gali-drawer-form" class="flex shrink-0 items-center gap-2 border-t border-nila/10 bg-white p-3.5">
              <input
                id="gali-drawer-input"
                type="text"
                placeholder="${isId ? "Tanya apa aja ke Gali..." : "Ask Gali anything..."}"
                style="background-color: var(--color-krem, #f8f1e5); border-radius: 9999px;"
                class="w-full rounded-full bg-krem px-4 py-2.5 text-sm text-nila outline-none placeholder:text-nila/45"
              />
              <button
                type="button"
                data-gali-mic="drawer"
                style="background-color: var(--color-krem, #f8f1e5); border-radius: 9999px;"
                class="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-krem text-nila hover:opacity-80"
                aria-label="Voice input"
              >
                <i class="ph ph-microphone text-base"></i>
              </button>
              <button
                type="submit"
                style="background-color: var(--color-nila, #243b7a); color: #ffffff; border-radius: 9999px;"
                class="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-nila text-white hover:opacity-90"
                aria-label="Send message"
              >
                <i class="ph ph-arrow-right text-base"></i>
              </button>
            </form>
          </aside>
        `,
      );
    }
  }

  function initChatbotGali() {
    ensureGaliChatUI();

    document.querySelectorAll(".gali-avatar-slot").forEach((slot) => {
      slot.innerHTML = galiAvatarHTML;
    });

    const inlineContainer = document.getElementById("inline-gali-messages");
    const inlineForm = document.getElementById("inline-gali-form");
    const inlineInput = document.getElementById("inline-gali-input");
    const inlineReset = document.getElementById("inline-gali-reset");

    const drawer = document.getElementById("gali-drawer");
    const backdrop = document.getElementById("gali-drawer-backdrop");
    const drawerBody = document.getElementById("gali-drawer-body");
    const drawerForm = document.getElementById("gali-drawer-form");
    const drawerInput = document.getElementById("gali-drawer-input");
    const drawerClose = document.getElementById("gali-drawer-close");

    [inlineContainer, drawerBody].forEach((box) => {
      if (!box) return;
      box.setAttribute("data-lenis-prevent", "");
      box.setAttribute("data-lenis-prevent-wheel", "");
      box.setAttribute("data-lenis-prevent-touch", "");
      box.style.overscrollBehavior = "contain";
    });

    let inlineHistory = [];
    let drawerHistory = [];
    let drawerHasMessages = false;

    const renderInlineDefault = () => {
      if (!inlineContainer) return;
      inlineHistory = [];
      const isId = (localStorage.getItem("gaulingo_lang") || "en") === "id";

      if (inlineInput) {
        inlineInput.placeholder = isId
          ? "Tanya apa aja ke Gali..."
          : "Ask Gali anything...";
      }

      const defaultReply = isId
        ? {
            intro: "Gampang! Bilang aja gini ke penjualnya:",
            phrase: "Nggak pedas, ya.",
            meaning: '"Tidak pedas, tolong."',
            tip: 'Tips: nambahin kata "ya" di akhir bikin kalimatnya terdengar lebih ramah.',
          }
        : galiFallbackList[0];

      inlineContainer.innerHTML = `
        <div class="flex items-end gap-2.5">
          <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
          <div class="border border-nila/15 rounded-2xl rounded-bl-xs p-3.5 text-xs text-nila/85 max-w-[82%]">
            ${
              isId
                ? "Halo! Aku Gali. Tanya aku gimana cara ngomong apa pun dalam bahasa Indonesia atau daerah."
                : "Halo! I'm Gali. Ask me how to say anything in Indonesian."
            }
          </div>
        </div>
        ${buatBubbleUserHTML(
          isId
            ? "Gimana cara pesan makanan yang nggak pedas?"
            : "How do I ask for food that's not spicy?",
        )}
        ${buatBubbleGaliHTML(defaultReply)}
      `;
    };

    const renderDrawerEmpty = () => {
      if (!drawerBody) return;
      drawerHistory = [];
      drawerHasMessages = false;
      const isId = (localStorage.getItem("gaulingo_lang") || "en") === "id";

      drawerBody.innerHTML = isId
        ? `
        <div class="my-auto flex flex-col items-center text-center gap-3 py-4">
          <div class="w-16 h-16">${galiAvatarHTML}</div>
          <h4 class="font-bold text-nila text-lg">Halo! Aku Gali.</h4>
          <p class="text-xs text-nila/75 max-w-65 leading-relaxed">
            Tanya aku cara ngomong apa aja. Beberapa contoh yang bisa kamu coba:
          </p>
          <div class="w-full flex flex-col gap-2 mt-2">
            <p class="text-[10px] font-bold tracking-wider text-nila/55 uppercase text-left">COBA TANYAKAN</p>
            <button type="button" data-drawer-preset="Gimana cara menawar harga dengan sopan?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">Gimana cara menawar harga dengan sopan?</button>
            <button type="button" data-drawer-preset="Panggilan Bu atau Mbak, kapan pakainya?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">Panggilan Bu atau Mbak, kapan pakainya?</button>
            <button type="button" data-drawer-preset='Gimana cara bilang "nggak usah pakai kantong plastik"?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">Gimana cara bilang "nggak usah pakai kantong plastik"?</button>
            <button type="button" data-drawer-preset='Apa arti kata "kembalian"?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">Apa arti kata "kembalian"?</button>
          </div>
          <p class="text-[10px] text-nila/55 mt-2">Gali bisa saja salah. Pastikan informasi penting dengan warga lokal.</p>
        </div>
      `
        : `
        <div class="my-auto flex flex-col items-center text-center gap-3 py-4">
          <div class="w-16 h-16">${galiAvatarHTML}</div>
          <h4 class="font-bold text-nila text-lg">Hi! I'm Gali.</h4>
          <p class="text-xs text-nila/75 max-w-65 leading-relaxed">
            Ask me how to say anything. A few good ones to start with on this page:
          </p>
          <div class="w-full flex flex-col gap-2 mt-2">
            <p class="text-[10px] font-bold tracking-wider text-nila/55 uppercase text-left">TRY ASKING</p>
            <button type="button" data-drawer-preset="How do I bargain politely?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">How do I bargain politely?</button>
            <button type="button" data-drawer-preset="Bu or Mbak, which one do I use?" class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">Bu or Mbak, which one do I use?</button>
            <button type="button" data-drawer-preset='How do I say "no plastic bag"?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">How do I say "no plastic bag"?</button>
            <button type="button" data-drawer-preset='What does "kembalian" mean?' class="w-full text-left px-4 py-2.5 rounded-full border border-nila/40 text-xs font-semibold text-nila hover:bg-nila hover:text-white transition-colors cursor-pointer">What does "kembalian" mean?</button>
          </div>
          <p class="text-[10px] text-nila/55 mt-2">Gali can make mistakes. Check important info with a local.</p>
        </div>
      `;
    };

    renderInlineDefault();
    renderDrawerEmpty();

    const kirimPesanKe = async (container, text, isDrawer = false) => {
      if (!container || !text.trim()) return;

      if (isDrawer && !drawerHasMessages) {
        drawerHasMessages = true;
        const isId = (localStorage.getItem("gaulingo_lang") || "en") === "id";
        container.innerHTML = `
          <div class="flex items-end gap-2.5">
            <div class="w-7 h-7 shrink-0">${galiAvatarHTML}</div>
            <div class="border border-nila/15 rounded-2xl rounded-bl-xs p-3.5 text-xs text-nila/85 max-w-[82%]">
              ${
                isId
                  ? "Halo! Mau dibantu terjemahin atau belajar frasa apa hari ini?"
                  : "Hi! What phrase would you like to learn or translate today?"
              }
            </div>
          </div>
        `;
      }

      container.insertAdjacentHTML("beforeend", buatBubbleUserHTML(text));
      container.insertAdjacentHTML("beforeend", buatTypingHTML());
      container.scrollTop = container.scrollHeight;

      const historyRef = isDrawer ? drawerHistory : inlineHistory;
      const reply = await tanyaGeminiGali(text, historyRef);

      container.querySelector(".gali-typing-row")?.remove();
      container.insertAdjacentHTML("beforeend", buatBubbleGaliHTML(reply));
      container.scrollTop = container.scrollHeight;
    };

    const openDrawer = (initialQuestion = "") => {
      if (!drawer || !backdrop) return;
      backdrop.style.display = "block";
      drawer.style.display = "flex";
      drawer.setAttribute("aria-hidden", "false");
      document
        .querySelectorAll("[data-open-gali]")
        .forEach((trigger) => trigger.setAttribute("aria-expanded", "true"));
      if (initialQuestion) {
        kirimPesanKe(drawerBody, initialQuestion, true);
      } else {
        drawerInput?.focus();
      }
    };

    const closeDrawer = () => {
      if (!drawer || !backdrop) return;
      backdrop.style.display = "none";
      drawer.style.display = "none";
      drawer.setAttribute("aria-hidden", "true");
      document
        .querySelectorAll("[data-open-gali]")
        .forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    };

    let isSendingInline = false;
    let isSendingDrawer = false;

    const sendInline = async () => {
      if (!inlineInput || isSendingInline) return;
      const val = inlineInput.value.trim();
      if (!val) {
        inlineInput.focus();
        return;
      }
      inlineInput.value = "";
      isSendingInline = true;
      try {
        await kirimPesanKe(inlineContainer, val, false);
      } finally {
        isSendingInline = false;
      }
    };

    const sendDrawer = async () => {
      if (!drawerInput || isSendingDrawer) return;
      const val = drawerInput.value.trim();
      if (!val) {
        drawerInput.focus();
        return;
      }
      drawerInput.value = "";
      isSendingDrawer = true;
      try {
        await kirimPesanKe(drawerBody, val, true);
      } finally {
        isSendingDrawer = false;
      }
    };

    inlineForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      sendInline();
    });

    drawerForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      sendDrawer();
    });

    inlineReset?.addEventListener("click", renderInlineDefault);
    drawerClose?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-gali]");
      if (openBtn) {
        e.preventDefault();
        openDrawer();
        return;
      }

      const anyBtn = e.target.closest("button, a");
      if (
        anyBtn &&
        !anyBtn.closest("#gali-drawer") &&
        !anyBtn.closest("#ai-buddy-section")
      ) {
        const label = anyBtn.textContent.trim().toLowerCase();
        if (
          label === "ask gali" ||
          label === "chat with gali" ||
          label === "tanya gali" ||
          label === "chat dengan gali"
        ) {
          e.preventDefault();
          openDrawer();
          return;
        }
      }

      const presetBtn = e.target.closest("[data-gali-prompt]");
      if (presetBtn) {
        kirimPesanKe(inlineContainer, presetBtn.textContent.trim(), false);
        return;
      }

      const drawerPreset = e.target.closest("[data-drawer-preset]");
      if (drawerPreset) {
        kirimPesanKe(drawerBody, drawerPreset.dataset.drawerPreset, true);
        return;
      }

      const speakBtn = e.target.closest("[data-gali-speak]");
      if (speakBtn) {
        playGaliAudio(speakBtn.dataset.galiSpeak, 1, speakBtn);
        return;
      }

      const clickedFormBtn = e.target.closest(
        "#inline-gali-form button, #gali-drawer-form button",
      );
      if (clickedFormBtn) {
        const isMicBtn =
          clickedFormBtn.hasAttribute("data-gali-mic") ||
          Boolean(clickedFormBtn.querySelector(".ph-microphone, .ph-mic"));

        if (!isMicBtn) {
          e.preventDefault();
          if (clickedFormBtn.closest("#gali-drawer-form")) {
            sendDrawer();
          } else {
            sendInline();
          }
          return;
        }
      }

      const micBtn =
        e.target.closest("[data-gali-mic]") ||
        (clickedFormBtn?.querySelector(".ph-microphone, .ph-mic")
          ? clickedFormBtn
          : null);

      if (micBtn) {
        e.preventDefault();
        const isDrawer =
          micBtn.dataset.galiMic === "drawer" ||
          Boolean(micBtn.closest("#gali-drawer-form"));
        const targetInput = isDrawer ? drawerInput : inlineInput;
        const currentUiLang = localStorage.getItem("gaulingo_lang") || "en";
        const oldPlaceholder =
          targetInput?.placeholder ||
          (currentUiLang === "id"
            ? "Tanya apa aja ke Gali..."
            : "Ask Gali anything...");

        if (window._galiActiveRecorder) {
          window._galiActiveRecorder.stop();
          return;
        }

        if (window._galiActiveRec) {
          window._galiActiveRec.stop();
          return;
        }

        const startMediaRecorder = async () => {
          if (!navigator.mediaDevices?.getUserMedia) {
            if (targetInput) {
              targetInput.placeholder =
                "Browser ini tidak mendukung akses mikrofon";
            }
            return;
          }

          try {
            const stream = await navigator.mediaDevices.getUserMedia({
              audio: true,
            });
            const chunks = [];
            const recorder = new MediaRecorder(stream);
            window._galiActiveRecorder = recorder;

            micBtn.style.backgroundColor = "#b54927";
            micBtn.style.color = "#ffffff";
            if (targetInput) {
              targetInput.value = "";
              targetInput.placeholder =
                currentUiLang === "id"
                  ? "Lagi ngerekam... klik mic lagi kalau udah selesai"
                  : "Recording... click mic again when done";
            }

            recorder.ondataavailable = (ev) => {
              if (ev.data && ev.data.size > 0) chunks.push(ev.data);
            };

            recorder.onstop = async () => {
              window._galiActiveRecorder = null;
              stream.getTracks().forEach((t) => t.stop());
              micBtn.style.backgroundColor = "#f8f1e5";
              micBtn.style.color = "#243b7a";

              const rawMime = recorder.mimeType || "audio/webm";
              const audioBlob = new Blob(chunks, { type: rawMime });

              if (audioBlob.size < 500) {
                if (targetInput) targetInput.placeholder = oldPlaceholder;
                return;
              }

              if (targetInput) {
                targetInput.placeholder =
                  currentUiLang === "id"
                    ? "Lagi ngubah suara jadi teks..."
                    : "Transcribing your voice...";
              }

              try {
                const audioBase64 = await new Promise((resolve, reject) => {
                  const reader = new FileReader();
                  reader.onloadend = () =>
                    resolve(String(reader.result).split(",")[1]);
                  reader.onerror = reject;
                  reader.readAsDataURL(audioBlob);
                });

                const res = await fetch("/api/gali", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    mode: "transcribe",
                    audioBase64,
                    mimeType: rawMime,
                  }),
                });

                const data = await res.json().catch(() => ({}));
                if (!res.ok)
                  throw new Error(data.error || `HTTP ${res.status}`);

                if (targetInput) {
                  targetInput.placeholder = oldPlaceholder;
                  if (data.transcript) {
                    targetInput.value = data.transcript;
                    targetInput.focus();
                  }
                }
              } catch (_) {
                if (targetInput) {
                  targetInput.placeholder =
                    "Suara belum ketangkep, coba ulang atau ketik ya";
                }
              }
            };

            recorder.start();
          } catch (permErr) {
            if (targetInput) {
              targetInput.placeholder =
                permErr.name === "NotFoundError"
                  ? "Mikrofon nggak kedeteksi di perangkat ini"
                  : "Izin mic ditolak — aktifin browser di System Settings Mac";
            }
          }
        };

        startMediaRecorder();
        return;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer?.style.display === "flex") {
        closeDrawer();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbotGali);
  } else {
    initChatbotGali();
  }
})();

(() => {
  const LANGUAGES = [
    ["Minang", "West Sumatra"],
    ["Bali", "Bali"],
    ["Sunda", "West Java"],
    ["Bugis", "South Sulawesi"],
    ["Jawa", "Central & East Java"],
    ["Batak", "North Sumatra"],
    ["Betawi", "Jakarta"],
    ["Banjar", "South Kalimantan"],
    ["Papua", "Papua"],
    ["Makassar", "South Sulawesi"],
  ];

  const regionSubtitles = {
    en: {
      Minang: "West Sumatra",
      Bali: "Bali",
      Sunda: "West Java",
      Bugis: "South Sulawesi",
      Jawa: "Central & East Java",
      Batak: "North Sumatra",
      Betawi: "Jakarta",
      Banjar: "South Kalimantan",
      Papua: "Papua",
      Makassar: "South Sulawesi",
    },
    id: {
      Minang: "Sumatra Barat",
      Bali: "Bali",
      Sunda: "Jawa Barat",
      Bugis: "Sulawesi Selatan",
      Jawa: "Jawa Tengah & Timur",
      Batak: "Sumatra Utara",
      Betawi: "Jakarta",
      Banjar: "Kalimantan Selatan",
      Papua: "Papua",
      Makassar: "Sulawesi Selatan",
    },
  };

  const switcher = document.getElementById("lang-switcher");
  const daerahMenu = document.getElementById("daerah-menu");
  const chevron = document.getElementById("daerah-chevron");
  const btnId = document.getElementById("btn-indonesia");
  const btnDaerah = document.getElementById("btn-daerah");
  const label = document.getElementById("daerah-label");
  const list = document.getElementById("daerah-list");
  if (!switcher || !list) return;

  let isOpen = false;
  let isDaerah = false;
  let selectedDaerah = "Sunda";
  const uiLang = localStorage.getItem("gaulingo_lang") || "en";
  const subMap = regionSubtitles[uiLang] || regionSubtitles.en;

  list.innerHTML = LANGUAGES.map(
    ([lang, region]) => `
      <button type="button" onclick="selectDaerah('${lang}')" data-lang="${lang}" class="daerah-item w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between transition-colors cursor-pointer text-nila hover:bg-nila/5">
        <p class="lang-name font-medium">${lang}</p>
        <div class="flex items-center gap-2 text-xs">
          <p>${subMap[lang] || region}</p>
          <i class="ph-bold ph-check check-icon text-sm hidden"></i>
        </div>
      </button>
    `,
  ).join("");

  function syncUI() {
    btnId.className = `px-4 py-1.5 rounded-full font-medium leading-6 transition-colors cursor-pointer ${!isDaerah ? "bg-nila text-white" : "text-nila hover:bg-nila/10"}`;
    btnDaerah.className = `px-4 py-1.5 rounded-full font-medium leading-6 flex items-center gap-1.5 transition-colors cursor-pointer ${isDaerah ? "bg-nila text-white" : `text-nila hover:bg-nila/10 ${isOpen ? "bg-nila/10" : ""}`}`;
    label.textContent = selectedDaerah;

    list.querySelectorAll(".daerah-item").forEach((item) => {
      const active = isDaerah && item.dataset.lang === selectedDaerah;
      item.className = `daerah-item w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between transition-colors cursor-pointer ${
        active ? "bg-nila text-white shadow-xs" : "text-nila hover:bg-nila/5"
      }`;
      item.querySelector(".lang-name").className =
        `lang-name ${active ? "font-semibold" : "font-medium"}`;
      item.querySelector(".check-icon").classList.toggle("hidden", !active);
    });
  }

  window.toggleDropdown = (force) => {
    isOpen = typeof force === "boolean" ? force : !isOpen;
    daerahMenu.classList.toggle("grid-rows-[1fr]", isOpen);
    daerahMenu.classList.toggle("grid-rows-[0fr]", !isOpen);
    daerahMenu.classList.toggle("opacity-100", isOpen);
    daerahMenu.classList.toggle("opacity-0", !isOpen);
    daerahMenu.classList.toggle("visible", isOpen);
    daerahMenu.classList.toggle("invisible", !isOpen);
    daerahMenu.classList.toggle("pointer-events-auto", isOpen);
    daerahMenu.classList.toggle("pointer-events-none", !isOpen);
    chevron.classList.toggle("rotate-180", isOpen);
    btnDaerah.setAttribute("aria-expanded", String(isOpen));
    syncUI();
  };

  window.selectIndonesia = () => {
    isDaerah = false;
    toggleDropdown(false);
  };
  window.selectDaerah = (lang) => {
    isDaerah = true;
    selectedDaerah = lang;
    toggleDropdown(false);
  };

  document.addEventListener("click", (e) => {
    if (!switcher.contains(e.target) && isOpen) toggleDropdown(false);
  });
})();

(() => {
  if (!window.location.pathname.includes("stall")) return;

  const stallPhrasesData = {
    Indonesia: [
      { phrase: "Berapa harganya?", phonetic: "beh-RAH-pah har-GAH-nyah", en: "“How much is this?”", id: "“Sabaraha hargana?” (Sunda)", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Boleh kurang?", phonetic: "BO-leh KOO-rang", en: "“Can it be cheaper?”", id: "“Tiasa kirang?” (Sunda)", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Saya mau yang ini.", phonetic: "SAH-yah mau yang EE-nee", en: "“I would like this one.”", id: "“Abdi hoyong nu ieu.” (Sunda)", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Nggak pedas, ya.", phonetic: "ngGAK puh-DAHS yah", en: "“Not spicy, please.”", id: "“Teu lada, nya.” (Sunda)", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Totalnya berapa?", phonetic: "toh-TAL-nyah beh-RAH-pah", en: "“What is the total?”", id: "“Jumlahna sabaraha?” (Sunda)", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Terima kasih, Bu!", phonetic: "teh-REE-mah KAH-see boo", en: "“Thank you, ma’am!”", id: "“Hatur nuhun, Bu!” (Sunda)", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Sunda: [
      { phrase: "Sabaraha hargana?", phonetic: "sah-bah-RAH-hah har-GAH-nah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Tiasa kirang?", phonetic: "tee-AH-sah KEE-rang", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Abdi hoyong nu ieu.", phonetic: "AB-dee HO-yong noo EE-euh", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Teu lada, nya.", phonetic: "teuh LAH-dah nyah", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Jumlahna sabaraha?", phonetic: "joom-LAH-nah sah-bah-RAH-hah", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Hatur nuhun, Bu!", phonetic: "HAH-toor NOO-hoon boo", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Jawa: [
      { phrase: "Pinten regine?", phonetic: "PIN-ten reh-GEE-neh", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Saged kirang?", phonetic: "SAH-ged KEE-rang", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Kula badhe ingkang niki.", phonetic: "KOO-law BAH-deh ING-kang NEE-kee", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Mboten pedhes, nggih.", phonetic: "MBOH-ten PUH-des nggih", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Sedaya pinten?", phonetic: "seh-DAW-yaw PIN-ten", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Matur nuwun, Bu!", phonetic: "MAH-toor NOO-woon boo", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Minang: [
      { phrase: "Bara haragonyo?", phonetic: "BAH-rah hah-rah-GO-nyo", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Buliah kurang?", phonetic: "BOO-lee-ah KOO-rang", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Ambo nio nan iko.", phonetic: "AM-bo NEE-o nan EE-ko", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Indak padeh, yo.", phonetic: "IN-dak PAH-deh yo", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Bara kasadonyo?", phonetic: "BAH-rah kah-sah-DO-nyo", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Tarimo kasih, Bu!", phonetic: "tah-REE-mo KAH-sih boo", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Bali: [
      { phrase: "Kuda ajine?", phonetic: "KOO-dah ah-JEE-neh", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Dados kirangin?", phonetic: "DAH-dos kee-RAH-ngin", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Tiang kayun sane niki.", phonetic: "TEE-ang KAH-yoon SAH-neh NEE-kee", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Ten lalah, nggih.", phonetic: "ten LAH-lah nggih", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Kuda sami?", phonetic: "KOO-dah SAH-mee", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Suksma, Bu!", phonetic: "SOOK-smah boo", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Betawi: [
      { phrase: "Berapaan harganya?", phonetic: "beh-RAH-pah-an har-GAH-nyah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Boleh kurang kagak?", phonetic: "BO-leh KOO-rang KAH-gak", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Aye mau nyang ini.", phonetic: "AH-yeh mau nyang EE-nee", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Kagak pedes, ye.", phonetic: "KAH-gak PUH-des yeh", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Semuanya berapaan?", phonetic: "seh-MOO-ah-nyah beh-RAH-pah-an", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Makasih ye, Mpok!", phonetic: "mah-KAH-sih yeh mpok", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Batak: [
      { phrase: "Sadia argana?", phonetic: "sah-DEE-ah ar-GAH-nah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Boi do morot?", phonetic: "BO-ee do MO-rot", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Na on do na huallang.", phonetic: "nah ON do nah hoo-AL-lang", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Unang pola pedas, da.", phonetic: "OO-nang PO-lah PUH-das dah", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Sadia sude?", phonetic: "sah-DEE-ah SOO-deh", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Mauliate, Inang!", phonetic: "mau-lee-AH-teh EE-nang", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Bugis: [
      { phrase: "Siaga ellinna?", phonetic: "see-AH-gah el-LIN-nah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Weddingngi rikurang?", phonetic: "wed-DING-ngee ree-KOO-rang", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Iyae uelo.", phonetic: "ee-YAH-eh oo-EH-lo", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Aja mapeddi, di.", phonetic: "AH-jah mah-PED-dee dee", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Siaga maneng?", phonetic: "see-AH-gah MAH-neng", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Tarima kasi, Indo!", phonetic: "tah-REE-mah KAH-see IN-do", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Banjar: [
      { phrase: "Barapa harganya?", phonetic: "bah-RAH-pah har-GAH-nyah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Kawa kurang lah?", phonetic: "KAH-wah KOO-rang lah", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Ulun handak nang ini.", phonetic: "OO-loon HAN-dak nang EE-nee", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Kada padas, lah.", phonetic: "KAH-dah PAH-das lah", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Barapa samunyaan?", phonetic: "bah-RAH-pah sah-moo-NYAH-an", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Tarima kasih, Acil!", phonetic: "tah-REE-mah KAH-sih AH-chil", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Papua: [
      { phrase: "Berapa de pu harga?", phonetic: "beh-RAH-pah deh poo HAR-gah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Bisa kurang ka?", phonetic: "BEE-sah KOO-rang kah", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Sa mau yang ini.", phonetic: "sah MAU yang EE-nee", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Tra usah pedis, e.", phonetic: "trah OO-sah PUH-dis eh", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Semua berapa?", phonetic: "seh-MOO-ah beh-RAH-pah", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Terima kasih, Mama!", phonetic: "teh-REE-mah KAH-sih MAH-mah", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
    Makassar: [
      { phrase: "Siapa ballinna?", phonetic: "see-AH-pah bal-LIN-nah", en: "“How much is this?”", id: "“Berapa harganya?”", tagEn: "Asking price", tagId: "Menanyakan harga" },
      { phrase: "Kullei nikurangi?", phonetic: "kool-LEH-ee nee-koo-RAH-ngee", en: "“Can it be cheaper?”", id: "“Boleh kurang?”", tagEn: "Bargaining", tagId: "Menawar" },
      { phrase: "Kueroki anne.", phonetic: "koo-eh-RO-kee AN-neh", en: "“I would like this one.”", id: "“Saya mau yang ini.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Teaki pedisi, di.", phonetic: "teh-AH-kee peh-DEE-see dee", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", tagEn: "Ordering", tagId: "Memesan" },
      { phrase: "Siapa ngaseng?", phonetic: "see-AH-pah NGAH-seng", en: "“What is the total?”", id: "“Totalnya berapa?”", tagEn: "Paying", tagId: "Membayar" },
      { phrase: "Tarima kasi, Daeng!", phonetic: "tah-REE-mah KAH-see DAH-eng", en: "“Thank you, ma’am!”", id: "“Terima kasih, Bu!”", tagEn: "Politeness", tagId: "Kesopanan" },
    ],
  };

  let activeDialect = "Indonesia";

  function renderStallPhrases() {
    const listItems = document.querySelectorAll("main ol > li");
    if (!listItems.length) return;

    const uiLang = localStorage.getItem("gaulingo_lang") || "en";
    const phrases = stallPhrasesData[activeDialect] || stallPhrasesData.Indonesia;

    listItems.forEach((li, idx) => {
      const item = phrases[idx];
      if (!item) return;

      const heading = li.querySelector("h3");
      const metaPs = li.querySelectorAll("div > div > p");
      const playBtn = li.querySelector("button");

      if (heading) heading.textContent = item.phrase;
      if (metaPs[0]) metaPs[0].textContent = uiLang === "id" ? item.id : item.en;
      if (metaPs[1]) metaPs[1].textContent = item.phonetic;
      if (metaPs[2]) metaPs[2].textContent = uiLang === "id" ? item.tagId : item.tagEn;

      if (playBtn) {
        playBtn.onclick = (e) => {
          e.stopPropagation();
          if (window.playGaliAudio) {
            window.playGaliAudio(item.phrase, 1, playBtn);
          }
        };
      }
    });
  }

  function initStallSwitcher() {
    const btnIndo = document.getElementById("btn-indonesia");
    const daerahLabel = document.getElementById("daerah-label");
    const daerahList = document.getElementById("daerah-list");

    if (btnIndo) {
      btnIndo.addEventListener("click", () => {
        activeDialect = "Indonesia";
        renderStallPhrases();
      });
    }

    if (daerahList) {
      daerahList.addEventListener("click", () => {
        setTimeout(() => {
          const picked = daerahLabel ? daerahLabel.textContent.trim() : "Sunda";
          if (stallPhrasesData[picked]) {
            activeDialect = picked;
            renderStallPhrases();
          }
        }, 0);
      });
    }

    renderStallPhrases();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStallSwitcher);
  } else {
    initStallSwitcher();
  }
})();

(() => {
  if (!document.getElementById("hiw-clean-anim")) {
    const style = document.createElement("style");
    style.id = "hiw-clean-anim";
    style.textContent = `
      .how-step-btn {
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                    background-color 0.25s ease,
                    color 0.25s ease,
                    box-shadow 0.25s ease;
      }
      .how-step-btn:hover {
        transform: translateX(4px);
      }
      .how-step-btn:active {
        transform: scale(0.98);
      }
      .how-step-panel.hiw-enter {
        animation: hiwPanelIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes hiwPanelIn {
        from { opacity: 0; transform: translateY(16px) scale(0.985); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .how-step-panel.hiw-enter .grid > div,
      .how-step-panel.hiw-enter [data-quiz-option] {
        opacity: 0;
        animation: hiwItemIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .how-step-panel.hiw-enter .grid > div:nth-child(1),
      .how-step-panel.hiw-enter [data-quiz-option]:nth-child(1) { animation-delay: 0.05s; }
      .how-step-panel.hiw-enter .grid > div:nth-child(2),
      .how-step-panel.hiw-enter [data-quiz-option]:nth-child(2) { animation-delay: 0.10s; }
      .how-step-panel.hiw-enter .grid > div:nth-child(3),
      .how-step-panel.hiw-enter [data-quiz-option]:nth-child(3) { animation-delay: 0.15s; }
      .how-step-panel.hiw-enter .grid > div:nth-child(4) { animation-delay: 0.20s; }
      .how-step-panel.hiw-enter .grid > div:nth-child(5) { animation-delay: 0.25s; }
      .how-step-panel.hiw-enter .grid > div:nth-child(6) { animation-delay: 0.30s; }
      @keyframes hiwItemIn {
        from { opacity: 0; transform: translateY(12px) scale(0.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
    `;
    document.head.appendChild(style);
  }

  function animatePanel(stepNum) {
    const panel = document.querySelector(`[data-step-panel="${stepNum}"]`);
    if (!panel) return;
    panel.classList.remove("hiw-enter");
    requestAnimationFrame(() => panel.classList.add("hiw-enter"));
  }

  function initHowPanelAnim() {
    animatePanel("1");
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-step-btn]");
      if (!btn) return;
      animatePanel(btn.dataset.stepBtn);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHowPanelAnim);
  } else {
    initHowPanelAnim();
  }
})();

(() => {
  const SEARCH_DATA = {
    situations: [
      { id: "warung", title: "STALL", sub: "Warung, kiosk and small shops · 6 phrases", keywords: "warung stall toko beli jajan price harga", icon: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M9 20v-5h6v5"/></svg>`, href: "/situations/stall.html" },
      { id: "sekolah", title: "SCHOOL", sub: "In class, with teachers and classmates", keywords: "sekolah school kelas guru teacher belajar", icon: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10l-10-5L2 10l10 5 10-5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>`, href: "/situations/school.html" },
      { id: "angkot", title: "MINIBUS", sub: "Angkot, ojek and buses · 6 phrases", keywords: "angkot minibus ojek bus transport perjalanan", icon: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 11h18"/><path d="M7 18v2"/><path d="M17 18v2"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/></svg>`, href: "/situations/minibus.html" },
      { id: "makanan", title: "FOOD", sub: "Warung makan and food stalls · 6 phrases", keywords: "makanan food makan warung pedas order pesan", icon: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7"/></svg>`, href: "/situations/food.html" },
      { id: "ngobrol", title: "SMALL TALK", sub: "Meeting new people · 10 phrases", keywords: "ngobrol santai small talk perkenalan kenalan", icon: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`, href: "/situations/small-talk.html" },
      { id: "darurat", title: "EMERGENCY", sub: "When you need help, fast · 6 phrases", keywords: "darurat urgent emergency tolong help bahaya", icon: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, href: "/situations/emergency.html" },
    ],
    phrases: [
      { id: "Berapa harganya?", en: '"How much is this?" · ask the price at a warung', tag: "STALL", keywords: "berapa harga how much price warung stall beli buy" },
      { id: "Boleh kurang?", en: '"Can it be cheaper?" · polite bargaining', tag: "STALL", keywords: "boleh kurang murah discount bargain warung stall beli buy" },
      { id: "Saya mau beli ini.", en: '"I want to buy this." · ordering at a kiosk', tag: "STALL", keywords: "saya mau beli ini want to buy warung stall" },
      { id: "Bungkus, ya.", en: '"To go / takeaway, please."', tag: "STALL", keywords: "bungkus takeaway to go beli buy warung makanan" },
      { id: "Kembaliannya pas.", en: '"Keep the change / exact change."', tag: "STALL", keywords: "kembalian pas bayar pay change warung" },
      { id: "Permisi, Pak / Bu.", en: '"Excuse me, Sir / Ma\'am." · polite to teachers', tag: "SCHOOL", keywords: "permisi pak bu excuse me guru teacher sekolah school" },
      { id: "Boleh pinjam pulpen?", en: '"Can I borrow a pen?" · asking classmates', tag: "SCHOOL", keywords: "boleh pinjam pulpen borrow pen sekolah school" },
      { id: "Saya belum paham.", en: '"I don\'t understand yet." · during class', tag: "SCHOOL", keywords: "belum paham mengerti understand sekolah school belajar study" },
      { id: "Boleh ke toilet?", en: '"May I go to the restroom?"', tag: "SCHOOL", keywords: "boleh ke toilet restroom kamar mandi izin sekolah school" },
      { id: "Kiri, Bang!", en: '"Stop here, please!" · say it to the angkot driver', tag: "MINIBUS", keywords: "kiri bang stop berhenti angkot minibus" },
      { id: "Ongkosnya berapa?", en: '"How much is the fare?"', tag: "MINIBUS", keywords: "ongkos berapa bayar pay fare how much angkot minibus" },
      { id: "Lewat Pasar Baru?", en: '"Does this pass by Pasar Baru?" · checking route', tag: "MINIBUS", keywords: "lewat mana arah route go to angkot minibus" },
      { id: "Naik dari sini.", en: '"Getting on from here."', tag: "MINIBUS", keywords: "naik get on angkot minibus" },
      { id: "Turun di depan.", en: '"Getting off ahead."', tag: "MINIBUS", keywords: "turun get off stop berhenti angkot minibus" },
      { id: "Nggak pedas, ya.", en: '"Not spicy, please." · ordering food', tag: "FOOD", keywords: "nggak tidak pedas not spicy makan makanan food pesan order" },
      { id: "Pesan satu porsi.", en: '"Order one portion, please."', tag: "FOOD", keywords: "pesan order satu porsi makan makanan food" },
      { id: "Enak banget!", en: '"Really delicious!" · complimenting the food', tag: "FOOD", keywords: "enak banget delicious tasty makan makanan food" },
      { id: "Minta air putih.", en: '"Can I have some water?"', tag: "FOOD", keywords: "minta air putih minum drink water makanan food" },
      { id: "Kenalin, aku Sam.", en: '"Hi, I\'m Sam." · casual introduction', tag: "SMALL TALK", keywords: "kenalin perkenalan introduce nama name ngobrol small talk" },
      { id: "Lagi sibuk nggak?", en: '"Are you busy right now?"', tag: "SMALL TALK", keywords: "lagi sibuk busy ngobrol small talk" },
      { id: "Mau ke mana?", en: '"Where are you going?" · friendly Indonesian greeting', tag: "SMALL TALK", keywords: "mau ke mana where going jalan ngobrol small talk" },
      { id: "Sudah makan belum?", en: '"Have you eaten yet?" · common way to show care', tag: "SMALL TALK", keywords: "sudah makan belum eaten ngobrol small talk" },
      { id: "Tolong!", en: '"Help!" · calling for urgent assistance', tag: "URGENT", keywords: "tolong help darurat urgent bahaya" },
      { id: "Di mana rumah sakit terdekat?", en: '"Where is the nearest hospital?"', tag: "URGENT", keywords: "di mana rumah sakit hospital dokter darurat urgent" },
      { id: "Bisa pinjam telepon?", en: '"Can I borrow your phone?" · in an emergency', tag: "URGENT", keywords: "pinjam telepon hp call phone darurat urgent" },
      { id: "Berapa?", en: '"How much?" · works in any situation', tag: "EVERYWHERE", keywords: "berapa how much price" },
      { id: "Terima kasih.", en: '"Thank you." · works in any situation', tag: "EVERYWHERE", keywords: "terima kasih makasih thank you thanks" },
      { id: "Permisi.", en: '"Excuse me." · polite anywhere in Indonesia', tag: "EVERYWHERE", keywords: "permisi excuse me sorry maaf" },
      { id: "Hatur nuhun pisan!", en: '"Thank you very much!" · Sundanese', tag: "SUNDA", keywords: "hatur nuhun pisan terima kasih thank you sunda bandung" },
      { id: "Nepangkeun, abdi Sam.", en: '"Let me introduce myself, I\'m Sam." · Sundanese', tag: "SUNDA", keywords: "nepangkeun abdi kenalan introduce sunda bandung" },
      { id: "Matur nuwun sanget.", en: '"Thank you very much." · Javanese (Jogja/Solo)', tag: "JAWA", keywords: "matur nuwun terima kasih thank you jawa jogja yogyakarta solo" },
      { id: "Pinten reginipun?", en: '"How much is the price?" · Javanese (Krama)', tag: "JAWA", keywords: "pinten berapa harga how much jawa jogja yogyakarta" },
      { id: "Suksma.", en: '"Thank you." · Balinese', tag: "BALI", keywords: "suksma terima kasih thank you bali denpasar ubud" },
      { id: "Bara hargana?", en: '"How much is it?" · Makassar', tag: "MAKASSAR", keywords: "bara harga berapa how much makassar sulawesi" },
      { id: "Tarimo kasih.", en: '"Thank you." · Minangkabau', tag: "MINANG", keywords: "tarimo kasih terima kasih thank you padang minang sumbar" },
      { id: "Horas!", en: '"Hello / Greetings!" · Batak', tag: "BATAK", keywords: "horas halo hello batak medan sumut" },
      { id: "Makasih ye, Bang!", en: '"Thanks a lot, brother!" · Betawi', tag: "BETAWI", keywords: "makasih ye bang terima kasih thank you betawi jakarta" },
    ],
    cities: [
      { city: "Jakarta", lang: "Betawi", desc: "Spoken in Jakarta. Shows Betawi next to Indonesian on all 6 situations.", keywords: "jakarta betawi jkt" },
      { city: "Bandung", lang: "Sunda", desc: "Spoken in Bandung and across West Java. Shows Sundanese next to Indonesian.", keywords: "bandung sunda west java jawa barat bogor" },
      { city: "Yogyakarta", lang: "Jawa", desc: "Spoken in Jogja, Solo, and Central/East Java. Shows Javanese next to Indonesian.", keywords: "yogyakarta jogja solo semarang surabaya jawa javanese" },
      { city: "Bali", lang: "Bali", desc: "Spoken in Denpasar, Ubud, and across Bali. Shows Balinese next to Indonesian.", keywords: "bali denpasar ubud canggu balinese" },
      { city: "Padang", lang: "Minang", desc: "Spoken in Padang and West Sumatra. Shows Minangkabau next to Indonesian.", keywords: "padang minang bukittinggi sumbar" },
      { city: "Medan", lang: "Batak", desc: "Spoken in Medan and North Sumatra. Shows Batak greetings next to Indonesian.", keywords: "medan batak toba sumut" },
      { city: "Makassar", lang: "Makassar", desc: "Spoken in Makassar and South Sulawesi. Shows local phrases next to Indonesian.", keywords: "makassar sulawesi sulsel bugis" },
    ],
  };

  function highlightText(text, query) {
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return text.replace(
      new RegExp(`(${escaped})`, "gi"),
      '<strong class="font-bold text-nila">$1</strong>',
    );
  }

  function initSmartSearch() {
    const input =
      document.getElementById("search") ||
      document.querySelector('input[type="search"]') ||
      document.querySelector('input[placeholder*="Search"]') ||
      document.querySelector('input[placeholder*="Cari"]');
    if (!input) return;

    const anchor = input.closest("form") || input.parentElement;
    if (!anchor) return;

    const dropdown = document.createElement("div");
    dropdown.className =
      "hidden fixed z-[99999] rounded-3xl border border-nila/10 bg-white p-5 shadow-2xl max-h-[65vh] overflow-y-auto";
    dropdown.style.backgroundColor = "#ffffff";
    dropdown.setAttribute("data-lenis-prevent", "");
    dropdown.setAttribute("data-lenis-prevent-wheel", "");
    dropdown.setAttribute("data-lenis-prevent-touch", "");
    dropdown.style.overscrollBehavior = "contain";
    document.body.appendChild(dropdown);

    const setPageScroll = (locked) => {
      document.documentElement.style.overflow = locked ? "hidden" : "";
      if (typeof lenis !== "undefined" && lenis) {
        locked ? lenis.stop() : lenis.start();
      }
    };

    const stopWheelOutside = (e) => {
      if (
        !dropdown.classList.contains("hidden") &&
        !dropdown.contains(e.target)
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("wheel", stopWheelOutside, {
      capture: true,
      passive: false,
    });
    window.addEventListener("touchmove", stopWheelOutside, {
      capture: true,
      passive: false,
    });

    const positionDropdown = () => {
      const rect = anchor.getBoundingClientRect();
      dropdown.style.top = `${rect.bottom + 12}px`;
      dropdown.style.left = `${rect.left}px`;
      dropdown.style.width = `${rect.width}px`;
    };

    const closeDropdown = () => {
      dropdown.classList.add("hidden");
      setPageScroll(false);
    };

    const openDropdown = () => {
      positionDropdown();
      dropdown.classList.remove("hidden");
      setPageScroll(true);
    };

    const renderResults = (rawQuery) => {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        dropdown.innerHTML = "";
        closeDropdown();
        return;
      }

      const isId = (localStorage.getItem("gaulingo_lang") || "en") === "id";

      const sitIdMap = {
        warung: { title: "WARUNG", sub: "Warung, kios, dan toko kecil · 6 frasa" },
        sekolah: { title: "SEKOLAH", sub: "Di kelas, bersama guru dan teman" },
        angkot: { title: "ANGKOT", sub: "Angkot, ojek, dan bus · 6 frasa" },
        makanan: { title: "MAKANAN", sub: "Warung makan dan jajanan · 6 frasa" },
        ngobrol: { title: "NGOBROL SANTAI", sub: "Kenalan dengan orang baru · 10 frasa" },
        darurat: { title: "DARURAT", sub: "Saat butuh bantuan cepat · 6 frasa" },
      };

      const tagIdMap = {
        STALL: "WARUNG",
        SCHOOL: "SEKOLAH",
        MINIBUS: "ANGKOT",
        FOOD: "MAKANAN",
        "SMALL TALK": "NGOBROL",
        URGENT: "DARURAT",
        EVERYWHERE: "UMUM",
      };

      const matchedCities = SEARCH_DATA.cities.filter((c) =>
        `${c.city} ${c.lang} ${c.desc} ${c.keywords}`.toLowerCase().includes(q),
      );
      const matchedSituations = SEARCH_DATA.situations.filter((s) =>
        `${s.title} ${s.sub} ${s.keywords}`.toLowerCase().includes(q),
      );
      const matchedPhrases = SEARCH_DATA.phrases.filter((p) =>
        `${p.id} ${p.en} ${p.tag} ${p.keywords}`.toLowerCase().includes(q),
      );

      if (
        !matchedCities.length &&
        !matchedSituations.length &&
        !matchedPhrases.length
      ) {
        dropdown.innerHTML = `
          <div class="py-6 text-center text-sm text-nila/60">
            ${isId ? "Tidak ada hasil untuk" : "No results found for"} "<span class="font-semibold text-nila">${rawQuery}</span>"
          </div>
        `;
        openDropdown();
        return;
      }

      let html = '<div class="flex flex-col gap-4">';

      if (matchedCities.length) {
        html += `<div class="flex flex-col gap-2">`;
        html += `<p class="text-[11px] font-bold uppercase tracking-wider text-nila/60 px-1">${isId ? "Bahasa Daerah" : "Local Language"}</p>`;
        html += matchedCities
          .slice(0, 2)
          .map((c) => {
            const descText = isId
              ? `Dipakai di ${c.city}. Menampilkan bahasa ${c.lang} di semua 6 situasi.`
              : c.desc;
            return `
          <div style="background-color: #F8F1E5; border: none;" class="flex items-center justify-between gap-3 p-3.5 rounded-2xl">
            <div class="flex items-center gap-3 min-w-0">
              <div style="background-color: #DCE5F5;" class="w-10 h-10 rounded-xl text-nila flex items-center justify-center shrink-0">
                <i class="ph ph-map-pin text-lg"></i>
              </div>
              <div class="min-w-0">
                <p class="font-bold text-sm text-nila">${c.lang}</p>
                <p class="text-xs text-nila/75 truncate">${highlightText(descText, rawQuery)}</p>
              </div>
            </div>
            <button type="button" data-city="${c.lang}" style="background-color: #243B7A; color: #FFFFFF; padding: 8px 16px;" class="rounded-full text-xs font-semibold shrink-0 hover:opacity-90 transition-opacity cursor-pointer">
              ${isId ? `Pakai ${c.lang}` : `Use ${c.lang}`}
            </button>
          </div>
        `;
          })
          .join("");
        html += `</div>`;
      }

      if (matchedSituations.length) {
        html += `<div class="flex flex-col gap-2">`;
        html += `<p class="text-[11px] font-bold uppercase tracking-wider text-nila/60 px-1">${isId ? "Situasi" : "Situations"}</p>`;
        html += matchedSituations
          .slice(0, 3)
          .map((s) => {
            const title =
              isId && sitIdMap[s.id] ? sitIdMap[s.id].title : s.title;
            const sub = isId && sitIdMap[s.id] ? sitIdMap[s.id].sub : s.sub;
            return `
          <a href="${s.href}" class="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-nila/5 transition-colors">
            <div style="background-color: #DCE5F5;" class="w-10 h-10 rounded-xl text-nila flex items-center justify-center shrink-0">
              ${s.icon}
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-bold text-sm text-nila">${highlightText(title, rawQuery)}</p>
              <p class="text-xs text-nila/70 truncate">${highlightText(sub, rawQuery)}</p>
            </div>
          </a>
        `;
          })
          .join("");
        html += `</div>`;
      }

      if (matchedPhrases.length) {
        const phraseLabel = matchedCities.length
          ? isId
            ? `Frasa dalam ${matchedCities[0].lang}`
            : `Phrases in ${matchedCities[0].lang}`
          : isId
            ? "Frasa"
            : "Phrases";
        html += `<div class="flex flex-col gap-2">`;
        html += `<p class="text-[11px] font-bold uppercase tracking-wider text-nila/60 px-1">${phraseLabel}</p>`;
        html += matchedPhrases
          .slice(0, 3)
          .map((p) => {
            const tagLabel = isId && tagIdMap[p.tag] ? tagIdMap[p.tag] : p.tag;
            return `
          <div class="flex items-center justify-between gap-3 py-2 px-1 rounded-2xl hover:bg-nila/5 transition-colors">
            <div class="flex items-center gap-3 min-w-0">
              <button type="button" data-search-speak="${p.id.replace(/"/g, "&quot;")}" style="background-color: #243B7A; color: #FFFFFF;" class="w-10 h-10 rounded-full flex items-center justify-center shrink-0 hover:opacity-90 cursor-pointer" aria-label="${isId ? "Putar audio" : "Play audio"}">
                <i class="ph-fill ph-play text-xs"></i>
              </button>
              <div class="min-w-0">
                <p class="font-bold text-sm text-nila truncate">${highlightText(p.id, rawQuery)}</p>
                <p class="text-xs text-nila/70 truncate">${highlightText(p.en, rawQuery)}</p>
              </div>
            </div>
            <span style="background-color: #E2E8F5; color: #243B7A; padding: 4px 12px;" class="text-[10px] font-bold rounded-full uppercase shrink-0">${tagLabel}</span>
          </div>
        `;
          })
          .join("");
        html += `</div>`;
      }

      const safeQuery = rawQuery.replace(/"/g, "&quot;");
      html += `
        <div style="padding-top: 14px; margin-top: 4px;" class="border-t border-nila/10 flex items-center justify-between gap-3 text-xs">
          <button type="button" data-search-ask-gali="${safeQuery}" class="flex items-center gap-2 font-semibold text-nila hover:opacity-75 cursor-pointer">
            <i class="ph ph-chat-circle-dots text-base"></i>
            <span>${isId ? `Tanya Gali tentang &ldquo;${rawQuery}&rdquo;` : `Ask Gali about &ldquo;${rawQuery}&rdquo;`}</span>
          </button>
          <div class="flex items-center gap-1.5 text-nila/55 text-[11px] font-medium shrink-0">
            <kbd style="background-color: #F8F1E5; color: #243B7A; padding: 3px 10px;" class="rounded-md font-semibold">↵ Enter</kbd>
            <span>${isId ? "untuk lihat semua hasil" : "to see all results"}</span>
          </div>
        </div>
      </div>`;

      dropdown.innerHTML = html;
      openDropdown();
    };

    input.addEventListener("input", (e) => renderResults(e.target.value));
    input.addEventListener("focus", () => {
      if (input.value.trim()) renderResults(input.value);
    });
    anchor.addEventListener("submit", (e) => {
      e.preventDefault();
      if (input.value.trim()) renderResults(input.value);
    });

    window.addEventListener(
      "scroll",
      () => {
        if (!dropdown.classList.contains("hidden")) positionDropdown();
      },
      { passive: true },
    );
    window.addEventListener("resize", () => {
      if (!dropdown.classList.contains("hidden")) positionDropdown();
    });

    dropdown.addEventListener("click", (e) => {
      const speakBtn = e.target.closest("[data-search-speak]");
      if (speakBtn) {
        e.preventDefault();
        e.stopPropagation();
        if (window.playGaliAudio) {
          window.playGaliAudio(speakBtn.dataset.searchSpeak, 1, speakBtn);
        }
        return;
      }

      const cityBtn = e.target.closest("[data-city]");
      if (cityBtn) {
        const lang = cityBtn.dataset.city;
        if (window.selectDaerah) window.selectDaerah(lang);
        if (window.applyLocalLangToSituationCards) {
          window.applyLocalLangToSituationCards(lang);
        }
        closeDropdown();
        return;
      }

      const askGaliBtn = e.target.closest("[data-search-ask-gali]");
      if (askGaliBtn) {
        e.preventDefault();
        closeDropdown();
        const trigger = document.getElementById("gali-floating-trigger");
        if (trigger) trigger.click();
      }
    });

    document.addEventListener("click", (e) => {
      if (!anchor.contains(e.target) && !dropdown.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSmartSearch);
  } else {
    initSmartSearch();
  }
})();

(() => {
  const SITUATION_CARD_PHRASES = {
    Betawi: {
      Stall: ["Berapaan nih harganya?", "Boleh kurang dikit gak?"],
      School: ["Permisi ye, Pak.", "Boleh pinjem pulpen gak?"],
      Minibus: ["Kiri, Bang!", "Lewat Pasar Baru gak, Bang?"],
      "Small Talk": ["Kenalin, gue Dan.", "Lu asal dari mane?"],
      Food: ["Jangan pedes-pedes ye.", "Ade nyang kagak pake daging?"],
      Emergency: ["Tolongin dong!", "Rumah sakit di mane ye?"],
    },
    Sunda: {
      Stall: ["Sabaraha hargana?", "Tiasa kirang sakedik?"],
      School: ["Punten, Pa.", "Kénging nambut pulpen?"],
      Minibus: ["Kénca, Mang!", "Ngaliwat Pasar Baru teu?"],
      "Small Talk": ["Nepangkeun, abdi Dan.", "Ti mana kawitna?"],
      Food: ["Ulah lada teuing, nya.", "Aya nu teu nganggo daging?"],
      Emergency: ["Tulung!", "Di mana rumah sakit?"],
    },
    Jawa: {
      Stall: ["Pinten regine niki?", "Saged kirang sekedhik?"],
      School: ["Nuwun sewu, Pak.", "Saged nyilih pulpen?"],
      Minibus: ["Kiri, Mas!", "Liwat Pasar Baru mboten?"],
      "Small Talk": ["Tepangaken, kula Dan.", "Saking pundi asalipun?"],
      Food: ["Ampun pedhes-pedhes nggih.", "Wonten ingkang tanpa daging?"],
      Emergency: ["Tulung!", "Rumah sakit wonten pundi?"],
    },
    Bali: {
      Stall: ["Kuda aji niki?", "Dados kirangin akidik?"],
      School: ["Ampura, Pak.", "Dados nyilih pulpen?"],
      Minibus: ["Kebot, Bli!", "Ngeliwat Pasar Baru ten?"],
      "Small Talk": ["Tiang Dan.", "Saking dija ragane?"],
      Food: ["Sampunang lalah-lalah nah.", "Wenten sane ten madaging ulam?"],
      Emergency: ["Tulung!", "Ring dija wenten rumah sakit?"],
    },
    Minang: {
      Stall: ["Bara haragonyo ko?", "Bisa kurang saketek?"],
      School: ["Permisi, Pak.", "Bisa pinjam pulpen?"],
      Minibus: ["Kida, Da!", "Lewat Pasar Baru indak?"],
      "Small Talk": ["Kenalan, ambo Dan.", "Dari ma asa sanak?"],
      Food: ["Jan padeh-padeh bana yo.", "Ado nan indak pakai dagiang?"],
      Emergency: ["Tolong!", "Dima rumah sakit?"],
    },
    Batak: {
      Stall: ["Sadia argana on?", "Boi do moru otik?"],
      School: ["Santabi, Pak.", "Boi hupinjam pulpen?"],
      Minibus: ["Hambirang, Lae!", "Mamolus Pasar Baru do?"],
      "Small Talk": ["Goarku Dan.", "Sian dia do ho?"],
      Food: ["Unang pedas hian da.", "Adong na so marisi daging?"],
      Emergency: ["Tolong!", "Didia do rumah sakit?"],
    },
    Makassar: {
      Stall: ["Siapa ballinna anne?", "Kulleja' nikurangi sike'de'?"],
      School: ["Tabe', Pak.", "Kulleja' ampinra pulpen?"],
      Minibus: ["Kairi, Daeng!", "Lalo Pasar Baru'ji?"],
      "Small Talk": ["Areku Dan.", "Battukemaeki'?"],
      Food: ["Tea'mi lada dudu.", "Nia' tenaya dagingna?"],
      Emergency: ["Tulung!", "Kemae rumah sakit?"],
    },
    Bugis: {
      Stall: ["Siaga ellinna iye?", "Weddikka dikurangi cedde'?"],
      School: ["Tabe', Pak.", "Weddikka pinreng pulpen?"],
      Minibus: ["Kairi, Daeng!", "Lalo Pasar Baru'gi?"],
      "Small Talk": ["Asekku Dan.", "Polé kega asengmu?"],
      Food: ["Aja' mapedde' ladde'.", "Engka dé'ga dagingna?"],
      Emergency: ["Tulung!", "Kega rumah sakit?"],
    },
    Banjar: {
      Stall: ["Barapa harganya ngini?", "Kawa lah dikurangi sadikit?"],
      School: ["Permisi, Pak.", "Kawa lah minjam pulpen?"],
      Minibus: ["Kiwa, Bang!", "Liwat Pasar Baru kah?"],
      "Small Talk": ["Ngaran ulun Dan.", "Dari mana asal pian?"],
      Food: ["Jangan padas-padas lah.", "Ada nang kada badaging kah?"],
      Emergency: ["Tolong!", "Di mana rumah sakit?"],
    },
    Papua: {
      Stall: ["Ini de pu harga berapa?", "Bisa kurang sedikit ka?"],
      School: ["Permisi, Pak.", "Bisa pinjam pulpen ka?"],
      Minibus: ["Kiri, Kaka!", "Lewat Pasar Baru ka?"],
      "Small Talk": ["Sa pu nama Dan.", "Ko asal dari mana?"],
      Food: ["Jangan bikin pedis e.", "Ada yang tra pake daging ka?"],
      Emergency: ["Tolong!", "Rumah sakit di mana e?"],
    },
  };

  function applyLocalLangToSituationCards(lang) {
    const cards = document.querySelectorAll(".situation-card");
    if (!cards.length) return;

    cards.forEach((card) => {
      const title = card.dataset.title || "";
      const phraseEls = card.querySelectorAll("ul li span:first-child");
      if (!phraseEls.length) return;

      phraseEls.forEach((el) => {
        if (!el.dataset.defaultPhrase) {
          el.dataset.defaultPhrase = el.textContent.trim();
        }
      });

      const dict = lang && SITUATION_CARD_PHRASES[lang];
      const list = dict && dict[title];

      phraseEls.forEach((el, idx) => {
        el.textContent =
          list && list[idx] ? list[idx] : el.dataset.defaultPhrase;
      });
    });
  }

  window.applyLocalLangToSituationCards = applyLocalLangToSituationCards;

  const origSelectIndonesia = window.selectIndonesia;
  if (typeof origSelectIndonesia === "function") {
    window.selectIndonesia = () => {
      origSelectIndonesia();
      applyLocalLangToSituationCards(null);
    };
  }

  const origSelectDaerah = window.selectDaerah;
  if (typeof origSelectDaerah === "function") {
    window.selectDaerah = (lang) => {
      origSelectDaerah(lang);
      applyLocalLangToSituationCards(lang);
    };
  }
})();

(() => {
  const path = window.location.pathname;
  let pageKey = null;
  if (path.includes("emergency")) pageKey = "emergency";
  else if (path.includes("food")) pageKey = "food";
  else if (path.includes("minibus")) pageKey = "minibus";
  else if (path.includes("school")) pageKey = "school";
  else if (path.includes("small-talk")) pageKey = "small-talk";

  if (!pageKey) return;

  const DATA = {
    emergency: {
      Indonesia: [
        { p: "Tolong!", en: "“Help!”", id: "“Tolong!”", ph: "TOH-long", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Panggil polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "PAHNG-geel poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Di mana rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "dee MAH-nah ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Saya tersesat.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "SAH-yah tehr-seh-SAHT", tagEn: "Help", tagId: "Bantuan" },
        { p: "Bisa pinjam telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "BEE-sah PEEN-jahm teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Saya butuh dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "SAH-yah BOO-tooh DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Sunda: [
        { p: "Tulung!", en: "“Help!”", id: "“Tolong!”", ph: "TOO-loong", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Sauran pulisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "sow-RAHN poo-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Di mana rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "dee MAH-nah ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Abdi kasasar.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "AB-dee kah-SAH-sahr", tagEn: "Help", tagId: "Bantuan" },
        { p: "Kénging nambut telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "KAY-nging NAHM-boot teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Abdi peryogi dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "AB-dee pehr-YO-gee DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Jawa: [
        { p: "Tulung!", en: "“Help!”", id: "“Tolong!”", ph: "TOO-loong", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Celuk polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "cheh-LOOK poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Rumah sakit wonten pundi?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "ROO-mah SAH-keet WON-ten POON-dee", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Kula kesasar.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "KOO-law keh-SAH-sahr", tagEn: "Help", tagId: "Bantuan" },
        { p: "Saged nyilih telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "SAH-ged NYEE-leeh teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Kula butuh dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "KOO-law BOO-tooh DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Minang: [
        { p: "Tolong!", en: "“Help!”", id: "“Tolong!”", ph: "TOH-long", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Panggiakan polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "pahng-GEE-ah-kahn poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Dima rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "dee-MAH ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Ambo tasasek.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "AM-bo tah-SAH-sehk", tagEn: "Help", tagId: "Bantuan" },
        { p: "Bisa pinjam telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "BEE-sah PEEN-jahm teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Ambo paralu dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "AM-bo pah-RAH-loo DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Bali: [
        { p: "Tulung!", en: "“Help!”", id: "“Tolong!”", ph: "TOO-loong", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Kauk polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "KAH-ook poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Ring dija rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "ring DEE-jah ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Tiang paling.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "TEE-ahng PAH-ling", tagEn: "Help", tagId: "Bantuan" },
        { p: "Dados nyilih telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "DAH-dos NYEE-leeh teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Tiang perlu dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "TEE-ahng pehr-LOO DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Betawi: [
        { p: "Tolongin!", en: "“Help!”", id: "“Tolong!”", ph: "toh-LONG-in", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Panggil polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "PAHNG-geel poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Rumah sakit di mane?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "ROO-mah SAH-keet dee MAH-neh", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Aye nyasar nih.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "AH-yeh NYAH-sahr neeh", tagEn: "Help", tagId: "Bantuan" },
        { p: "Boleh pinjem HP?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "BO-leh PEEN-juhm hah-PEH", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Aye butuh dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "AH-yeh BOO-tooh DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Batak: [
        { p: "Tolong!", en: "“Help!”", id: "“Tolong!”", ph: "TOH-long", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Jou polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "JOH-oo poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Didia rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "dee-DEE-ah ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Liluh au.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "LEE-looh ow", tagEn: "Help", tagId: "Bantuan" },
        { p: "Boi hupinjam telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "BO-ee hoo-PEEN-jahm teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Porlu dokter au.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "POR-loo DOK-tehr ow", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Bugis: [
        { p: "Tulung!", en: "“Help!”", id: "“Tolong!”", ph: "TOO-loong", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Olli polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "OL-lee poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Kega rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "KEH-gah ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Pasaka'ka'.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "pah-SAH-kah-kah", tagEn: "Help", tagId: "Bantuan" },
        { p: "Weddikka pinreng HP?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "wed-DEEK-kah PEEN-reng hah-PEH", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Parallu dokterka'.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "pah-RAHL-loo DOK-tehr-kah", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Banjar: [
        { p: "Tolong!", en: "“Help!”", id: "“Tolong!”", ph: "TOH-long", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Kiau polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "kee-OW poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Di mana rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "dee MAH-nah ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Ulun tasasar.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "OO-loon tah-SAH-sahr", tagEn: "Help", tagId: "Bantuan" },
        { p: "Kawa minjam telepon?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "KAH-wah MEEN-jahm teh-leh-PON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Ulun parlu dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "OO-loon PAHR-loo DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Papua: [
        { p: "Tolong!", en: "“Help!”", id: "“Tolong!”", ph: "TOH-long", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Panggil polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "PAHNG-geel poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Rumah sakit di mana e?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "ROO-mah SAH-keet dee MAH-nah eh", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sa tersesat ini.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "sah tehr-seh-SAHT EE-nee", tagEn: "Help", tagId: "Bantuan" },
        { p: "Bisa pinjam HP ka?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "BEE-sah PEEN-jahm hah-PEH kah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sa butuh dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "sah BOO-tooh DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
      Makassar: [
        { p: "Tulung!", en: "“Help!”", id: "“Tolong!”", ph: "TOO-loong", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Kio' polisi!", en: "“Call the police!”", id: "“Panggil polisi!”", ph: "KEE-oh poh-LEE-see", tagEn: "Urgent", tagId: "Darurat" },
        { p: "Kemae rumah sakit?", en: "“Where is the hospital?”", id: "“Di mana rumah sakit?”", ph: "keh-MAH-eh ROO-mah SAH-keet", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Tasasa'ja'.", en: "“I am lost.”", id: "“Saya tersesat.”", ph: "tah-SAH-sah-jah", tagEn: "Help", tagId: "Bantuan" },
        { p: "Kulleja' pinra HP?", en: "“May I borrow a phone?”", id: "“Bisa pinjam telepon?”", ph: "kool-LEH-jah PEEN-rah hah-PEH", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Paralluja' dokter.", en: "“I need a doctor.”", id: "“Saya butuh dokter.”", ph: "pah-RAHL-loo-jah DOK-tehr", tagEn: "Urgent", tagId: "Darurat" },
      ],
    },
    food: {
      Indonesia: [
        { p: "Saya mau pesan.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "SAH-yah mow peh-SAHN", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Nggak pedas, ya.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "ngGAK puh-DAHS yah", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Ada yang tanpa daging?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-dah yahng TAHN-pah DAH-ging", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Minta air putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "MEEN-tah ah-EER POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Enak banget!", en: "“So delicious!”", id: "“Enak banget!”", ph: "EH-nahk BAH-ngeht", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Minta bill-nya, ya.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "MEEN-tah BEEL-nyah yah", tagEn: "Paying", tagId: "Membayar" },
      ],
      Sunda: [
        { p: "Abdi badé mesen.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "AB-dee BAH-deh MEH-sehn", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Teu lada, nya.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "teuh LAH-dah nyah", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Aya nu teu nganggo daging?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-yah noo teuh NGAHNG-go DAH-ging", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Nyuhunkeun cai hérang.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "nyoo-HOON-kuhn CHAH-ee HAY-rahng", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Raoseun pisan!", en: "“So delicious!”", id: "“Enak banget!”", ph: "rah-OH-suhn PEE-sahn", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Nyuhunkeun bonna, nya.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "nyoo-HOON-kuhn BON-nah nyah", tagEn: "Paying", tagId: "Membayar" },
      ],
      Jawa: [
        { p: "Kula badhe pesen.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "KOO-law BAH-deh PEH-sehn", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Mboten pedhes, nggih.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "MBOH-tehn PUH-dehs nggih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Wonten ingkang tanpa daging?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "WON-tehn EENG-kahng TAHN-pah DAH-ging", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Nyuwun toya pethak.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "NYOO-woon TO-yo PEH-tahk", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Eco sanget!", en: "“So delicious!”", id: "“Enak banget!”", ph: "EH-cho SAH-ngeht", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Nyuwun notanipun, nggih.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "NYOO-woon no-tah-nee-POON nggih", tagEn: "Paying", tagId: "Membayar" },
      ],
      Minang: [
        { p: "Ambo nio pasan.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "AM-bo NEE-o PAH-sahn", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Indak padeh, yo.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "IN-dahk PAH-deh yo", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Ado nan indak pakai dagiang?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-do nahn IN-dahk PAH-kai DAH-gee-ahng", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Mintak aia putiah.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "MEEN-tahk AH-ee-ah POO-tee-ah", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Lamak bana!", en: "“So delicious!”", id: "“Enak banget!”", ph: "LAH-mahk BAH-nah", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Mintak bill-nyo, yo.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "MEEN-tahk BEEL-nyo yo", tagEn: "Paying", tagId: "Membayar" },
      ],
      Bali: [
        { p: "Tiang jagi mesen.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "TEE-ahng JAH-gee MEH-sehn", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Ten lalah, nggih.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "tehn LAH-lah nggih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Wenten sane ten madaging ulam?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "WEHN-tehn SAH-neh tehn mah-DAH-ging OO-lahm", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Nunas yeh putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "NOO-nahs yeh POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Jaen pesan!", en: "“So delicious!”", id: "“Enak banget!”", ph: "JAH-ehn PEH-sahn", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Nunas notane, nggih.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "NOO-nahs no-TAH-neh nggih", tagEn: "Paying", tagId: "Membayar" },
      ],
      Betawi: [
        { p: "Aye mau pesen.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "AH-yeh mow PEH-sehn", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Kagak pedes, ye.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "KAH-gahk PUH-dehs yeh", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Ade nyang kagak pake daging?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-deh nyahng KAH-gahk PAH-keh DAH-ging", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Minta aer putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "MEEN-tah AH-ehr POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Sedep bener dah!", en: "“So delicious!”", id: "“Enak banget!”", ph: "SEH-dep BEH-nehr dah", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Minta bonnya, ye.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "MEEN-tah BON-nyah yeh", tagEn: "Paying", tagId: "Membayar" },
      ],
      Batak: [
        { p: "Naeng mammesan au.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "NAH-eng mahm-MEH-sahn ow", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Unang pola pedas, da.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "OO-nahng PO-lah PUH-dahs dah", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Adong na so marisi daging?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-dong nah so mah-REE-see DAH-ging", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Pangido aek.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "pah-NGEE-do AH-ehk", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Tabo hian!", en: "“So delicious!”", id: "“Enak banget!”", ph: "TAH-bo HEE-ahn", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Pangido bill-na, da.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "pah-NGEE-do BEEL-nah dah", tagEn: "Paying", tagId: "Membayar" },
      ],
      Bugis: [
        { p: "Maéloka' mappeseng.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "mah-EH-lo-kah mahp-PEH-sehng", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Aja' mapedde', di.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "AH-jah mah-PED-deh dee", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Engka dé'ga dagingna?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "ehng-KAH DEH-gah DAH-ging-nah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Méllau uwai putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "MEL-low oo-WAI POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Macenning ladde'!", en: "“So delicious!”", id: "“Enak banget!”", ph: "mah-CHEN-neeng LAHD-deh", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Méllau bonna, di.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "MEL-low BON-nah dee", tagEn: "Paying", tagId: "Membayar" },
      ],
      Banjar: [
        { p: "Ulun handak mamasan.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "OO-loon HAHN-dahk mah-MAH-sahn", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Kada padas, lah.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "KAH-dah PAH-dahs lah", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Ada nang kada badaging kah?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-dah nahng KAH-dah bah-DAH-ging kah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Minta banyu putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "MEEN-tah BAH-nyoo POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Nyaman banar!", en: "“So delicious!”", id: "“Enak banget!”", ph: "NYAH-mahn BAH-nahr", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Minta notanya, lah.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "MEEN-tah no-TAH-nyah lah", tagEn: "Paying", tagId: "Membayar" },
      ],
      Papua: [
        { p: "Sa mau pesan.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "sah mow peh-SAHN", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Tra usah pedis, e.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "trah OO-sah PUH-dis eh", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Ada yang tra pake daging ka?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "AH-dah yahng trah PAH-keh DAH-ging kah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Minta air putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "MEEN-tah ah-EER POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Enak skali e!", en: "“So delicious!”", id: "“Enak banget!”", ph: "EH-nahk SKAH-lee eh", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Minta bill-nya e.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "MEEN-tah BEEL-nyah eh", tagEn: "Paying", tagId: "Membayar" },
      ],
      Makassar: [
        { p: "Ero'ja' appesang.", en: "“I would like to order.”", id: "“Saya mau pesan.”", ph: "EH-ro-jah ahp-PEH-sahng", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Tea'ki pedisi, di.", en: "“Not spicy, please.”", id: "“Nggak pedas, ya.”", ph: "teh-AH-kee peh-DEE-see dee", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Nia' tenaya dagingna?", en: "“Is there a meat-free option?”", id: "“Ada yang tanpa daging?”", ph: "NEE-ah teh-NAH-yah DAH-ging-nah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Appala' je'ne' putih.", en: "“Water, please.”", id: "“Minta air putih.”", ph: "ahp-PAH-lah JEH-neh POO-tih", tagEn: "Ordering", tagId: "Memesan" },
        { p: "Nyaman dudu!", en: "“So delicious!”", id: "“Enak banget!”", ph: "NYAH-mahn DOO-doo", tagEn: "Compliment", tagId: "Pujian" },
        { p: "Appala' notana, di.", en: "“The bill, please.”", id: "“Minta bill-nya, ya.”", ph: "ahp-PAH-lah no-TAH-nah dee", tagEn: "Paying", tagId: "Membayar" },
      ],
    },
    minibus: {
      Indonesia: [
        { p: "Kiri, Bang!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEE-ree bahng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Lewat Pasar Baru nggak?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LEH-waht PAH-sahr BAH-roo ngGAK", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Berapa ongkosnya?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "beh-RAH-pah ong-KOS-nyah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Turun di depan.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-roon dee deh-PAHN", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ada uang kecil?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-dah oo-AHNG keh-CHEEL", tagEn: "Paying", tagId: "Membayar" },
        { p: "Makasih, Bang!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "mah-KAH-sih bahng", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Sunda: [
        { p: "Kénca, Mang!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KAYN-chah mahng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ngaliwat Pasar Baru teu?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "ngah-LEE-waht PAH-sahr BAH-roo teuh", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sabaraha ongkosna?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "sah-bah-RAH-hah ong-KOS-nah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Turun di payun.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-roon dee PAH-yoon", tagEn: "Getting off", tagId: "Turun" },
        { p: "Aya artos alit?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-yah AHR-tos AH-leet", tagEn: "Paying", tagId: "Membayar" },
        { p: "Hatur nuhun, Mang!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "HAH-toor NOO-hoon mahng", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Jawa: [
        { p: "Kiri, Mas!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEE-ree mahs", tagEn: "Getting off", tagId: "Turun" },
        { p: "Liwat Pasar Baru mboten?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LEE-waht PAH-sahr BAH-roo MBOH-tehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Pinten ongkosipun?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "PEEN-tehn ong-ko-see-POON", tagEn: "Paying", tagId: "Membayar" },
        { p: "Mandhap wonten ngajeng.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "MAHN-dahp WON-tehn NGAH-jehng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Wonten arta alit?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "WON-tehn AHR-tah AH-leet", tagEn: "Paying", tagId: "Membayar" },
        { p: "Matur nuwun, Mas!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "MAH-toor NOO-woon mahs", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Minang: [
        { p: "Kida, Da!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEE-dah dah", tagEn: "Getting off", tagId: "Turun" },
        { p: "Lewat Pasar Baru indak?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LEH-waht PAH-sahr BAH-roo IN-dahk", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Bara ongkosnyo?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "BAH-rah ong-KOS-nyo", tagEn: "Paying", tagId: "Membayar" },
        { p: "Turun di muko.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-roon dee MOO-ko", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ado pitih ketek?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-do PEE-teeh KEH-tehk", tagEn: "Paying", tagId: "Membayar" },
        { p: "Tarimo kasih, Da!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "tah-REE-mo KAH-sih dah", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Bali: [
        { p: "Kebot, Bli!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEH-bot blee", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ngeliwat Pasar Baru ten?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "ngeh-LEE-waht PAH-sahr BAH-roo tehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Kuda ongkosne?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "KOO-dah ong-KOS-neh", tagEn: "Paying", tagId: "Membayar" },
        { p: "Tuun ring ajeng.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-oon ring AH-jehng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Wenten pipis alit?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "WEHN-tehn PEE-pees AH-leet", tagEn: "Paying", tagId: "Membayar" },
        { p: "Suksma, Bli!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "SOOK-smah blee", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Betawi: [
        { p: "Kiri, Bang!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEE-ree bahng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Lewat Pasar Baru gak, Bang?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LEH-waht PAH-sahr BAH-roo gahk bahng", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Ongkosnye berape?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "ong-KOS-nyeh beh-RAH-peh", tagEn: "Paying", tagId: "Membayar" },
        { p: "Turun di depan, ye.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-roon dee deh-PAHN yeh", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ade duit kecil gak?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-deh doo-EET keh-CHEEL gahk", tagEn: "Paying", tagId: "Membayar" },
        { p: "Makasih ye, Bang!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "mah-KAH-sih yeh bahng", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Batak: [
        { p: "Hambirang, Lae!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "hahm-BEE-rahng lah-EH", tagEn: "Getting off", tagId: "Turun" },
        { p: "Mamolus Pasar Baru do?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "mah-MO-loos PAH-sahr BAH-roo do", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sadia ongkosna?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "sah-DEE-ah ong-KOS-nah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Mijur di jolo.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "MEE-joor dee JO-lo", tagEn: "Getting off", tagId: "Turun" },
        { p: "Adong hepeng na otik?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-dong HEH-pehng nah O-teek", tagEn: "Paying", tagId: "Membayar" },
        { p: "Mauliate, Lae!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "mau-lee-AH-teh lah-EH", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Bugis: [
        { p: "Kairi, Daeng!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "kah-EE-ree DAH-ehng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Lalo Pasar Baru'gi?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LAH-lo PAH-sahr BAH-roo-gee", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Siaga ongkosna?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "see-AH-gah ong-KOS-nah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Nonno ri olo.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "NON-no ree O-lo", tagEn: "Getting off", tagId: "Turun" },
        { p: "Engka doi' baiccu'?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "ehng-KAH DO-ee bah-EE-choo", tagEn: "Paying", tagId: "Membayar" },
        { p: "Tarima kasi, Daeng!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "tah-REE-mah KAH-see DAH-ehng", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Banjar: [
        { p: "Kiwa, Bang!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEE-wah bahng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Liwat Pasar Baru kah?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LEE-waht PAH-sahr BAH-roo kah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Barapa ongkosnya?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "bah-RAH-pah ong-KOS-nyah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Turun di hadapan.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-roon dee hah-DAH-pahn", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ada duit halus kah?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-dah doo-EET HAH-loos kah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Tarima kasih, Bang!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "tah-REE-mah KAH-sih bahng", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Papua: [
        { p: "Kiri, Kaka!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "KEE-ree KAH-kah", tagEn: "Getting off", tagId: "Turun" },
        { p: "Lewat Pasar Baru ka?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LEH-waht PAH-sahr BAH-roo kah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Ongkos berapa?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "ong-KOS beh-RAH-pah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Turun di depan e.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "TOO-roon dee deh-PAHN eh", tagEn: "Getting off", tagId: "Turun" },
        { p: "Ada uang kecil ka?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "AH-dah oo-AHNG keh-CHEEL kah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Makasih, Kaka!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "mah-KAH-sih KAH-kah", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Makassar: [
        { p: "Kairi, Daeng!", en: "“Stop here, please!”", id: "“Kiri, Bang!”", ph: "kah-EE-ree DAH-ehng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Lalo Pasar Baru'ji?", en: "“Does this go to Pasar Baru?”", id: "“Lewat Pasar Baru nggak?”", ph: "LAH-lo PAH-sahr BAH-roo-jee", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Siapa ongkosna?", en: "“How much is the fare?”", id: "“Berapa ongkosnya?”", ph: "see-AH-pah ong-KOS-nah", tagEn: "Paying", tagId: "Membayar" },
        { p: "Naung ri dallekang.", en: "“Drop me off up ahead.”", id: "“Turun di depan.”", ph: "nowng ree dahl-LEH-kahng", tagEn: "Getting off", tagId: "Turun" },
        { p: "Nia' doe' ca'di?", en: "“Do you have small change?”", id: "“Ada uang kecil?”", ph: "NEE-ah DO-eh CHAH-dee", tagEn: "Paying", tagId: "Membayar" },
        { p: "Tarima kasi, Daeng!", en: "“Thanks, driver!”", id: "“Makasih, Bang!”", ph: "tah-REE-mah KAH-see DAH-ehng", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
    },
    school: {
      Indonesia: [
        { p: "Permisi, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "pehr-MEE-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Boleh pinjam pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "BO-leh PEEN-jahm POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Bisa ulangi, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "BEE-sah oo-LAHNG-ee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Saya kurang mengerti.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "SAH-yah KOO-rahng meh-NGEHR-tee", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin ke kamar mandi.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen keh KAH-mahr MAHN-dee", tagEn: "Permission", tagId: "Izin" },
        { p: "Terima kasih, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "teh-REE-mah KAH-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Sunda: [
        { p: "Punten, Pa.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "POON-tehn pah", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Kénging nambut pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "KAY-nging NAHM-boot POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Tiasa dibalénan, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "tee-AH-sah dee-bah-LAY-nahn boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Abdi kirang ngartos.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "AB-dee KEE-rahng NGAHR-tos", tagEn: "In class", tagId: "Di kelas" },
        { p: "Permios ka jamban.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "pehr-MEE-os kah JAHM-bahn", tagEn: "Permission", tagId: "Izin" },
        { p: "Hatur nuhun, Pa!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "HAH-toor NOO-hoon pah", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Jawa: [
        { p: "Nuwun sewu, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "NOO-woon SEH-woo pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Saged nyilih pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "SAH-gehd NYEE-leeh POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Saged dipunambali, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "SAH-gehd dee-poon-ahm-BAH-lee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Kula kirang ngertos.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "KOO-law KEE-rahng NGEHR-tos", tagEn: "In class", tagId: "Di kelas" },
        { p: "Nyuwun izin dhateng wingking.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "NYOO-woon EE-zeen DAH-tehn WEENG-keeng", tagEn: "Permission", tagId: "Izin" },
        { p: "Matur nuwun, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "MAH-toor NOO-woon pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Minang: [
        { p: "Permisi, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "pehr-MEE-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Bisa pinjam pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "BEE-sah PEEN-jahm POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Bisa diulang, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "BEE-sah dee-OO-lahng boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Ambo kurang mangarati.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "AM-bo KOO-rahng mah-ngah-RAH-tee", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin ka kamar mandi.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen kah KAH-mahr MAHN-dee", tagEn: "Permission", tagId: "Izin" },
        { p: "Tarimo kasih, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "tah-REE-mo KAH-sih pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Bali: [
        { p: "Ampura, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "ahm-POO-rah pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Dados nyilih pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "DAH-dos NYEE-leeh POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Dados malih pisan, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "DAH-dos MAH-leeh PEE-sahn boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Tiang kirang ngerti.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "TEE-ahng KEE-rahng NGEHR-tee", tagEn: "In class", tagId: "Di kelas" },
        { p: "Tiang nunas izin ka toilet.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "TEE-ahng NOO-nahs EE-zeen kah TOY-leht", tagEn: "Permission", tagId: "Izin" },
        { p: "Suksma, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "SOOK-smah pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Betawi: [
        { p: "Permisi ye, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "pehr-MEE-see yeh pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Boleh pinjem pulpen gak?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "BO-leh PEEN-juhm POOL-pehn gahk", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Boleh ulangin lagi, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "BO-leh oo-LAHNG-in LAH-gee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Aye kagak ngarti nih.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "AH-yeh KAH-gahk NGAHR-tee neeh", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin ke kamar mandi, ye.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen keh KAH-mahr MAHN-dee yeh", tagEn: "Permission", tagId: "Izin" },
        { p: "Makasih ye, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "mah-KAH-sih yeh pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Batak: [
        { p: "Santabi, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "sahn-TAH-bee pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Boi hupinjam pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "BO-ee hoo-PEEN-jahm POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Boi diulangi, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "BO-ee dee-oo-LAHNG-ee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Ndang huantusi.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "ndahng hoo-ahn-TOO-see", tagEn: "In class", tagId: "Di kelas" },
        { p: "Permisi tu kamar mandi.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "pehr-MEE-see too KAH-mahr MAHN-dee", tagEn: "Permission", tagId: "Izin" },
        { p: "Mauliate, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "mau-lee-AH-teh pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Bugis: [
        { p: "Tabe', Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "TAH-beh pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Weddikka pinreng pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "wed-DEEK-kah PEEN-rehng POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Weddikka riulangi, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "wed-DEEK-kah ree-oo-LAHNG-ee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Dé' upahang.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "DEH oo-PAH-hahng", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin lao kamar mandi.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen LAH-oh KAH-mahr MAHN-dee", tagEn: "Permission", tagId: "Izin" },
        { p: "Tarima kasi, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "tah-REE-mah KAH-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Banjar: [
        { p: "Permisi, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "pehr-MEE-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Kawa lah minjam pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "KAH-wah lah MEEN-jahm POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Kawa diulangi, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "KAH-wah dee-oo-LAHNG-ee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Ulun kada mangarti.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "OO-loon KAH-dah mah-NGAHR-tee", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin ka kamar mandi.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen kah KAH-mahr MAHN-dee", tagEn: "Permission", tagId: "Izin" },
        { p: "Tarima kasih, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "tah-REE-mah KAH-sih pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Papua: [
        { p: "Permisi, Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "pehr-MEE-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Bisa pinjam pulpen ka?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "BEE-sah PEEN-jahm POOL-pehn kah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Bisa ulangi ka, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "BEE-sah oo-LAHNG-ee kah boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Sa tra mengerti.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "sah trah meh-NGEHR-tee", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin pi kamar mandi.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen pee KAH-mahr MAHN-dee", tagEn: "Permission", tagId: "Izin" },
        { p: "Makasih, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "mah-KAH-sih pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
      Makassar: [
        { p: "Tabe', Pak.", en: "“Excuse me, Sir.”", id: "“Permisi, Pak.”", ph: "TAH-beh pahk", tagEn: "Politeness", tagId: "Kesopanan" },
        { p: "Kulleja' ampinra pulpen?", en: "“Can I borrow a pen?”", id: "“Boleh pinjam pulpen?”", ph: "kool-LEH-jah ahm-PEEN-rah POOL-pehn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Kullei niulangi, Bu?", en: "“Could you repeat that, Ma’am?”", id: "“Bisa ulangi, Bu?”", ph: "kool-LEH-ee nee-oo-LAHNG-ee boo", tagEn: "In class", tagId: "Di kelas" },
        { p: "Tena kupahangi.", en: "“I do not quite understand.”", id: "“Saya kurang mengerti.”", ph: "TEH-nah koo-pah-HAHNG-ee", tagEn: "In class", tagId: "Di kelas" },
        { p: "Izin ri kamara' je'ne'.", en: "“May I go to the restroom?”", id: "“Izin ke kamar mandi.”", ph: "EE-zeen ree KAH-mah-rah jeh-NEH", tagEn: "Permission", tagId: "Izin" },
        { p: "Tarima kasi, Pak!", en: "“Thank you, Sir!”", id: "“Terima kasih, Pak!”", ph: "tah-REE-mah KAH-see pahk", tagEn: "Politeness", tagId: "Kesopanan" },
      ],
    },
    "small-talk": {
      Indonesia: [
        { p: "Kenalin, aku Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Nepangkeun, abdi Sam.” (Sunda)", ph: "keh-NAH-leen AH-koo sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Dari mana?", en: "“Where are you from?”", id: "“Ti mana kawitna?” (Sunda)", ph: "DAH-ree MAH-nah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Udah lama di sini?", en: "“Have you been here long?”", id: "“Tos lami di dieu?” (Sunda)", ph: "OO-dah LAH-mah dee SEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Seru ya di sini.", en: "“It is fun here, is it not.”", id: "“Ramé nya di dieu.” (Sunda)", ph: "seh-ROO yah dee SEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Boleh minta kontaknya?", en: "“Can I get your contact?”", id: "“Kénging nyuhunkeun kontak?” (Sunda)", ph: "BO-leh MEEN-tah kon-TAHK-nyah", tagEn: "Closing", tagId: "Penutup" },
        { p: "Sampai ketemu lagi!", en: "“See you again!”", id: "“Pendak deui engké!” (Sunda)", ph: "SAHM-pai keh-teh-MOO LAH-gee", tagEn: "Closing", tagId: "Penutup" },
      ],
      Sunda: [
        { p: "Nepangkeun, abdi Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "neh-PAHNG-kuhn AB-dee sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Ti mana kawitna?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "tee MAH-nah kah-WEET-nah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Tos lami di dieu?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "tos LAH-mee dee DEE-uh", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Ramé nya di dieu.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAH-may nyah dee DEE-uh", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Kénging nyuhunkeun kontak?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "KAY-nging nyoo-HOON-kuhn KON-tahk", tagEn: "Closing", tagId: "Penutup" },
        { p: "Pendak deui engké!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "PEHN-dahk DUH-ee EHNG-kay", tagEn: "Closing", tagId: "Penutup" },
      ],
      Jawa: [
        { p: "Tepangaken, kula Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "teh-pahng-AH-kehn KOO-law sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Saking pundi asalipun?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "SAH-keeng POON-dee ah-sah-lee-POON", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sampun dangu wonten mriki?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "SAHM-poon DAH-ngoo WON-tehn MREE-kee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Gayeng nggih wonten mriki.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "GAH-yehng nggih WON-tehn MREE-kee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Saged nyuwun kontakipun?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "SAH-gehd NYOO-woon kon-tah-kee-POON", tagEn: "Closing", tagId: "Penutup" },
        { p: "Kepanggih malih nggih!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "keh-PAHNG-geeh MAH-leeh nggih", tagEn: "Closing", tagId: "Penutup" },
      ],
      Minang: [
        { p: "Kenalan, ambo Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "keh-NAH-lahn AM-bo sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Dari ma asa sanak?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "DAH-ree mah AH-sah SAH-nahk", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Lah lamo disiko?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "lah LAH-mo dee-SEE-ko", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Rancak jo rami disiko.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAHN-chahk jo RAH-mee dee-SEE-ko", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Bisa mintak kontaknyo?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "BEE-sah MEEN-tahk KON-tahk-nyo", tagEn: "Closing", tagId: "Penutup" },
        { p: "Basuo wak baliak!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "bah-SOO-oh wahk BAH-lee-ahk", tagEn: "Closing", tagId: "Penutup" },
      ],
      Bali: [
        { p: "Tiang Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "TEE-ahng sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Saking dija ragane?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "SAH-keeng DEE-jah rah-GAH-neh", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Suba makelo dini?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "SOO-bah mah-KEH-lo DEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Rame pesan dini nah.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAH-meh PEH-sahn DEE-nee nah", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Dados nunas kontakne?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "DAH-dos NOO-nahs kon-TAHK-neh", tagEn: "Closing", tagId: "Penutup" },
        { p: "Ketemu buin manian!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "keh-TEH-moo BOO-een mah-NEE-ahn", tagEn: "Closing", tagId: "Penutup" },
      ],
      Betawi: [
        { p: "Kenalin, aye Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "keh-NAH-leen AH-yeh sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Asal dari mane lu?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "AH-sahl DAH-ree MAH-neh loo", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Udah lame di sini?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "OO-dah LAH-meh dee SEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Asik ye di sini.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "AH-seek yeh dee SEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Boleh minta nomornye?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "BO-leh MEEN-tah no-MOHR-nyeh", tagEn: "Closing", tagId: "Penutup" },
        { p: "Ketemu lagi ye!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "keh-TEH-moo LAH-gee yeh", tagEn: "Closing", tagId: "Penutup" },
      ],
      Batak: [
        { p: "Goarku Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "go-AHR-koo sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Sian dia do ho?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "SEE-ahn DEE-ah do ho", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Nunga leleng dison?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "NOO-ngah LEH-lehng dee-SON", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Rame hian dison.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAH-meh HEE-ahn dee-SON", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Boi hupangido kontakmu?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "BO-ee hoo-pah-NGEE-do kon-TAHK-moo", tagEn: "Closing", tagId: "Penutup" },
        { p: "Pajumpang muse hita!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "pah-JOOM-pahng MOO-seh HEE-tah", tagEn: "Closing", tagId: "Penutup" },
      ],
      Bugis: [
        { p: "Asekku Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "ah-SEHK-koo sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Polé kega asengmu?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "po-LAY KEH-gah ah-SEHNG-moo", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Purani maitta okko?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "poo-RAH-nee mah-EET-tah OK-ko", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Masennang okko iye.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "mah-SEHN-nahng OK-ko EE-yeh", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Weddikka méllau kontakmu?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "wed-DEEK-kah MEL-low kon-TAHK-moo", tagEn: "Closing", tagId: "Penutup" },
        { p: "Siruntu' paimeng!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "see-ROON-too pah-EE-mehng", tagEn: "Closing", tagId: "Penutup" },
      ],
      Banjar: [
        { p: "Ngaran ulun Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "NGAH-rahn OO-loon sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Dari mana asal pian?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "DAH-ree MAH-nah AH-sahl PEE-ahn", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sudah lawas di sini?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "SOO-dah LAH-wahs dee SEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Rami banar di sini.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAH-mee BAH-nahr dee SEE-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Kawa minta kontaknya?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "KAH-wah MEEN-tah kon-TAHK-nyah", tagEn: "Closing", tagId: "Penutup" },
        { p: "Batamuan pulang kaina!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "bah-tah-MOO-ahn POO-lahng kah-EE-nah", tagEn: "Closing", tagId: "Penutup" },
      ],
      Papua: [
        { p: "Sa pu nama Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "sah poo NAH-mah sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Ko asal dari mana?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "ko AH-sahl DAH-ree MAH-nah", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Su lama di sini ka?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "soo LAH-mah dee SEE-nee kah", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Rame skali di sini e.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAH-meh SKAH-lee dee SEE-nee eh", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Bisa minta nomor ka?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "BEE-sah MEEN-tah NO-mohr kah", tagEn: "Closing", tagId: "Penutup" },
        { p: "Nanti tong ketemu lagi!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "NAHN-tee tong keh-TEH-moo LAH-gee", tagEn: "Closing", tagId: "Penutup" },
      ],
      Makassar: [
        { p: "Areku Sam.", en: "“Nice to meet you, I am Sam.”", id: "“Kenalin, aku Sam.”", ph: "ah-REH-koo sahm", tagEn: "Opening", tagId: "Pembuka" },
        { p: "Battukemaeki'?", en: "“Where are you from?”", id: "“Dari mana?”", ph: "baht-too-keh-MAH-eh-kee", tagEn: "Asking", tagId: "Bertanya" },
        { p: "Sallo'maki' anrinni?", en: "“Have you been here long?”", id: "“Udah lama di sini?”", ph: "sahl-LO-mah-kee ahn-REEN-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Rannu dudu anrinni.", en: "“It is fun here, is it not.”", id: "“Seru ya di sini.”", ph: "RAHN-noo DOO-doo ahn-REEN-nee", tagEn: "Small talk", tagId: "Basa-basi" },
        { p: "Kulleja' appala' nomor?", en: "“Can I get your contact?”", id: "“Boleh minta kontaknya?”", ph: "kool-LEH-jah ahp-PAH-lah NO-mohr", tagEn: "Closing", tagId: "Penutup" },
        { p: "Siruntu' poleki' sallang!", en: "“See you again!”", id: "“Sampai ketemu lagi!”", ph: "see-ROON-too po-LEH-kee SAHL-lahng", tagEn: "Closing", tagId: "Penutup" },
      ],
    },
  };

  let activeDialect = "Indonesia";

  function render() {
    const items = document.querySelectorAll("main ol > li");
    if (!items.length) return;
    const uiLang = localStorage.getItem("gaulingo_lang") || "en";
    const list = DATA[pageKey][activeDialect] || DATA[pageKey].Indonesia;

    items.forEach((li, i) => {
      const it = list[i];
      if (!it) return;
      const h3 = li.querySelector("h3");
      const ps = li.querySelectorAll("div > div > p");
      const btn = li.querySelector("button");
      if (h3) h3.textContent = it.p;
      if (ps[0]) ps[0].textContent = uiLang === "id" ? it.id : it.en;
      if (ps[1]) ps[1].textContent = it.ph;
      if (ps[2]) ps[2].textContent = uiLang === "id" ? it.tagId : it.tagEn;
      if (btn) {
        btn.onclick = (e) => {
          e.stopPropagation();
          if (window.playGaliAudio) window.playGaliAudio(it.p, 1, btn);
        };
      }
    });
  }

  function init() {
    const btnIndo = document.getElementById("btn-indonesia");
    const label = document.getElementById("daerah-label");
    const list = document.getElementById("daerah-list");

    btnIndo?.addEventListener("click", () => {
      activeDialect = "Indonesia";
      render();
    });

    list?.addEventListener("click", () => {
      setTimeout(() => {
        const picked = label ? label.textContent.trim() : "Sunda";
        if (DATA[pageKey][picked]) {
          activeDialect = picked;
          render();
        }
      }, 0);
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(() => {
  const path = window.location.pathname;
  if (!path.includes("chatGali")) return;

  const chatBody = document.getElementById("chat-page-messages");
  const form = document.getElementById("chat-page-form");
  const input = document.getElementById("chat-page-input");
  const micBtn = document.getElementById("chat-page-mic");
  const clearBtn = document.getElementById("chat-page-clear");

  const defaultHTML = chatBody ? chatBody.innerHTML : "";
  let history = [];
  let isSending = false;

  const scrollToBottom = () => {
    if (!chatBody) return;
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  function bindAudioButtons(root = document) {
    root.querySelectorAll("[data-gali-speak]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        if (window.playGaliAudio) {
          window.playGaliAudio(btn.dataset.galiSpeak, 1, btn);
        }
      });
    });
  }

  async function sendMessage(rawText) {
    const text = (rawText || "").trim();
    if (!text || isSending || !chatBody) return;
    isSending = true;

    if (input) input.value = "";

    const userRow = document.createElement("div");
    userRow.className = "flex justify-end";
    userRow.innerHTML = `<div class="bg-nila text-white px-5 py-3.5 rounded-2xl rounded-tr-sm text-sm sm:text-base font-medium max-w-[85%] shadow-xs"></div>`;
    userRow.firstElementChild.textContent = text;
    chatBody.appendChild(userRow);

    const typingRow = document.createElement("div");
    typingRow.className = "flex items-start gap-3";
    typingRow.innerHTML = `
      <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-nila/15 bg-pasir">
        <img src="./src/assets/Illustration.png" alt="Gali" class="w-full h-full object-cover" />
      </div>
      <div class="bg-krem text-nila/70 px-4 py-3 rounded-2xl rounded-tl-sm text-sm">
        Gali is typing...
      </div>
    `;
    chatBody.appendChild(typingRow);
    scrollToBottom();

    history.push({ role: "user", parts: [{ text }] });
    const lang = localStorage.getItem("gaulingo_lang") || "en";

    try {
      const res = await fetch("/api/gali", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, history: history.slice(-10) }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }

      const reply = data.reply;
      history.push({
        role: "model",
        parts: [{ text: JSON.stringify(reply) }],
      });

      const safePhrase = String(reply.phrase || "").replace(/"/g, "&quot;");
      typingRow.innerHTML = `
        <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-nila/15 bg-pasir">
          <img src="./src/assets/Illustration.png" alt="Gali" class="w-full h-full object-cover" />
        </div>
        <div class="bg-krem p-4 sm:p-5 rounded-2xl rounded-tl-sm max-w-[90%] w-full flex flex-col gap-3">
          <p class="text-sm sm:text-base text-nila">${reply.intro || ""}</p>
          ${
            reply.phrase
              ? `
            <div class="bg-white rounded-2xl p-4 flex items-center justify-between gap-4 shadow-2xs">
              <div>
                <p class="font-bold text-base sm:text-lg text-nila">${reply.phrase}</p>
                <p class="text-xs sm:text-sm text-nila/70 mt-0.5">${reply.meaning || ""}</p>
              </div>
              <button type="button" data-gali-speak="${safePhrase}" class="w-10 h-10 rounded-full bg-nila text-white flex items-center justify-center shrink-0 hover:opacity-90 cursor-pointer" aria-label="Play audio">
                <i class="ph-fill ph-play text-sm"></i>
              </button>
            </div>
          `
              : ""
          }
          ${reply.tip ? `<p class="text-xs sm:text-sm text-nila/75">${reply.tip}</p>` : ""}
        </div>
      `;
      bindAudioButtons(typingRow);
    } catch (err) {
      typingRow.innerHTML = `
        <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-nila/15 bg-pasir">
          <img src="./src/assets/Illustration.png" alt="Gali" class="w-full h-full object-cover" />
        </div>
        <div class="bg-terakota/10 text-terakota px-4 py-3 rounded-2xl rounded-tl-sm text-sm">
          Maaf, gagal terhubung ke Gali (${err.message}).
        </div>
      `;
    } finally {
      isSending = false;
      scrollToBottom();
    }
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(input?.value);
  });

  clearBtn?.addEventListener("click", () => {
    history = [];
    if (chatBody) chatBody.innerHTML = defaultHTML;
    bindAudioButtons(chatBody);
  });

  document.querySelectorAll("[data-chat-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sendMessage(btn.dataset.chatPrompt);
    });
  });

  if (micBtn) {
    let recorder = null;
    let chunks = [];

    micBtn.addEventListener("click", async () => {
      const uiLang = localStorage.getItem("gaulingo_lang") || "en";
      const defaultPh =
        uiLang === "id" ? "Tanya apa aja ke Gali..." : "Ask Gali anything...";

      if (recorder && recorder.state === "recording") {
        recorder.stop();
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        if (input) input.placeholder = "Browser tidak mendukung mikrofon";
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        recorder = new MediaRecorder(stream);

        micBtn.style.backgroundColor = "#b54927";
        micBtn.style.color = "#ffffff";
        if (input) {
          input.value = "";
          input.placeholder =
            uiLang === "id"
              ? "Lagi ngerekam... klik mic lagi kalau selesai"
              : "Recording... click mic again when done";
        }

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };

        recorder.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          micBtn.style.backgroundColor = "";
          micBtn.style.color = "";

          const rawMime = recorder.mimeType || "audio/webm";
          const blob = new Blob(chunks, { type: rawMime });
          if (blob.size < 500) {
            if (input) input.placeholder = defaultPh;
            return;
          }

          if (input) {
            input.placeholder =
              uiLang === "id"
                ? "Lagi ngubah suara jadi teks..."
                : "Transcribing your voice...";
          }

          try {
            const audioBase64 = await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () =>
                resolve(String(reader.result).split(",")[1]);
              reader.onerror = reject;
              reader.readAsDataURL(blob);
            });

            const res = await fetch("/api/gali", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                mode: "transcribe",
                audioBase64,
                mimeType: rawMime,
              }),
            });

            const data = await res.json().catch(() => ({}));
            if (input) {
              input.placeholder = defaultPh;
              if (data.transcript) {
                input.value = data.transcript;
                input.focus();
              }
            }
          } catch (_) {
            if (input) input.placeholder = defaultPh;
          }
        };

        recorder.start();
      } catch (_) {
        if (input) input.placeholder = "Izin mikrofon ditolak";
      }
    });
  }

  bindAudioButtons(document);
})();

const updateBodyBackground = () => {
  const trigger = document.getElementById("trigger-section");
  if (!trigger) return;
  const triggerBottom = trigger.getBoundingClientRect().bottom;
  if (triggerBottom <= 0) {
    document.body.classList.remove("bg-krem");
    document.body.classList.add("bg-terakota");
  } else {
    document.body.classList.remove("bg-terakota");
    document.body.classList.add("bg-krem");
  }
};

window.addEventListener("scroll", updateBodyBackground, { passive: true });
updateBodyBackground();
const galiResetBtn = document.getElementById("gali-reset-btn");
const galiChatBody = document.getElementById("gali-chat-body");

if (galiResetBtn && galiChatBody) {
  const initialChatHTML = galiChatBody.innerHTML;

  galiResetBtn.addEventListener("click", () => {
    const lang = localStorage.getItem("gaulingo_lang") || "en";
    const welcomeText =
      lang === "id"
        ? "Halo! Aku Gali. Tanyakan cara mengucapkan sesuatu, arti kata, atau apakah kalimatmu terdengar sopan."
        : "Halo! I'm Gali. Ask me how to say something, what a word means, or whether it sounds polite.";
    const todayText = lang === "id" ? "HARI INI" : "TODAY";

    galiChatBody.innerHTML = `
      <div class="flex items-center justify-center gap-1.5 text-xs font-bold tracking-widest uppercase text-nila/70">
        <i class="ph-bold ph-storefront text-sm"></i>
        <span data-i18n="chat_today">${todayText}</span>
      </div>
      <div class="flex items-start gap-3 max-w-xl">
        <img src="/src/assets/Illustration.png" alt="Gali" class="w-8 h-8 rounded-full object-cover shrink-0 bg-pasir mt-0.5" />
        <p class="leading-relaxed font-medium text-nila" data-i18n="chat_welcome">
          ${welcomeText}
        </p>
      </div>
    `;
  });
}
const galiChatForm = document.getElementById("gali-chat-form");
const galiChatInput = document.getElementById("gali-chat-input");
const galiMicBtn = document.querySelector('#gali-chat-form button[aria-label="Voice input"]');

if (galiChatForm && galiChatInput && galiChatBody) {
  const appendMessage = (text, isUser = false) => {
    const wrapper = document.createElement("div");
    if (isUser) {
      wrapper.className = "flex justify-end";
      wrapper.innerHTML = `
        <div class="bg-nila text-white px-5 py-3 rounded-2xl rounded-br-sm font-medium max-w-md shadow-xs">
          ${text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
        </div>
      `;
    } else {
      wrapper.className = "flex items-start gap-3 max-w-xl";
      wrapper.innerHTML = `
        <img src="/src/assets/Illustration.png" alt="Gali" class="w-8 h-8 rounded-full object-cover shrink-0 bg-pasir mt-0.5" />
        <div class="bg-krem text-nila px-5 py-3 rounded-2xl rounded-tl-sm font-medium border border-nila/5">
          ${text}
        </div>
      `;
    }
    galiChatBody.appendChild(wrapper);
    galiChatBody.scrollTop = galiChatBody.scrollHeight;
  };

  const getGaliReply = (msg) => {
    const lang = localStorage.getItem("gaulingo_lang") || "en";
    const q = msg.toLowerCase();

    if (q.includes("spicy") || q.includes("pedas")) {
      return lang === "id"
        ? "Bilang aja: <strong>\"Nggak pedas ya, Pak/Bu\"</strong> atau <strong>\"Jangan pakai cabai\"</strong>."
        : "You can say: <strong>\"Tidak pedas, ya\"</strong> (no spicy, please) or <strong>\"Jangan pakai cabai\"</strong>.";
    }
    if (q.includes("qris")) {
      return lang === "id"
        ? "Kamu bisa tanya: <strong>\"Bisa bayar pakai QRIS?\"</strong>"
        : "You can ask: <strong>\"Bisa bayar pakai QRIS?\"</strong> (Can I pay with QRIS?)";
    }
    if (q.includes("gas")) {
      return lang === "id"
        ? "<strong>\"Gas\"</strong> artinya ayo, setuju, atau langsung berangkat!"
        : "<strong>\"Gas\"</strong> is slang for \"let's go!\" or \"I'm down!\"";
    }
    if (q.includes("thank") || q.includes("terima kasih") || q.includes("makasih")) {
      return lang === "id"
        ? "Pakai <strong>\"Makasih banyak ya\"</strong> biar terdengar akrab dan natural."
        : "Say <strong>\"Makasih banyak, ya\"</strong> to sound warm and natural.";
    }
    return lang === "id"
      ? "Coba tanyakan frasa sehari-hari seperti \"no spicy\", \"QRIS\", atau arti kata \"gas\"!"
      : "Try asking about everyday phrases like \"no spicy\", \"QRIS\", or what \"gas\" means!";
  };

  // Kirim pesan saat tekan Enter atau klik tombol panah
  galiChatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = galiChatInput.value.trim();
    if (!message) return;

    appendMessage(message, true);
    galiChatInput.value = "";

    setTimeout(() => {
      appendMessage(getGaliReply(message), false);
    }, 400);
  });

  // Hubungkan tombol "Ask this" & "Try Asking"
  document.querySelectorAll("[data-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const promptText = btn.getAttribute("data-prompt");
      if (!promptText) return;
      galiChatInput.value = promptText;
      galiChatForm.dispatchEvent(new Event("submit"));
      document.getElementById("chat-section")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Fitur Voice Input (Mic Mode Tahan)
  if (galiMicBtn) {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      galiMicBtn.addEventListener("click", () => {
        const lang = localStorage.getItem("gaulingo_lang") || "en";
        alert(
          lang === "id"
            ? "Browser kamu belum mendukung input suara. Gunakan Google Chrome atau Edge."
            : "Your browser doesn't support voice input. Please use Google Chrome or Edge."
        );
      });
    } else {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      let isListening = false;
      const originalPlaceholder = galiChatInput.placeholder;

      const startListening = (e) => {
        e.preventDefault();
        if (isListening) return;
        const lang = localStorage.getItem("gaulingo_lang") || "en";
        recognition.lang = lang === "id" ? "id-ID" : "en-US";
        try {
          recognition.start();
        } catch (err) {
          alert("Mic start error: " + err.message);
        }
      };

      const stopListening = (e) => {
        e.preventDefault();
        if (!isListening) return;
        recognition.stop();
      };

      // Mode tahan di desktop (mouse)
      galiMicBtn.addEventListener("mousedown", startListening);
      galiMicBtn.addEventListener("mouseup", stopListening);
      galiMicBtn.addEventListener("mouseleave", stopListening);

      // Mode tahan di HP (layar sentuh)
      galiMicBtn.addEventListener("touchstart", startListening, { passive: false });
      galiMicBtn.addEventListener("touchend", stopListening);
      galiMicBtn.addEventListener("touchcancel", stopListening);

      recognition.onstart = () => {
        isListening = true;
        const lang = localStorage.getItem("gaulingo_lang") || "en";
        galiMicBtn.classList.add("bg-nila", "text-white");
        galiMicBtn.classList.remove("bg-krem", "text-nila");
        galiChatInput.placeholder =
          lang === "id" ? "Mendengarkan... tahan sambil bicara" : "Listening... hold to speak";
      };

      recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = 0; i < event.results.length; i++) {
          const text = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += text + " ";
          } else {
            interimTranscript += text;
          }
        }
        galiChatInput.value = (finalTranscript + interimTranscript).trim();
      };

      recognition.onerror = (event) => {
        const lang = localStorage.getItem("gaulingo_lang") || "en";
        isListening = false;
        galiMicBtn.classList.remove("bg-nila", "text-white");
        galiMicBtn.classList.add("bg-krem", "text-nila");
        galiChatInput.placeholder = originalPlaceholder;

        if (event.error === "not-allowed") {
          alert(
            lang === "id"
              ? "Izin mikrofon ditolak. Izinkan akses mikrofon di setelan browser."
              : "Microphone permission denied. Allow microphone access in browser settings."
          );
        } else if (event.error === "network") {
          galiChatInput.placeholder =
            lang === "id"
              ? "Koneksi suara terputus — coba pakai Chrome di localhost"
              : "Voice network error — try Chrome on localhost";
        } else if (event.error === "no-speech") {
          galiChatInput.placeholder =
            lang === "id" ? "Tidak ada suara terdeteksi, coba lagi." : "No speech detected, try again.";
        } else {
          alert("Mic error: " + event.error);
        }
      };

      recognition.onend = () => {
        isListening = false;
        galiMicBtn.classList.remove("bg-nila", "text-white");
        galiMicBtn.classList.add("bg-krem", "text-nila");
        if (!galiChatInput.value) {
          galiChatInput.placeholder = originalPlaceholder;
        }
        galiChatInput.focus();
      };
    }
  }
}

const chatBodyEl = document.getElementById("gali-chat-body");
if (chatBodyEl) {
  chatBodyEl.addEventListener(
    "wheel",
    (e) => {
      const canScroll = chatBodyEl.scrollHeight > chatBodyEl.clientHeight;
      if (canScroll) {
        e.preventDefault();
        e.stopPropagation();
        chatBodyEl.scrollTop += e.deltaY;
      }
    },
    { passive: false }
  );
  chatBodyEl.addEventListener("touchmove", (e) => e.stopPropagation(), { passive: true });
}
(() => {
  const filterBtns = document.querySelectorAll(".culture-filter-btn");
  const grid = document.getElementById("cards-grid");
  const countEl = document.getElementById("culture-count");
  if (!filterBtns.length || !grid) return;

  const cards = [...grid.querySelectorAll(".situation-card")];

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.cultureFilter;
      let visible = 0;

      filterBtns.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });

      if (countEl) {
        const lang = localStorage.getItem("gaulingo_lang") || "en";
        countEl.textContent = lang === "id" ? `${visible} tips` : `${visible} tips`;
      }
    });
  });
})();
