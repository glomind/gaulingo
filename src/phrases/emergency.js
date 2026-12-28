// Emergency page: phrases in Indonesian and the local languages.
(() => {
  if (!window.location.pathname.includes("emergency")) return;

  const emergencyPhrasesData = {
    Indonesia: [
      {
        phrase: "Tolong!",
        phonetic: "TO-long",
        en: "“Help!”",
        id: "“Tulung!” (Sunda)",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Saya butuh bantuan.",
        phonetic: "SAH-yah BOO-tooh ban-TOO-an",
        en: "“I need help.”",
        id: "“Abdi peryogi bantosan.” (Sunda)",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Rumah sakit di mana?",
        phonetic: "ROO-mah SAH-kit dee MAH-nah",
        en: "“Where is the hospital?”",
        id: "“Di mana rumah sakit?” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Panggil polisi, tolong.",
        phonetic: "PANG-gil po-LEE-see TO-long",
        en: "“Call the police, please.”",
        id: "“Punten saurkeun pulisi.” (Sunda)",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Saya tersesat.",
        phonetic: "SAH-yah ter-seh-SAT",
        en: "“I am lost.”",
        id: "“Abdi kasasar.” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomor ini.",
        phonetic: "hoo-BOO-ngee NO-mor EE-nee",
        en: "“Call this number.”",
        id: "“Hubungi nomer ieu.” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Minang: [
      {
        phrase: "Tolong!",
        phonetic: "TO-long",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Ambo paralu bantuan.",
        phonetic: "AHM-bo pah-RAH-loo ban-TOO-an",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Dima rumah sakik?",
        phonetic: "dee-MAH ROO-mah SAH-kik",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Panggia polisi, tolong.",
        phonetic: "PANG-gee-ah po-LEE-see TO-long",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Ambo tasesek.",
        phonetic: "AHM-bo tah-SEH-sek",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomo iko.",
        phonetic: "hoo-BOO-ngee NO-mo EE-ko",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Bali: [
      {
        phrase: "Tulung!",
        phonetic: "TOO-loong",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Tiang perlu bantuan.",
        phonetic: "TEE-ahng PER-loo ban-TOO-an",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Ring dija wenten rumah sakit?",
        phonetic: "reeng DEE-jah WEN-ten ROO-mah SAH-kit",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Kaukin polisi, tulung.",
        phonetic: "KOW-keen po-LEE-see TOO-loong",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Tiang paling.",
        phonetic: "TEE-ahng PAH-leeng",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungin nomer niki.",
        phonetic: "hoo-BOO-ngeen NO-mer NEE-kee",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Sunda: [
      {
        phrase: "Tulung!",
        phonetic: "TOO-loong",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Abdi peryogi bantosan.",
        phonetic: "AHB-dee per-YO-gee ban-TO-sahn",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Di mana rumah sakit?",
        phonetic: "dee MAH-nah ROO-mah SAH-kit",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Punten saurkeun pulisi.",
        phonetic: "POON-ten sah-OOR-kuhn poo-LEE-see",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Abdi kasasar.",
        phonetic: "AHB-dee kah-SAH-sahr",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomer ieu.",
        phonetic: "hoo-BOO-ngee NO-mer EE-yuh",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Bugis: [
      {
        phrase: "Tulung!",
        phonetic: "TOO-loong",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Paralluka' tulung.",
        phonetic: "pah-rahl-LOO-kah TOO-loong",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Kega monro rumah sakit?",
        phonetic: "KEH-gah MON-ro ROO-mah SAH-kit",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ollingi polisi, tulung.",
        phonetic: "ol-LEE-ngee po-LEE-see TOO-loong",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Pusaka'!",
        phonetic: "poo-SAH-kah",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomo' iyaé.",
        phonetic: "hoo-BOO-ngee NO-mo ee-YAH-eh",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Jawa: [
      {
        phrase: "Tulung!",
        phonetic: "TOO-loong",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Kula betah pitulungan.",
        phonetic: "KOO-law BEH-tah pee-too-LOO-ngahn",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Rumah sakit wonten pundi?",
        phonetic: "ROO-mah SAH-kit WON-ten POON-dee",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Timbali polisi, nyuwun tulung.",
        phonetic: "teem-BAH-lee po-LEE-see NYOO-woon TOO-loong",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Kula kesasar.",
        phonetic: "KOO-law keh-SAH-sahr",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomer niki.",
        phonetic: "hoo-BOO-ngee NO-mer NEE-kee",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Batak: [
      {
        phrase: "Urupi jolo!",
        phonetic: "oo-ROO-pee JO-lo",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Porlu au pangurupion.",
        phonetic: "POR-loo ow pah-ngoo-roo-PEE-on",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Didia do rumah sakit?",
        phonetic: "dee-DEE-ah do ROO-mah SAH-kit",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Jou polisi, tolong.",
        phonetic: "joh-OO po-LEE-see TO-long",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Liluan au.",
        phonetic: "lee-LOO-ahn ow",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomer on.",
        phonetic: "hoo-BOO-ngee NO-mer on",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Betawi: [
      {
        phrase: "Tolongin dong!",
        phonetic: "to-LO-ngeen dong",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Gue butuh bantuan nih.",
        phonetic: "goo-WEH BOO-tooh ban-TOO-an neeh",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Rumah sakit di mane ye?",
        phonetic: "ROO-mah SAH-kit dee MAH-neh yeh",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Panggilin polisi, tolong.",
        phonetic: "pang-GEE-leen po-LEE-see TO-long",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Gue nyasar nih.",
        phonetic: "goo-WEH NYAH-sahr neeh",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Telepon nomer ini ye.",
        phonetic: "teh-leh-PON NO-mer EE-nee yeh",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Banjar: [
      {
        phrase: "Tulung!",
        phonetic: "TOO-loong",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Ulun parlu bantuan.",
        phonetic: "OO-loon PAR-loo ban-TOO-an",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Di mana rumah sakit?",
        phonetic: "dee MAH-nah ROO-mah SAH-kit",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Kiyau polisi, tulung.",
        phonetic: "KEE-yow po-LEE-see TOO-loong",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Ulun tasasar.",
        phonetic: "OO-loon tah-SAH-sahr",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomer ngini.",
        phonetic: "hoo-BOO-ngee NO-mer NGEE-nee",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Papua: [
      {
        phrase: "Tolong e!",
        phonetic: "TO-long eh",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Sa butuh bantuan ini.",
        phonetic: "sah BOO-tooh ban-TOO-an EE-nee",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Rumah sakit ada di mana?",
        phonetic: "ROO-mah SAH-kit AH-dah dee MAH-nah",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Panggil polisi dulu, tolong.",
        phonetic: "PANG-gil po-LEE-see DOO-loo TO-long",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Sa su tersesat.",
        phonetic: "sah soo ter-seh-SAT",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomor ini e.",
        phonetic: "hoo-BOO-ngee NO-mor EE-nee eh",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
    ],
    Makassar: [
      {
        phrase: "Bantu'ma'!",
        phonetic: "BAHN-too-mah",
        en: "“Help!”",
        id: "“Tolong!”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Parallua' bantuyang.",
        phonetic: "pah-rahl-LOO-ah ban-TOO-yahng",
        en: "“I need help.”",
        id: "“Saya butuh bantuan.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Kemae rumah sakika?",
        phonetic: "keh-MAH-eh ROO-mah sah-KEE-kah",
        en: "“Where is the hospital?”",
        id: "“Rumah sakit di mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Kio'i polisi, tulung.",
        phonetic: "kee-OH-ee po-LEE-see TOO-loong",
        en: "“Call the police, please.”",
        id: "“Panggil polisi, tolong.”",
        tagEn: "Urgent",
        tagId: "Mendesak",
      },
      {
        phrase: "Lappasa'ma' ri aganga.",
        phonetic: "lahp-pah-SAH-mah ree ah-GAHNG-ah",
        en: "“I am lost.”",
        id: "“Saya tersesat.”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Hubungi nomo' anne.",
        phonetic: "hoo-BOO-ngee NO-mo AHN-neh",
        en: "“Call this number.”",
        id: "“Hubungi nomor ini.”",
        tagEn: "Asking",
        tagId: "Bertanya",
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

  function renderEmergencyPhrases() {
    const listItems = document.querySelectorAll("main ol > li");
    if (!listItems.length) return;

    const uiLang = getUiLang();
    const phrases =
      emergencyPhrasesData[activeDialect] || emergencyPhrasesData.Indonesia;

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

  function initEmergencySwitcher() {
    const btnIndo = document.getElementById("btn-indonesia");
    const daerahLabel = document.getElementById("daerah-label");
    const daerahList = document.getElementById("daerah-list");

    if (btnIndo) {
      btnIndo.addEventListener("click", () => {
        activeDialect = "Indonesia";
        renderEmergencyPhrases();
      });
    }

    if (daerahList) {
      daerahList.addEventListener("click", () => {
        setTimeout(() => {
          const picked = daerahLabel ? daerahLabel.textContent.trim() : "Sunda";
          if (emergencyPhrasesData[picked]) {
            activeDialect = picked;
            renderEmergencyPhrases();
          }
        }, 0);
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest(".site-lang__item")) {
        setTimeout(renderEmergencyPhrases, 0);
      }
    });

    renderEmergencyPhrases();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEmergencySwitcher);
  } else {
    initEmergencySwitcher();
  }
})();
