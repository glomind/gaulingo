// School page: phrases in Indonesian and the local languages.
(() => {
  if (!window.location.pathname.includes("school")) return;

  const schoolPhrasesData = {
    Indonesia: [
      {
        phrase: "Permisi, Pak.",
        phonetic: "per-MEE-see pak",
        en: "“Excuse me, sir.”",
        id: "“Punten, Pa.” (Sunda)",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Boleh pinjam pulpen?",
        phonetic: "BO-leh PIN-jam POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Kénging nambut pulpen?” (Sunda)",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Saya belum mengerti.",
        phonetic: "SAH-yah buh-LOOM muh-NGER-tee",
        en: "“I do not understand yet.”",
        id: "“Abdi teu acan ngartos.” (Sunda)",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tolong ulangi sekali lagi.",
        phonetic: "TO-long oo-LAHNG-ee suh-KAH-lee LAH-gee",
        en: "“Please repeat that once more.”",
        id: "“Punten balikan deui sakali deui.” (Sunda)",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin ke kamar mandi.",
        phonetic: "EE-zeen keh KAH-mahr MAHN-dee",
        en: "“May I go to the restroom?”",
        id: "“Permios ka jamban.” (Sunda)",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Terima kasih, Pak!",
        phonetic: "teh-REE-mah KAH-see pahk",
        en: "“Thank you, sir!”",
        id: "“Hatur nuhun, Pa!” (Sunda)",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Minang: [
      {
        phrase: "Permisi, Pak.",
        phonetic: "per-MEE-see pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Buliah pinjam pena?",
        phonetic: "BOO-lee-ah PEEN-jahm PEH-nah",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ambo alun mangarati.",
        phonetic: "AHM-bo AH-loon mah-ngah-RAH-tee",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tolong ulang sakali lai.",
        phonetic: "TO-long OO-lahng sah-KAH-lee LAH-ee",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin ka kamar mandi.",
        phonetic: "EE-zeen kah KAH-mahr MAHN-dee",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Tarimo kasih, Pak!",
        phonetic: "tah-REE-mo KAH-sih pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Bali: [
      {
        phrase: "Nunas lugra, Pak.",
        phonetic: "NOO-nahs LOO-grah pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Dados nyilih pulpen?",
        phonetic: "DAH-dos NYEE-leeh POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Tiang durung resep.",
        phonetic: "TEE-ahng DOO-roong REH-sep",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Durusang malih pisan.",
        phonetic: "doo-ROO-sahng MAH-leeh PEE-sahn",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tiang nunas izin ka toilet.",
        phonetic: "TEE-ahng NOO-nahs EE-zeen kah TOY-leht",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Suksma, Pak!",
        phonetic: "SOOK-smah pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Sunda: [
      {
        phrase: "Punten, Pa.",
        phonetic: "POON-ten pah",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Kénging nambut pulpen?",
        phonetic: "KAY-ngeeng NAHM-boot POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Abdi teu acan ngartos.",
        phonetic: "AHB-dee tuh AH-chahn NGAHR-tos",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Punten balikan deui sakali deui.",
        phonetic: "POON-ten bah-LEE-kahn DUH-ee sah-KAH-lee DUH-ee",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Permios ka jamban.",
        phonetic: "pehr-MEE-os kah JAHM-bahn",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Hatur nuhun, Pa!",
        phonetic: "HAH-toor NOO-hoon pah",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Bugis: [
      {
        phrase: "Tabe', Pak.",
        phonetic: "TAH-beh pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Weddikka minreng pulpen?",
        phonetic: "wed-DEEK-kah MEEN-reng POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Dé'pa upahangngi.",
        phonetic: "DEH-pah oo-pah-HAHNG-ngee",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tulung ulenngi siwali.",
        phonetic: "TOO-loong oo-LENG-ngee see-WAH-lee",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin lao kamar mandi.",
        phonetic: "EE-zeen LAH-oh KAH-mahr MAHN-dee",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Tarima kasi, Pak!",
        phonetic: "tah-REE-mah KAH-see pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Jawa: [
      {
        phrase: "Nyuwun sewu, Pak.",
        phonetic: "NYOO-woon SEH-woo pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Angsal ngampil pulpen?",
        phonetic: "AHNG-sahl NGAHM-peel POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Kula dereng mangertos.",
        phonetic: "KOO-law DEH-reng mah-NGER-tos",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Nyuwun dipunbaleni malih.",
        phonetic: "NYOO-woon dee-poon-bah-LEH-nee MAH-leeh",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Nyuwun izin dhateng wingking.",
        phonetic: "NYOO-woon EE-zeen DAH-tehn WEENG-keeng",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Matur nuwun, Pak!",
        phonetic: "MAH-toor NOO-woon pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Batak: [
      {
        phrase: "Santabi, Pak.",
        phonetic: "sahn-TAH-bee pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Boi hupinjam pulpen?",
        phonetic: "BO-ee hoo-PEEN-jahm POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ndang huantusi dope.",
        phonetic: "ndahng hoo-ahn-TOO-see DO-peh",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tolong ulahi sahali nari.",
        phonetic: "TO-long oo-LAH-hee sah-HAH-lee NAH-ree",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Permisi tu kamar mandi.",
        phonetic: "pehr-MEE-see too KAH-mahr MAHN-dee",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Mauliate, Pak!",
        phonetic: "mau-lee-AH-teh pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Betawi: [
      {
        phrase: "Permisi ye, Pak.",
        phonetic: "per-MEE-see yeh pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Boleh pinjem pulpen kagak?",
        phonetic: "BO-leh PEEN-jem POOL-pen KAH-gak",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Aye belon ngarti.",
        phonetic: "AH-yeh buh-LON NGAHR-tee",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tolong ulangin sekali lagi.",
        phonetic: "TO-long oo-LAHNG-in suh-KAH-lee LAH-gee",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin ke kamar mandi, ye.",
        phonetic: "EE-zeen keh KAH-mahr MAHN-dee yeh",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Makasih ye, Pak!",
        phonetic: "mah-KAH-sih yeh pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Banjar: [
      {
        phrase: "Permisi, Pa.",
        phonetic: "per-MEE-see pah",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Kawa lah ulun mahinjam pulpen?",
        phonetic: "KAH-wah lah OO-loon mah-HEEN-jahm POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Ulun balum paham.",
        phonetic: "OO-loon BAH-loom PAH-hahm",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tulung ulangi sakali lagi.",
        phonetic: "TOO-loong oo-LAHNG-ee sah-KAH-lee LAH-gee",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin ka kamar mandi.",
        phonetic: "EE-zeen kah KAH-mahr MAHN-dee",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Tarima kasih, Pak!",
        phonetic: "tah-REE-mah KAH-sih pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Papua: [
      {
        phrase: "Permisi, Pak.",
        phonetic: "per-MEE-see pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Sa boleh pinjam pulpen ka?",
        phonetic: "sah BO-leh PEEN-jahm POOL-pen kah",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Sa belum mangarti.",
        phonetic: "sah buh-LOOM mah-NGAHR-tee",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tolong ulang satu kali lagi.",
        phonetic: "TO-long OO-lahng SAH-too KAH-lee LAH-gee",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin pi kamar mandi.",
        phonetic: "EE-zeen pee KAH-mahr MAHN-dee",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Makasih, Pak!",
        phonetic: "mah-KAH-sih pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
    ],
    Makassar: [
      {
        phrase: "Tabe', Pak.",
        phonetic: "TAH-beh pak",
        en: "“Excuse me, sir.”",
        id: "“Permisi, Pak.”",
        tagEn: "Politeness",
        tagId: "Kesopanan",
      },
      {
        phrase: "Kulleja' amminreng pulpen?",
        phonetic: "kool-LEH-jah ahm-MEEN-reng POOL-pen",
        en: "“May I borrow a pen?”",
        id: "“Boleh pinjam pulpen?”",
        tagEn: "Asking",
        tagId: "Bertanya",
      },
      {
        phrase: "Tenapa kupahangi.",
        phonetic: "teh-NAH-pah koo-pah-HAH-ngee",
        en: "“I do not understand yet.”",
        id: "“Saya belum mengerti.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Tulungki' ulanngi sikali pole.",
        phonetic: "too-LOONG-kee oo-LAHNG-ngee see-KAH-lee PO-leh",
        en: "“Please repeat that once more.”",
        id: "“Tolong ulangi sekali lagi.”",
        tagEn: "Clarifying",
        tagId: "Mengklarifikasi",
      },
      {
        phrase: "Izin ri kamara' je'ne'.",
        phonetic: "EE-zeen ree KAH-mah-rah jeh-NEH",
        en: "“May I go to the restroom?”",
        id: "“Izin ke kamar mandi.”",
        tagEn: "Permission",
        tagId: "Izin",
      },
      {
        phrase: "Tarima kasi, Pak!",
        phonetic: "tah-REE-mah KAH-see pahk",
        en: "“Thank you, sir!”",
        id: "“Terima kasih, Pak!”",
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

  function renderSchoolPhrases() {
    const listItems = document.querySelectorAll("main ol > li");
    if (!listItems.length) return;

    const uiLang = getUiLang();
    const phrases =
      schoolPhrasesData[activeDialect] || schoolPhrasesData.Indonesia;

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

  function initSchoolSwitcher() {
    const btnIndo = document.getElementById("btn-indonesia");
    const daerahLabel = document.getElementById("daerah-label");
    const daerahList = document.getElementById("daerah-list");

    if (btnIndo) {
      btnIndo.addEventListener("click", () => {
        activeDialect = "Indonesia";
        renderSchoolPhrases();
      });
    }

    if (daerahList) {
      daerahList.addEventListener("click", () => {
        setTimeout(() => {
          const picked = daerahLabel ? daerahLabel.textContent.trim() : "Sunda";
          if (schoolPhrasesData[picked]) {
            activeDialect = picked;
            renderSchoolPhrases();
          }
        }, 0);
      });
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest(".site-lang__item")) {
        setTimeout(renderSchoolPhrases, 0);
      }
    });

    renderSchoolPhrases();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSchoolSwitcher);
  } else {
    initSchoolSwitcher();
  }
})();
