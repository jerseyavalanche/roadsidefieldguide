const plants = [
  {
    name: "Dame’s rocket",
    latin: "Hesperis matronalis",
    status: "Invasive",
    bloom: "May–July",
    origin: "Eurasia; brought as an ornamental garden flower.",
    habitat: "Roadsides, ditches, woodland edges, and disturbed ground.",
    quickId: "Four petals in purple, pink, or white clusters; native phlox has five petals.",
    description:
      "A fragrant spring roadside aristocrat that looks local but behaves like a garden escapee with expansion plans.",
    rating: "Roadside rating: perfumed aristocrat with invasive paperwork.",
    color: "#9b76d1",
    accent: "#f4edf9",
    tags: ["Non-native", "Invasive", "Garden escapee", "Purple", "Pretty But Suspect"],
  },
  {
    name: "Common milkweed",
    latin: "Asclepias syriaca",
    status: "Native",
    bloom: "June–August",
    origin: "Native to eastern North America.",
    habitat: "Sunny roadsides, fields, lots, meadow strips, and open edges.",
    quickId: "Tall broad leaves with round pink flower globes that smell sweet in summer.",
    description:
      "Roadside infrastructure for monarch caterpillars and a nectar stop for many pollinators.",
    rating: "Roadside rating: 10/10 monarch kingdom.",
    color: "#d98bb7",
    accent: "#f7d46a",
    tags: ["Native", "Pollinator", "Milkweed", "Pink"],
  },
  {
    name: "Chicory",
    latin: "Cichorium intybus",
    status: "Non-native",
    bloom: "June–October",
    origin: "Europe; naturalized across much of North America.",
    habitat: "Dry sunny shoulders, compacted soil, banks, lots, and field edges.",
    quickId: "Pale blue flowers on wiry stems, often open in the morning.",
    description:
      "The electric blue ghost-flower of midsummer roadsides: not native, very familiar, impossible to ignore.",
    rating: "Roadside rating: sky-blue immigrant of the gravel shoulder.",
    color: "#78aeda",
    accent: "#e8f3f8",
    tags: ["Non-native", "Blue", "Sunny shoulder", "Pretty But Suspect"],
  },
  {
    name: "Queen Anne’s lace",
    latin: "Daucus carota",
    status: "Non-native",
    bloom: "June–September",
    origin: "Europe and southwest Asia; also known as wild carrot.",
    habitat: "Dry sunny roadsides, fields, banks, and disturbed ground.",
    quickId: "Flat white umbrella flower heads, sometimes with one dark dot in the center.",
    description:
      "Old-world lacework that looks delicate but thrives in the rough economy of the shoulder.",
    rating: "Roadside rating: bridal lace with ditch-side ambitions.",
    color: "#f7f3df",
    accent: "#5b352d",
    tags: ["Non-native", "White", "Sunny shoulder", "Old Farm Ghosts"],
  },
  {
    name: "Goldenrod",
    latin: "Solidago spp.",
    status: "Native",
    bloom: "August–October",
    origin: "Many species are native to New York and the Northeast.",
    habitat: "Sunny roadsides, old fields, meadow edges, and open disturbed sites.",
    quickId: "Yellow sprays or plumes in late summer and fall; not the main hay fever culprit.",
    description:
      "The fall pollinator buffet wrongly blamed for allergies while quietly feeding late-season insects.",
    rating: "Roadside rating: golden hour for bees.",
    color: "#f0bf2f",
    accent: "#496b3a",
    tags: ["Native", "Pollinator", "Yellow", "Fall"],
  },
  {
    name: "Crown vetch",
    latin: "Securigera varia",
    status: "Invasive",
    bloom: "May–August",
    origin: "Europe, Asia, and Africa; planted for erosion control.",
    habitat: "Road banks, slopes, embankments, rail edges, and unmown disturbed areas.",
    quickId: "Sprawling mats with pink-and-white pea-like flower crowns.",
    description:
      "A useful erosion-control idea that can become a thick mat crowding out other roadside plants.",
    rating: "Roadside rating: erosion blanket with expansion plans.",
    color: "#e5a1c4",
    accent: "#ffffff",
    tags: ["Non-native", "Invasive", "Pink", "Erosion control"],
  },
  {
    name: "Joe-Pye weed",
    latin: "Eutrochium spp.",
    status: "Native",
    bloom: "July–September",
    origin: "Native to eastern North America.",
    habitat: "Wet ditches, swales, damp meadows, stream edges, and low roadside cuts.",
    quickId: "Tall stems topped with dusty pink-purple flower domes.",
    description:
      "A ditch giant that turns wet roadside edges into butterfly towers by late summer.",
    rating: "Roadside rating: monarch apartment building in a swale.",
    color: "#bd7aa2",
    accent: "#9fc7d6",
    tags: ["Native", "Wet ditch", "Pollinator", "Pink", "Ditch Giants"],
  },
  {
    name: "Blue vervain",
    latin: "Verbena hastata",
    status: "Native",
    bloom: "July–September",
    origin: "Native to North America.",
    habitat: "Wet roadside ditches, pond edges, marsh margins, and damp fields.",
    quickId: "Slender purple-blue flower spikes that bloom in little rings up the stem.",
    description:
      "A native purple spire for the wetter side of the road, especially where ditches hold moisture.",
    rating: "Roadside rating: wet-ditch signal flare for pollinators.",
    color: "#7267c8",
    accent: "#9fc7d6",
    tags: ["Native", "Wet ditch", "Blue", "Purple", "Ditch Giants"],
  },
  {
    name: "Oxeye daisy",
    latin: "Leucanthemum vulgare",
    status: "Non-native",
    bloom: "May–August",
    origin: "Europe and Asia; naturalized in fields and disturbed places.",
    habitat: "Roadsides, pastures, meadows, sunny banks, and old fields.",
    quickId: "Classic white daisy rays around a yellow center in open sunny areas.",
    description:
      "It looks like the default setting for wildflower, which is exactly why its origin story surprises people.",
    rating: "Roadside rating: cheerful colonizer in a daisy costume.",
    color: "#ffffff",
    accent: "#f0bf2f",
    tags: ["Non-native", "White", "Yellow", "Sunny shoulder"],
  },
  {
    name: "Orange daylily",
    latin: "Hemerocallis fulva",
    status: "Garden escapee",
    bloom: "June–July",
    origin: "Asia; widely planted around homes and gardens.",
    habitat: "Roadside clumps near old homes, stone walls, ditches, and field edges.",
    quickId: "Orange lily flowers with sword-like leaves in dense, persistent clumps.",
    description:
      "Sometimes a roadside flower is a historical marker: an abandoned garden flag still waving.",
    rating: "Roadside rating: old homestead ghost in orange.",
    color: "#dd7737",
    accent: "#f7d46a",
    tags: ["Non-native", "Garden escapee", "Orange", "Old Farm Ghosts"],
  },
  {
    name: "New England aster",
    latin: "Symphyotrichum novae-angliae",
    status: "Native",
    bloom: "August–October",
    origin: "Native to eastern and central North America.",
    habitat: "Moist roadsides, meadows, field edges, and sunny open patches.",
    quickId: "Purple daisy-like flowers with yellow centers late in the season.",
    description:
      "A late-season native bloom that keeps the roadside buffet open when summer starts closing down.",
    rating: "Roadside rating: fall fuel station for wings.",
    color: "#7b65c7",
    accent: "#f0bf2f",
    tags: ["Native", "Pollinator", "Purple", "Fall"],
  },
  {
    name: "Wild bergamot",
    latin: "Monarda fistulosa",
    status: "Native",
    bloom: "July–September",
    origin: "Native to North America.",
    habitat: "Sunny field edges, dry meadows, roadsides, and open woodland borders.",
    quickId: "Lavender-pink shaggy flower heads with minty, square-stemmed foliage.",
    description:
      "A native bee balm with firework flowers and the kind of pollinator traffic that makes a shoulder feel alive.",
    rating: "Roadside rating: lavender fireworks for bees.",
    color: "#b980c8",
    accent: "#496b3a",
    tags: ["Native", "Pollinator", "Purple", "Sunny shoulder"],
  },
];

