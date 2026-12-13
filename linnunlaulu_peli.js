const sound_btn = document.querySelector("#sound_btn");
const bird_btn = document.querySelectorAll(".bird_btn");
const bird_images = document.querySelectorAll("#bird_image");
const bird_texts = document.querySelectorAll("#bird_text");
const bird_game_ennrollDialog = document.querySelector(
  "#birdgame_enroll-dialog",
);

const bird_game_next_btn = document.querySelector("#bird_game_close_btn");
const answer_result = document.querySelector("#bird_game_answer_result");

const bird_game_ennrollDialog_end = document.querySelector(
  "#birdgame_enroll-dialog_end",
);

const bird_game_final_result = document.querySelector(
  "#bird_game_final_result",
);

const bird_game_restart_btn = document.querySelector("#bird_game_restart_btn");
const bird_game_go_score_site_btn = document.querySelector(
  "#bird_game_go_score-site_btn",
);
let isPause = true;
sound_btn.addEventListener("click", soundBtnToiminto);

const kierros_info = document.querySelector("#kierros_info");
const pisteet_info = document.querySelector("#piste_info");
let level = 0;
let pisteet = 0;

/* popup hyödynnetty: https://www.youtube.com/watch?v=Rp0XsRIrkRU */

/* Pop_up napin close toiminto */
bird_game_next_btn.addEventListener("click", () => {
  bird_game_ennrollDialog.close();
  if (level === questions.length) {
    bird_game_final_result.textContent = `Tulos: ${pisteet}/${questions.length}`;
    bird_game_ennrollDialog_end.showModal();
  }
});

/* restart button */
bird_game_restart_btn.addEventListener("click", () => {
  window.location.reload(); /* TÄHÄN joku pisteiden tyhjennys? */
});

/* Pisteet sivulle meno */
bird_game_go_score_site_btn.addEventListener("click", () => {
  window.location.href = "../sivut/pistesivu.html";
});

let questions = [
  {
    track: "varis",
    options: [
      { kuva: "lokki.jpg", kuva_teksti: "lokki" },
      { kuva: "tintti.jpg", kuva_teksti: "talitiainen" },
      { kuva: "varis.jpg", kuva_teksti: "varis" },
    ],
    a: "varis",
  },
  {
    track: "talitiainen",
    options: [
      { kuva: "tintti.jpg", kuva_teksti: "Talitiainen" },
      { kuva: "mustarastas.jpg", kuva_teksti: "Mustarastas" },
      { kuva: "kaki.jpg", kuva_teksti: "Käki" },
    ],
    a: "Talitiainen",
  },
  {
    track: "harakka",
    options: [
      { kuva: "varis.jpg", kuva_teksti: "varis" },
      { kuva: "naakka.jpg", kuva_teksti: "naakka" },
      { kuva: "harakka.jpg", kuva_teksti: "harakka" },
    ],
    a: "harakka",
  },
  {
    track: "harmaalokki",
    options: [
      { kuva: "sinisorsa.jpg", kuva_teksti: "sinisorsa" },
      { kuva: "valkoposkihanhi.jpg", kuva_teksti: "valkoposkihanhi" },
      { kuva: "lokki.jpg", kuva_teksti: "harmaalokki" },
    ],
    a: "harmaalokki",
  },
  {
    track: "mustarastas",
    options: [
      { kuva: "mustarastas.jpg", kuva_teksti: "mustarastas" },
      { kuva: "varpunen.jpg", kuva_teksti: "varpunen" },
      { kuva: "laulurastas.jpg", kuva_teksti: "laulurastas" },
    ],
    a: "mustarastas",
  },
];

let bird_audio = new Audio(`../audio/${questions[level].track}.mp3`);

/* kierros info Aluksi */
tulosTaulu_Update();

/* Lintu vaihtoehtojen nappi toiminto */
bird_btn.forEach((item, index) => {
  item.addEventListener("click", (event) => {
    tulos = "";
    if (item.value == questions[level].a) {
      answer_result.style.color = "green";
      answer_result.textContent = "Oikein!";
      bird_game_ennrollDialog.showModal();
      tulos = "oikein";
      tulosTaulu_Update(tulos);
    } else {
      answer_result.style.color = "red";
      answer_result.textContent = "Väärin!";
      bird_game_ennrollDialog.showModal();
      tulos = "vaarin";
      tulosTaulu_Update(tulos);
    }
    isPause = false;
    soundBtnToiminto();
  });
});

/* play & pause nappi toiminnot */

function soundBtnToiminto() {
  isPause = !isPause;
  let btn_icon = document.querySelector("#btn_icon");
  if (!isPause) {
    bird_audio.play();
    btn_icon.innerHTML = "pause";
  } else {
    bird_audio.pause();
    btn_icon.innerHTML = "play_arrow";
  }
}

/* Tulostaulu päivittäminen */
function tulosTaulu_Update(tulos) {
  if (tulos === "oikein") {
    pisteet++;
    level++;
  }
  if (tulos == "vaarin") {
    level++;
  }
  pisteet_info.textContent = `Pisteet ${pisteet}/${questions.length}`;
  kierros_info.textContent = `Kierros ${Math.min(level + 1, questions.length)}/${questions.length}`;
  sessionStorage.setItem("loppuPisteetSaara", pisteet);
  newLevel();
}

/* SIsällön renderöinti */
function newLevel() {
  bird_btn.forEach((item, index) => {
    item.value = questions[level].options[index].kuva_teksti;
  });
  /* kuvien renderöinti */
  bird_images.forEach((item, index) => {
    item.src = `../kuvat/${questions[level].options[index].kuva}`;
    item.alt = questions[level].options[index].kuva_teksti;
  });

  /* lintujen tekstien renderöinti */
  bird_texts.forEach((item, index) => {
    item.textContent = questions[level].options[index].kuva_teksti;
  });
  /* äänen vaihto */
  bird_audio.src = `../audio/${questions[level].track}.mp3`;
}

/* seuraa audion loppumista */
bird_audio.addEventListener("ended", (event) => {
  btn_icon.innerHTML = "play_arrow";
  isPause = !isPause;
});
