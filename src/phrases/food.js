// Food page: phrases in Indonesian and the local languages.
(() => {
  if (!window.location.pathname.includes("food")) return;

  const foodPhrasesData = {
    Indonesia: [
      {
        phrase: "Nggak pedas, ya.",
        phonetic: "ngGAK puh-DAHS yah",
        en: "“Not spicy, please.”",
        id: "“Teu lada, nya.” (Sunda)",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ada yang tanpa daging?",
        phonetic: "AH-dah yang TAN-pah DAH-ging",
        en: "“Is there anything without meat?”",
        id: "“Aya nu teu nganggo daging?” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Saya pesan satu, ya.",
        phonetic: "SAH-yah puh-SAN SAH-too yah",
        en: "“I will order one, please.”",
        id: "“Abdi mesen hiji, nya.” (Sunda)",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ini isinya apa?",
        phonetic: "EE-nee ee-SEE-nyah AH-pah",
        en: "“What is in this?”",
        id: "“Ieu eusina naon?” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Minumnya es teh.",
        phonetic: "mee-NOOM-nyah es teh",
        en: "“Iced tea to drink.”",
        id: "“Eueutna és téh.” (Sunda)",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Enak banget!",
        phonetic: "eh-NAK BANG-et",
        en: "“This is really good!”",
        id: "“Raoseun pisan!” (Sunda)",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Minang: [
      {
        phrase: "Jan padeh-padeh, yo.",
        phonetic: "jahn PAH-deh PAH-deh yo",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ado nan indak pakai dagiang?",
        phonetic: "AH-do nahn EEN-dahk PAH-kai DAH-gee-ahng",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ambo pasan ciek, yo.",
        phonetic: "AHM-bo PAH-sahn CHEE-ek yo",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Iko isinyo apo?",
        phonetic: "EE-ko ee-SEE-nyo AH-po",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Minumnyo es teh.",
        phonetic: "mee-NOOM-nyo es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Lamak bana!",
        phonetic: "LAH-mahk BAH-nah",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Bali: [
      {
        phrase: "Sampunang lalah, nggih.",
        phonetic: "sahm-POO-nahng LAH-lah nggih",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Wenten sane ten madaging ulam?",
        phonetic: "WEN-ten SAH-neh ten mah-DAH-geeng OO-lahm",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Tiang mesen siki, nggih.",
        phonetic: "TEE-ahng MEH-sen SEE-kee nggih",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Niki dagingnyane napi?",
        phonetic: "NEE-kee dah-geeng-NYAH-neh NAH-pee",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Inumannyane es teh.",
        phonetic: "ee-noo-mahn-NYAH-neh es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Jaen pesan!",
        phonetic: "JAH-en PEH-sahn",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Sunda: [
      {
        phrase: "Teu lada, nya.",
        phonetic: "tuh LAH-dah nyah",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Aya nu teu nganggo daging?",
        phonetic: "AH-yah noo tuh NGAHNG-go DAH-geeng",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Abdi mesen hiji, nya.",
        phonetic: "AHB-dee MEH-sen HEE-jee nyah",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ieu eusina naon?",
        phonetic: "EE-yuh uh-SEE-nah NAH-on",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Eueutna és téh.",
        phonetic: "UH-uht-nah es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Raoseun pisan!",
        phonetic: "rah-O-suhn PEE-sahn",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Bugis: [
      {
        phrase: "Aja' mapedde', di.",
        phonetic: "AH-jah mah-PED-deh dee",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Engka dé' naoloi juku?",
        phonetic: "ENG-kah deh nah-o-LO-ee JOO-koo",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Maéloka' mappeseng séddi.",
        phonetic: "mah-EH-lo-kah mahp-PEH-seng SED-dee",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Aga lise'na iye?",
        phonetic: "AH-gah lee-SEH-nah EE-yeh",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Minunganna es teh.",
        phonetic: "mee-noo-NGAHN-nah es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Macenning ladde'!",
        phonetic: "mah-CHEN-neeng LAHD-deh",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Jawa: [
      {
        phrase: "Mboten pedhes, nggih.",
        phonetic: "MBO-ten PEH-des nggeeh",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Wonten ingkang tanpa daging?",
        phonetic: "WON-ten EENG-kahng TAHN-pah DAH-geeng",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Kula pesen setunggal, nggih.",
        phonetic: "KOO-law PEH-sen seh-TOONG-gahl nggeeh",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Niki isinipun napa?",
        phonetic: "NEE-kee ee-see-nee-POON NAH-poh",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Unjukanipun es teh.",
        phonetic: "oon-joo-kah-nee-POON es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Eco sanget!",
        phonetic: "EH-choh SAH-nget",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Batak: [
      {
        phrase: "Unang pedas, da.",
        phonetic: "OO-nahng PEH-das dah",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Adong do na so mardaging?",
        phonetic: "AH-dong do nah so mar-DAH-geeng",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Huorder ma sada, da.",
        phonetic: "hoo-OR-der mah SAH-dah dah",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Aha do isina on?",
        phonetic: "AH-hah do ee-SEE-nah on",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Siinumonna es teh.",
        phonetic: "see-ee-noo-MON-nah es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Tabo hian!",
        phonetic: "TAH-bo HEE-ahn",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Betawi: [
      {
        phrase: "Kagak pedes, ye.",
        phonetic: "KAH-gahk PEH-des yeh",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ade nyang kagak pake daging?",
        phonetic: "AH-deh nyahng KAH-gahk PAH-keh DAH-geeng",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Aye pesen atu, ye.",
        phonetic: "AH-yeh PEH-sen AH-too yeh",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ini isinye ape?",
        phonetic: "EE-nee ee-SEE-nyeh AH-peh",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Minumnye es teh.",
        phonetic: "mee-NOOM-nyeh es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Sedep bener!",
        phonetic: "SEH-dep BEH-ner",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Banjar: [
      {
        phrase: "Kada padas, lah.",
        phonetic: "KAH-dah PAH-dahs lah",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ada nang kada badaging?",
        phonetic: "AH-dah nahng KAH-dah bah-DAH-geeng",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ulun pasan sabuting, lah.",
        phonetic: "OO-loon PAH-sahn sah-BOO-teeng lah",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ngini isinya apa?",
        phonetic: "NGEE-nee ee-SEE-nyah AH-pah",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Minumnya es teh.",
        phonetic: "mee-NOOM-nyah es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Nyaman banar!",
        phonetic: "NYAH-mahn BAH-nar",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Papua: [
      {
        phrase: "Tra usah pedis, e.",
        phonetic: "trah OO-sah PEH-dees eh",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ada yang tra pake daging ka?",
        phonetic: "AH-dah yahng trah PAH-keh DAH-geeng kah",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Sa pesan satu, e.",
        phonetic: "sah PEH-sahn SAH-too eh",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Ini de pu isi apa?",
        phonetic: "EE-nee deh poo EE-see AH-pah",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Minumnya es teh.",
        phonetic: "mee-NOOM-nyah es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Enak skali!",
        phonetic: "EH-nahk SKAH-lee",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
      },
    ],
    Makassar: [
      {
        phrase: "Teaki' pedisi, di.",
        phonetic: "teh-AH-kee peh-DEE-see dee",
        en: "“Not spicy, please.”",
        id: "“Nggak pedas, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Nia' tena daginna?",
        phonetic: "nee-AH TEH-nah dah-GEEN-nah",
        en: "“Is there anything without meat?”",
        id: "“Ada yang tanpa daging?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Appesangnga' se're.",
        phonetic: "ahp-PEH-sahng-ngah SEH-reh",
        en: "“I will order one, please.”",
        id: "“Saya pesan satu, ya.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Apa lise'na anne?",
        phonetic: "AH-pah lee-SEH-nah AHN-neh",
        en: "“What is in this?”",
        id: "“Ini isinya apa?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Inunganna es teh.",
        phonetic: "ee-noo-NGAHN-nah es teh",
        en: "“Iced tea to drink.”",
        id: "“Minumnya es teh.”",
        tagEn: "Ordering",
        tagId: "Memesan",
      },
      {
        phrase: "Nyaman dudu!",
        phonetic: "NYAH-mahn DOO-doo",
        en: "“This is really good!”",
        id: "“Enak banget!”",
        tagEn: "Praise",
        tagId: "Pujian",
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

  function renderFoodPhrases() {
    const listItems = document.querySelectorAll("main ol > li");
    if (!listItems.length) return;

    const uiLang = getUiLang();
    const phrases = foodPhrasesData[activeDialect] || foodPhrasesData.Indonesia;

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

  function initFoodSwitcher() {
    const btnIndo = document.getElementById("btn-indonesia");
    const daerahLabel = document.getElementById("daerah-label");
    const daerahList = document.getElementById("daerah-list");

    if (btnIndo) {
      btnIndo.addEventListener("click", () => {
        activeDialect = "Indonesia";
        renderFoodPhrases();
      });
    }

    if (daerahList) {
      daerahList.addEventListener("click", () => {
        setTimeout(() => {
          const picked = daerahLabel ? daerahLabel.textContent.trim() : "Sunda";
          if (foodPhrasesData[picked]) {
            activeDialect = picked;
            renderFoodPhrases();
          }
        }, 0);
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest(".site-lang__item")) {
        setTimeout(renderFoodPhrases, 0);
      }
    });

    renderFoodPhrases();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFoodSwitcher);
  } else {
    initFoodSwitcher();
  }
})();
