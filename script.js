const flowers = [
  {
    name: "Kadupul Flower",
    scientific: "Epiphyllum oxypetalum",
    region: "Sri Lanka & tropical Asia",
    rarity: "Legendary",
    fact: "The Kadupul flower blooms only at night and withers before dawn, which is why it is sometimes called the 'queen of the night'."
  },
  {
    name: "Middlemist Red",
    scientific: "Camellia japonica",
    region: "New Zealand & United Kingdom",
    rarity: "Ultra rare",
    fact: "Middlemist Red is considered one of the rarest flowers in the world, with only two known plants currently in existence."
  },
  {
    name: "Jade Vine",
    scientific: "Strongylodon macrobotrys",
    region: "Rainforests of the Philippines",
    rarity: "Rare",
    fact: "The Jade Vine produces pendants of turquoise flowers that can glow under sunlight due to their unique pigmentation."
  },
  {
    name: "Corpse Flower",
    scientific: "Amorphophallus titanum",
    region: "Sumatra, Indonesia",
    rarity: "Endangered",
    fact: "The Corpse Flower releases a powerful smell of rotting meat to attract carrion beetles for pollination, and can grow over 3 meters tall."
  },
  {
    name: "Ghost Orchid",
    scientific: "Dendrophylax lindenii",
    region: "Florida & Cuba swamps",
    rarity: "Very rare",
    fact: "Ghost Orchids have no leaves; they appear to float in the air and rely on a relationship with fungi to obtain nutrients."
  },
  {
    name: "Chocolate Cosmos",
    scientific: "Cosmos atrosanguineus",
    region: "Mexico",
    rarity: "Extinct in the wild",
    fact: "Chocolate Cosmos has deep red-brown petals and a natural fragrance that smells like dark chocolate."
  },
  {
    name: "Black Bat Flower",
    scientific: "Tacca chantrieri",
    region: "Southeast Asia",
    rarity: "Uncommon",
    fact: "The Black Bat Flower has dark purple 'wings' and long whisker-like bracts, making it look like a flying bat."
  }
];

const flowerNameEl = document.getElementById("flowerName");
const scientificNameEl = document.getElementById("scientificName");
const factTextEl = document.getElementById("factText");
const regionTextEl = document.getElementById("regionText");
const rarityBadgeEl = document.getElementById("rarityBadge");
const counterEl = document.getElementById("counter");
const newFactBtn = document.getElementById("newFactBtn");

let factsViewed = 0;
let lastIndex = -1;

function getRandomFlowerIndex() {
  if (flowers.length === 1) return 0;

  let index;
  do {
    index = Math.floor(Math.random() * flowers.length);
  } while (index === lastIndex);

  lastIndex = index;
  return index;
}

function updateCard() {
  const flower = flowers[getRandomFlowerIndex()];

  // fade out
  factTextEl.style.opacity = 0;
  flowerNameEl.style.opacity = 0;
  scientificNameEl.style.opacity = 0;

  setTimeout(() => {
    flowerNameEl.textContent = flower.name;
    scientificNameEl.textContent = flower.scientific;
    factTextEl.textContent = flower.fact;
    regionTextEl.textContent = flower.region;
    rarityBadgeEl.textContent = flower.rarity;

    factsViewed++;
    counterEl.textContent = factsViewed;

    // fade in
    factTextEl.style.opacity = 1;
    flowerNameEl.style.opacity = 1;
    scientificNameEl.style.opacity = 1;
  }, 200);
}

newFactBtn.addEventListener("click", updateCard);