const grid = document.querySelector("#plant-grid");
const template = document.querySelector("#plant-card-template");
const searchInput = document.querySelector("#plant-search");
const filters = Array.from(document.querySelectorAll(".filter"));
let activeFilter = "all";

function searchableText(plant) {
  return [
    plant.name,
    plant.latin,
    plant.status,
    plant.bloom,
    plant.origin,
    plant.habitat,
    plant.quickId,
    plant.description,
    plant.rating,
    ...plant.tags,
  ]
    .join(" ")
    .toLowerCase();
}

function matchesFilter(plant) {
  if (activeFilter === "all") return true;
  return plant.status === activeFilter || plant.tags.includes(activeFilter);
}

function renderPlants() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const matches = plants.filter((plant) => {
    return matchesFilter(plant) && searchableText(plant).includes(searchTerm);
  });

  grid.innerHTML = "";

  if (matches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No blooms match that search yet. Try a color, habitat, native status, or common name.";
    grid.append(empty);
    return;
  }

  matches.forEach((plant) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.style.setProperty("--flower", plant.color);
    card.style.setProperty("--accent", plant.accent);
    card.querySelector("h3").textContent = plant.name;
    card.querySelector(".latin").textContent = plant.latin;
    card.querySelector(".status").textContent = plant.status;
    card.querySelector(".bloom").textContent = plant.bloom;
    card.querySelector(".description").textContent = plant.description;
    card.querySelector(".origin").textContent = plant.origin;
    card.querySelector(".habitat").textContent = plant.habitat;
    card.querySelector(".id").textContent = plant.quickId;
    card.querySelector(".rating").textContent = plant.rating;
    grid.append(card);
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => filter.classList.toggle("active", filter === button));
    renderPlants();
  });
});

searchInput.addEventListener("input", renderPlants);
renderPlants();
