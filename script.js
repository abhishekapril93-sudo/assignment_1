const DESTINATIONS = {
  santorini: {
    meta: "Cyclades Islands · Best time: May – October",
    title: "Santorini, Greece",
    image: "images/santorini.jpg",
    alt: "Whitewashed cliffside buildings and blue domes overlooking the Aegean Sea in Santorini, Greece",
    description:
      "Carved into the rim of an ancient volcanic caldera, Santorini blends dramatic cliffside views with relaxed Mediterranean charm. Wander marble lanes in Oia, explore archaeological ruins at Akrotiri, and linger over sunset dinners overlooking the sea.",
    highlights: [
      "Golden-hour views from Oia and Fira",
      "Volcanic red and black sand beaches",
      "Boat tours across the caldera and hot springs",
    ],
  },
  kyoto: {
    meta: "Kansai Region · Best time: March – May & October – November",
    title: "Kyoto, Japan",
    image: "images/kyoto.jpg",
    alt: "Traditional wooden pagoda surrounded by blooming cherry blossom trees in Kyoto, Japan",
    description:
      "Once Japan's imperial capital for over a millennium, Kyoto preserves classic architecture, tranquil zen gardens, and seasonal beauty. Visit historic shrines at dawn, sip matcha in Higashiyama, and stroll beneath glowing blossoms in spring.",
    highlights: [
      "Historic streets of Gion and Higashiyama",
      "Fushimi Inari torii gates and Arashiyama bamboo grove",
      "Traditional tea ceremonies and seasonal kaiseki dining",
    ],
  },
  banff: {
    meta: "Alberta Rockies · Best time: June – September & December – March",
    title: "Banff, Canada",
    image: "images/banff.jpg",
    alt: "Turquoise glacial lake reflecting snow-capped mountains in Banff National Park, Canada",
    description:
      "Canada's oldest national park delivers sweeping alpine scenery in every season. Paddle across glacier-fed lakes in summer, spot wildlife along quiet valley drives, or hit world-class powder slopes surrounded by jagged peaks in winter.",
    highlights: [
      "Lake Louise and Moraine Lake sunrise viewpoints",
      "Scenic Icefields Parkway mountain drive",
      "Year-round hiking, canoeing, and hot springs",
    ],
  },
};

const modal = document.getElementById("destination-modal");
const modalClose = document.getElementById("modal-close");
const modalImage = document.getElementById("modal-image");
const modalMeta = document.getElementById("modal-meta");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalHighlights = document.getElementById("modal-highlights");

let lastFocusedButton = null;

function openModal(key, triggerButton) {
  const item = DESTINATIONS[key];
  if (!item) return;

  lastFocusedButton = triggerButton;
  modalImage.src = item.image;
  modalImage.alt = item.alt;
  modalMeta.textContent = item.meta;
  modalTitle.textContent = item.title;
  modalDescription.textContent = item.description;

  modalHighlights.innerHTML = "";
  item.highlights.forEach((highlight) => {
    const li = document.createElement("li");
    li.textContent = highlight;
    modalHighlights.appendChild(li);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedButton) {
    lastFocusedButton.focus();
  }
}

document.querySelectorAll("[data-destination]").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.destination, button);
  });
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});
