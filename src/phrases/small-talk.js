// Small talk page: phrases in Indonesian and the local languages.
(() => {
  if (!window.location.pathname.includes("small-talk")) return;

  const smallTalkPhrasesData = {
    Indonesia: [
      {
        phrase: "Kenalin, aku Sam.",
        phonetic: "keh-NAH-lin AH-koo Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Nepangkeun, abdi Sam.” (Sunda)",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Asalnya dari mana?",
        phonetic: "ah-SAL-nyah dah-ree MAH-nah",
        en: "“Where are you from?”",
        id: "“Ti mana kawitna?” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Sudah lama di sini?",
        phonetic: "SOO-dah LAH-mah dee SEE-nee",
        en: "“Have you been here long?”",
        id: "“Tos lami di dieu?” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Seru, ya, di sini.",
        phonetic: "seh-ROO yah dee SEE-nee",
        en: "“It is fun here, is it not.”",
        id: "“Ramé nya di dieu.” (Sunda)",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Boleh minta kontak?",
        phonetic: "BO-leh MIN-tah KON-tak",
        en: "“Can I get your contact?”",
        id: "“Kénging nyuhunkeun kontak?” (Sunda)",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Sampai ketemu lagi!",
        phonetic: "SAM-pai keh-TEH-moo LAH-gee",
        en: "“See you again!”",
        id: "“Pendak deui engké!” (Sunda)",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Minang: [
      {
        phrase: "Kenalin, ambo Sam.",
        phonetic: "keh-NAH-lin AHM-bo Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Dari ma asa sanak?",
        phonetic: "DAH-ree mah AH-sah SAH-nahk",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Lah lamo di siko?",
        phonetic: "lah LAH-mo dee SEE-ko",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Rami bana di siko, yo.",
        phonetic: "RAH-mee BAH-nah dee SEE-ko yo",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Buliah mintak kontak?",
        phonetic: "BOO-lee-ah MEEN-tahk KON-tak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Basuo wak baliak yo!",
        phonetic: "bah-SOO-oh wahk BAH-lee-ak yo",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Bali: [
      {
        phrase: "Tiang Sam, kenken?",
        phonetic: "TEE-ang Sam KEN-ken",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Saking dija ragane?",
        phonetic: "SAH-keeng DEE-jah rah-GAH-neh",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Suba makelo iriki?",
        phonetic: "SOO-bah mah-KEH-lo ee-REE-kee",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Rame pesan iriki, nggih.",
        phonetic: "RAH-meh PEH-sahn ee-REE-kee nggih",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Dados nunas kontak?",
        phonetic: "DAH-dos NOO-nahs KON-tak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Ketemu buin manian!",
        phonetic: "keh-TEH-moo BOO-een mah-NEE-ahn",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Sunda: [
      {
        phrase: "Nepangkeun, abdi Sam.",
        phonetic: "neh-PAHNG-kuhn AHB-dee Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Ti mana kawitna?",
        phonetic: "tee MAH-nah kah-WEET-nah",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Tos lami di dieu?",
        phonetic: "tos LAH-mee dee DEE-yuh",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ramé nya di dieu.",
        phonetic: "RAH-may nyah dee DEE-yuh",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Kénging nyuhunkeun kontak?",
        phonetic: "KAY-ngeeng nyoo-HOON-kuhn KON-tak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Pendak deui engké!",
        phonetic: "PEN-dahk DUH-ee ENG-kay",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Bugis: [
      {
        phrase: "Arengku Sam.",
        phonetic: "ah-RENG-koo Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Polé kega asengmu?",
        phonetic: "po-LAY KEH-gah ah-SENG-moo",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Maittani monro okkoe?",
        phonetic: "mah-eet-TAH-nee MON-ro ok-KO-eh",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Marammé ladde' okkoe.",
        phonetic: "mah-RAHM-may LAHD-deh ok-KO-eh",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Weddikka méllau kontak?",
        phonetic: "wed-DEEK-kah MEL-low KON-tak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Siruntu' paimeng!",
        phonetic: "see-ROON-too pah-EE-meng",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Jawa: [
      {
        phrase: "Tepangaken, kula Sam.",
        phonetic: "teh-pah-NGAH-ken KOO-law Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Saking pundi asalipun?",
        phonetic: "SAH-keeng POON-dee ah-sah-lee-POON",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Sampun dangu wonten mriki?",
        phonetic: "SAHM-poon DAH-ngoo WON-ten MREE-kee",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Rame nggih wonten mriki.",
        phonetic: "RAH-meh nggeeh WON-ten MREE-kee",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Saged nyuwun kontakipun?",
        phonetic: "SAH-ged NYOO-woon kon-tah-kee-POON",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Kepanggih malih nggih!",
        phonetic: "keh-PAHNG-geeh MAH-leeh nggeeh",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Batak: [
      {
        phrase: "Goarhu si Sam.",
        phonetic: "go-AR-hoo see Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Sian dia do haroroanmu?",
        phonetic: "SEE-ahn DEE-ah do hah-ro-RO-ahn-moo",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Nunga leleng ho dison?",
        phonetic: "NOO-ngah LEH-leng ho dee-SON",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Rame hian dison, da.",
        phonetic: "RAH-meh HEE-ahn dee-SON dah",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Boi do pangido kontakmu?",
        phonetic: "BO-ee do pah-NGEE-do KON-tahk-moo",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Pajumpang muse hita!",
        phonetic: "pah-JOOM-pahng MOO-seh HEE-tah",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Betawi: [
      {
        phrase: "Kenalin, gue Sam.",
        phonetic: "keh-NAH-lin goo-WEH Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Lu asal dari mane?",
        phonetic: "loo AH-sahl DAH-ree MAH-neh",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Udah lama di mari?",
        phonetic: "OO-dah LAH-mah dee MAH-ree",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Seru ye di mari.",
        phonetic: "seh-ROO yeh dee MAH-ree",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Boleh minta kontak kagak?",
        phonetic: "BO-leh MEEN-tah KON-tak KAH-gak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Ketemu lagi ye!",
        phonetic: "keh-TEH-moo LAH-gee yeh",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Banjar: [
      {
        phrase: "Ngaran ulun Sam.",
        phonetic: "NGAH-rahn OO-loon Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Dari mana asal pian?",
        phonetic: "DAH-ree MAH-nah AH-sahl PEE-ahn",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Sudah lawas kah di sini?",
        phonetic: "SOO-dah LAH-wahs kah dee SEE-nee",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Rami banar di sini lah.",
        phonetic: "RAH-mee BAH-nar dee SEE-nee lah",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Kawa lah minta kontak?",
        phonetic: "KAH-wah lah MEEN-tah KON-tak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Batamuan pulang kaina!",
        phonetic: "bah-tah-MOO-ahn POO-lahng kah-EE-nah",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Papua: [
      {
        phrase: "Sa pu nama Sam.",
        phonetic: "sah poo NAH-mah Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Ko asal dari mana?",
        phonetic: "ko AH-sahl DAH-ree MAH-nah",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ko su lama di sini?",
        phonetic: "ko soo LAH-mah dee SEE-nee",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Asik skali di sini e.",
        phonetic: "AH-seek SKAH-lee dee SEE-nee eh",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Bisa minta kontak ka?",
        phonetic: "BEE-sah MEEN-tah KON-tak kah",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Nanti tong ketemu lagi!",
        phonetic: "NAHN-tee tong keh-TEH-moo LAH-gee",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
    ],
    Makassar: [
      {
        phrase: "Arengku Sam.",
        phonetic: "ah-RENG-koo Sam",
        en: "“Nice to meet you, I am Sam.”",
        id: "“Kenalin, aku Sam.”",
        tagEn: "Opening",
        tagId: "Pembuka",
      },
      {
        phrase: "Battukemaeki'?",
        phonetic: "baht-too-keh-MAH-eh-kee",
        en: "“Where are you from?”",
        id: "“Asalnya dari mana?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Sallomaki' ri anne?",
        phonetic: "sahl-lo-MAH-kee ree AHN-neh",
        en: "“Have you been here long?”",
        id: "“Sudah lama di sini?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Rannu dudu ri anne.",
        phonetic: "RAHN-noo DOO-doo ree AHN-neh",
        en: "“It is fun here, is it not.”",
        id: "“Seru, ya, di sini.”",
        tagEn: "Small talk",
        tagId: "Basa-basi",
      },
      {
        phrase: "Kulleja' appala' kontak?",
        phonetic: "kool-LEH-jah ahp-PAH-lah KON-tak",
        en: "“Can I get your contact?”",
        id: "“Boleh minta kontak?”",
        tagEn: "Closing",
        tagId: "Penutup",
      },
      {
        phrase: "Siruntu' poleki' sallang!",
        phonetic: "see-ROON-too po-LEH-kee SAHL-lahng",
        en: "“See you again!”",
        id: "“Sampai ketemu lagi!”",
        tagEn: "Closing",
        tagId: "Penutup",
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

  function renderSmallTalkPhrases() {
    const listItems = document.querySelectorAll("main ol > li");
    if (!listItems.length) return;

    const uiLang = getUiLang();
    const phrases =
      smallTalkPhrasesData[activeDialect] || smallTalkPhrasesData.Indonesia;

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

  function initSmallTalkSwitcher() {
    const btnIndo = document.getElementById("btn-indonesia");
    const daerahLabel = document.getElementById("daerah-label");
    const daerahList = document.getElementById("daerah-list");

    if (btnIndo) {
      btnIndo.addEventListener("click", () => {
        activeDialect = "Indonesia";
        renderSmallTalkPhrases();
      });
    }

    if (daerahList) {
      daerahList.addEventListener("click", () => {
        setTimeout(() => {
          const picked = daerahLabel ? daerahLabel.textContent.trim() : "Sunda";
          if (smallTalkPhrasesData[picked]) {
            activeDialect = picked;
            renderSmallTalkPhrases();
          }
        }, 0);
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest(".site-lang__item")) {
        setTimeout(renderSmallTalkPhrases, 0);
      }
    });

    renderSmallTalkPhrases();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSmallTalkSwitcher);
  } else {
    initSmallTalkSwitcher();
  }
})();
