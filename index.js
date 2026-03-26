const programs = {
  im: {
    title: "Informasjonsteknologi (IM)",
    description: "Lær om programmering, nettverk, datasikkerhet og digital utvikling gjennom praktiske prosjekter.",
    images: [
      "foto_av_kamera_v1.jpg",
      "foto_med_model_v1.jpg",
      "Se_deler_v1.jpg",
      "Skru_pc_v1.jpg"
    ]
  },
  helse: {
    title: "Helse og oppvekst",
    description: "Fokuser på omsorg, anatomi, fysiologi og kommunikasjonsferdigheter innen helsesektoren.",
    images: [
      "Gitar_v2.jpg",
      "Lek_v1.jpg",
      "Teining_v1.jpg"
    ]
  },
  salg: {
    title: "Salg og service",
    description: "Utforsk kundebehandling, markedsføring og økonomi i en aktiv salgs- og servicehverdag.",
    images: [
      "ssr_løk_v2.jpg",
      "ssr_mix_v1.jpg",
      "ssr_pult_1_v1.jpg",
      "ssr_vårullibox_v1.jpg"  // rettet til det som finnes
    ]
  }
};

let currentProgram = null;
let currentImageIndex = 0;

function showCurrentImage() {
  const program = programs[currentProgram];
  if (!program || !program.images || program.images.length === 0) return;

  const imageSrc = program.images[currentImageIndex];
  const imageEl = document.getElementById("program-image");
  imageEl.src = imageSrc;
  imageEl.alt = `${program.title} bilde ${currentImageIndex + 1}`;

  document.getElementById("image-counter").innerText = `${currentImageIndex + 1} / ${program.images.length}`;
}

function updateProgram(programKey) {
  const program = programs[programKey];
  if (!program) return;

  currentProgram = programKey;
  currentImageIndex = 0;

  document.getElementById("program-title").innerText = program.title;
  document.getElementById("program-description").innerText = program.description;

  showCurrentImage();

  document.querySelectorAll(".program-list button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.program === programKey);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".program-list button").forEach(btn => {
    btn.addEventListener("click", () => {
      updateProgram(btn.dataset.program);
    });
  });

  document.getElementById("prev-image").addEventListener("click", () => {
    if (!currentProgram) return;
    const count = programs[currentProgram].images.length;
    currentImageIndex = (currentImageIndex - 1 + count) % count;
    showCurrentImage();
  });

  document.getElementById("next-image").addEventListener("click", () => {
    if (!currentProgram) return;
    const count = programs[currentProgram].images.length;
    currentImageIndex = (currentImageIndex + 1) % count;
    showCurrentImage();
  });

  updateProgram("im");
});

