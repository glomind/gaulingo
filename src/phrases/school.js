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
        phrase: "Totalnya berapa?",
        phonetic: "toh-TAL-nyah beh-RAH-pah",
        en: "“What is the total?”",
        id: "“Jumlahna sabaraha?” (Sunda)",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Terima kasih, Bu!",
        phonetic: "teh-REE-mah KAH-see boo",
        en: "“Thank you, ma’am!”",
        id: "“Hatur nuhun, Bu!” (Sunda)",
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
        phrase: "Bara sadonyo?",
        phonetic: "BAH-rah sah-DO-nyo",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Tarimo kasih, Bu!",
        phonetic: "tah-REE-mo KAH-seeh boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Kuda samian?",
        phonetic: "KOO-dah sah-MEE-ahn",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Suksma, Bu!",
        phonetic: "SOOKS-mah boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Jumlahna sabaraha?",
        phonetic: "JOOM-lah-nah sah-bah-RAH-hah",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Hatur nuhun, Bu!",
        phonetic: "HAH-toor NOO-hoon boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Siaga maneng?",
        phonetic: "see-AH-gah MAH-neng",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Kurru sumange', Bu!",
        phonetic: "KOOR-roo soo-MAH-ngeh boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Sedantenipun pinten?",
        phonetic: "seh-dahn-teh-nee-POON PEEN-ten",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Matur nuwun, Bu!",
        phonetic: "MAH-toor NOO-woon boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Sadia sude?",
        phonetic: "SAH-dee-ah SOO-deh",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Mauliate, Bu!",
        phonetic: "mah-oo-lee-AH-teh boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Semuanya berapaan?",
        phonetic: "seh-MOO-ah-nyah beh-RAH-pah-an",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Makasih ye, Bu!",
        phonetic: "mah-KAH-sih yeh boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Berapa samunyaan?",
        phonetic: "beh-RAH-pah sah-moo-NYAH-ahn",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Terima kasih, Bu!",
        phonetic: "teh-REE-mah KAH-see boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Samua barapa?",
        phonetic: "sah-MOO-ah bah-RAH-pah",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Terima kasih, Bu!",
        phonetic: "teh-REE-mah KAH-see boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
        phrase: "Siapa ngaseng?",
        phonetic: "see-AH-pah NGAH-seng",
        en: "“What is the total?”",
        id: "“Totalnya berapa?”",
        tagEn: "Paying",
        tagId: "Membayar",
      },
      {
        phrase: "Tarima kasi, Bu!",
        phonetic: "tah-REE-mah KAH-see boo",
        en: "“Thank you, ma’am!”",
        id: "“Terima kasih, Bu!”",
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
