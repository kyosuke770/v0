const cards = [
  { jp: "すぐに終わらせますね。", en: "I'll be quick." },
  { jp: "もう少しで終わります。", en: "I'm almost done." },
  { jp: "お待たせしました。", en: "Sorry for the wait." }
];

let index = 0;
let showEn = false;

const jpEl = document.getElementById("jp");
const enEl = document.getElementById("en");
const nextBtn = document.getElementById("next");

function render() {
  jpEl.textContent = cards[index].jp;
  enEl.textContent = showEn ? cards[index].en : "タップして答え";
}

document.getElementById("card").addEventListener("click", () => {
  showEn = !showEn;
  render();
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % cards.length;
  showEn = false;
  render();
});

render();
