// Minibus page: phrases in Indonesian and the local languages.
(() => {
  if (!window.location.pathname.includes("minibus")) return;

  const minibusPhrasesData = {
    Indonesia: [
      {
        phrase: "Kiri, Bang!",
        phonetic: "KEE-ree bang",
        en: "“Stop here, please!”",
        id: "“Kénca, Mang!” (Sunda)",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lewat Pasar Baru?",
        phonetic: "LEH-wat PAH-sar BAH-roo",
        en: "“Do you pass Pasar Baru?”",
        id: "“Ngaliwat Pasar Baru teu?” (Sunda)",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Ongkosnya berapa?",
        phonetic: "ong-KOS-nyah beh-RAH-pah",
        en: "“How much is the fare?”",
        id: "“Ongkosna sabaraha?” (Sunda)",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di depan, ya.",
        phonetic: "TOO-roon dee deh-PAN yah",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di payun, nya.” (Sunda)",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Masih jauh?",
        phonetic: "MAH-see JAH-ooh",
        en: "“Is it still far?”",
        id: "“Masih tebih teu?” (Sunda)",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Permisi, numpang lewat.",
        phonetic: "per-MEE-see NOOM-pang LEH-wat",
        en: "“Excuse me, coming through.”",
        id: "“Punten, ngiring ngalangkung.” (Sunda)",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Minang: [
      {
        phrase: "Kida, Da!",
        phonetic: "KEE-dah dah",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lewaik Pasar Baru?",
        phonetic: "LEH-waik PAH-sar BAH-roo",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Bara ongkosnyo?",
        phonetic: "BAH-rah ong-KOS-nyo",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di muko, yo.",
        phonetic: "TOO-roon dee MOO-ko yo",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Masih jauah?",
        phonetic: "MAH-seeh jah-OO-ah",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Permisi, numpang lalu.",
        phonetic: "per-MEE-see NOOM-pahng LAH-loo",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Bali: [
      {
        phrase: "Kebot, Bli!",
        phonetic: "KEH-bot blee",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Ngeliwat Pasar Baru?",
        phonetic: "ngeh-LEE-waht PAH-sar BAH-roo",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Kuda ongkosne?",
        phonetic: "KOO-dah ong-KOS-neh",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun ring ajeng, nggih.",
        phonetic: "TOO-roon reeng AH-jeng nggih",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Kari doh?",
        phonetic: "KAH-ree doh",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Ampura, ngelintang dumun.",
        phonetic: "ahm-POO-rah ngeh-LEEN-tahng DOO-moon",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Sunda: [
      {
        phrase: "Kénca, Mang!",
        phonetic: "KEN-chah mahng",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Ngaliwat Pasar Baru teu?",
        phonetic: "ngah-LEE-waht PAH-sar BAH-roo tuh",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Ongkosna sabaraha?",
        phonetic: "ong-KOS-nah sah-bah-RAH-hah",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di payun, nya.",
        phonetic: "TOO-roon dee PAH-yoon nyah",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Masih tebih teu?",
        phonetic: "MAH-seeh TEH-beeh tuh",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Punten, ngiring ngalangkung.",
        phonetic: "POON-ten NGEE-reeng ngah-LAHNG-koong",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Bugis: [
      {
        phrase: "Kairi, Daeng!",
        phonetic: "kah-EE-ree DAH-eng",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lalo ri Pasar Baru?",
        phonetic: "LAH-lo ree PAH-sar BAH-roo",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Siaga ongkosna?",
        phonetic: "see-AH-gah ong-KOS-nah",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Nono' ri olo, di.",
        phonetic: "NO-no ree O-lo dee",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Mabéla mupa?",
        phonetic: "mah-BEH-lah MOO-pah",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Tabe', lao riolo.",
        phonetic: "TAH-beh LAH-oh ree-O-lo",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Jawa: [
      {
        phrase: "Kiri, Mas!",
        phonetic: "KEE-ree mahs",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Liwat Pasar Baru mboten?",
        phonetic: "LEE-waht PAH-sar BAH-roo MBO-ten",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Ongkosipun pinten?",
        phonetic: "ong-ko-see-POON PEEN-ten",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Mandhap ngajeng, nggih.",
        phonetic: "MAHN-dahp NGAH-jeng nggeeh",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Taksih tebih?",
        phonetic: "TAHK-seeh TEH-beeh",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Nuwun sewu, ndherek langkung.",
        phonetic: "NOO-woon SEH-woo NDEH-rek LAHNG-koong",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Batak: [
      {
        phrase: "Hambirang, Bang!",
        phonetic: "hahm-BEE-rahng bang",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Mamolus Pasar Baru do on?",
        phonetic: "mah-MO-loos PAH-sar BAH-roo do on",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Sadia ongkosna?",
        phonetic: "SAH-dee-ah ong-KOS-nah",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di jolo, da.",
        phonetic: "TOO-roon dee JO-lo dah",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Dao dope?",
        phonetic: "DAH-oh DO-peh",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Santabi, mamolus jolo.",
        phonetic: "sahn-TAH-bee mah-MO-loos JO-lo",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Betawi: [
      {
        phrase: "Kiri, Bang!",
        phonetic: "KEE-ree bang",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lewat Pasar Baru kagak?",
        phonetic: "LEH-waht PAH-sar BAH-roo KAH-gahk",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Ongkosnye berapaan?",
        phonetic: "ong-KOS-nyeh beh-RAH-pah-ahn",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di depan, ye.",
        phonetic: "TOO-roon dee deh-PAHN yeh",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Masih jauh kagak?",
        phonetic: "MAH-seeh JAH-ooh KAH-gahk",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Permisi ye, numpang lewat.",
        phonetic: "per-MEE-see yeh NOOM-pahng LEH-waht",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Banjar: [
      {
        phrase: "Kiwa, Mang!",
        phonetic: "KEE-wah mahng",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lalu Pasar Baru lah?",
        phonetic: "LAH-loo PAH-sar BAH-roo lah",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Barapa ongkosnya?",
        phonetic: "bah-RAH-pah ong-KOS-nyah",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di hadapan, lah.",
        phonetic: "TOO-roon dee hah-DAH-pahn lah",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Masih jauh kah?",
        phonetic: "MAH-seeh JAH-ooh kah",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Permisi, umpat lalu lah.",
        phonetic: "per-MEE-see OOM-paht LAH-loo lah",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Papua: [
      {
        phrase: "Kiri, Kaka!",
        phonetic: "KEE-ree KAH-kah",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lewat Pasar Baru ka?",
        phonetic: "LEH-waht PAH-sar BAH-roo kah",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Ongkos berapa?",
        phonetic: "ong-KOS beh-RAH-pah",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Turun di depan situ, e.",
        phonetic: "TOO-roon dee deh-PAHN SEE-too eh",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Masih jauh ka?",
        phonetic: "MAH-seeh JAH-ooh kah",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Permisi e, numpang lewat.",
        phonetic: "per-MEE-see eh NOOM-pahng LEH-waht",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Makassar: [
      {
        phrase: "Kairi, Daeng!",
        phonetic: "kah-EE-ree DAH-eng",
        en: "“Stop here, please!”",
        id: "“Kiri, Bang!”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Lalo ri Pasar Baru ji?",
        phonetic: "LAH-lo ree PAH-sar BAH-roo jee",
        en: "“Do you pass Pasar Baru?”",
        id: "“Lewat Pasar Baru?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Siapa ongkosna?",
        phonetic: "see-AH-pah ong-KOS-nah",
        en: "“How much is the fare?”",
        id: "“Ongkosnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Naung ri dallekang, di.",
        phonetic: "NAH-oong ree dahl-LEH-kahng dee",
        en: "“Getting off just ahead, please.”",
        id: "“Turun di depan, ya.”",
        tagEn: "Stopping",
        tagId: "Berhenti",
      },
      {
        phrase: "Bellaija?",
        phonetic: "bel-LAH-ee-jah",
        en: "“Is it still far?”",
        id: "“Masih jauh?”",
        tagEn: "Route",
        tagId: "Rute",
      },
      {
        phrase: "Tabe', lalo riolo.",
        phonetic: "TAH-beh LAH-lo ree-O-lo",
        en: "“Excuse me, coming through.”",
        id: "“Permisi, numpang lewat.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
  };

  let activeDialect = "Indonesia";

  function getUiLang() {
    const activeBtn = document.querySelector(
      '.site-lang__item[aria-pressed="true"]',
    );
    return activeBtn && activeBtn.textContent.trim().toUpperCase() === "ID"
      ? "id"
      : "en";
  }

  function renderMinibusPhrases() {
    const listItems = document.querySelectorAll("main ol > li");
    if (!listItems.length) return;

    const uiLang = getUiLang();
    const phrases =
      minibusPhrasesData[activeDialect] || minibusPhrasesData.Indonesia;

    listItems.forEach((li, idx) => {
      const item = phrases[idx];
      if (!item) return;

      const heading = li.querySelector("h3");
      const metaPs = li.querySelectorAll("div > div > p");
      const playBtn = li.querySelector("button");

      if (heading) heading.textContent = item.phrase;
      if (metaPs[0])
        metaPs[0].textContent = uiLang === "id" ? item.id : item.en;
      if (metaPs[1]) metaPs[1].textContent = item.phonetic;
      if (metaPs[2])
        metaPs[2].textContent = uiLang === "id" ? item.tagId : item.tagEn;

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

  function initMinibusSwitcher() {
    const btnIndo = document.getElementById("btn-indonesia");
    const daerahLabel = document.getElementById("daerah-label");
    const daerahList = document.getElementById("daerah-list");

    if (btnIndo) {
      btnIndo.addEventListener("click", () => {
        activeDialect = "Indonesia";
        renderMinibusPhrases();
      });
    }

    if (daerahList) {
      daerahList.addEventListener("click", () => {
        setTimeout(() => {
          const picked = daerahLabel ? daerahLabel.textContent.trim() : "Sunda";
          if (minibusPhrasesData[picked]) {
            activeDialect = picked;
            renderMinibusPhrases();
          }
        }, 0);
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest(".site-lang__item")) {
        setTimeout(renderMinibusPhrases, 0);
      }
    });

    renderMinibusPhrases();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMinibusSwitcher);
  } else {
    initMinibusSwitcher();
  }
})();
