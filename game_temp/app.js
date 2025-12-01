
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Canvas a pantalla
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Crea la matriz y cárgala desde el mapa
const mapMatrix = new Matrix(15, 15);  // Tamaño inicial (luego se sincroniza)
mapMatrix.fillFromArray(MAP_DATA[1]);  // 🔧 ahora rows/cols quedan en 20x20 reales

// Construir conjunto de índices usados en el mapa
const usedIndices = new Set();
for (const row of MAP_DATA[1]) {
  for (const value of row) {
    usedIndices.add(value);
  }
}

const images = {};
let loadedCount = 0;
const totalImages = usedIndices.size;

// Cargar solo las imágenes necesarias
for (const idx of usedIndices) {
  const img = new Image();
  img.src = `assets/${idx}.png`;

  img.onload = () => {
    loadedCount++;
    if (loadedCount === totalImages) {
      const game = new Game("gameCanvas", mapMatrix, images);
      game.draw();
    }
  };

  img.onerror = () => {
    console.warn(`No se encontró assets/${idx}.png`);
    loadedCount++;
    if (loadedCount === totalImages) {
      const game = new Game("gameCanvas", mapMatrix, images);
      game.draw();
    }
  };

  images[idx] = img;
}

// Música al primer clic/tecla/touch
window.addEventListener("load", () => {
  const audio = document.getElementById("bgm");
  const initAudio = () => {
    audio.play().catch(err => {
      console.warn("No se pudo iniciar el audio:", err);
    });
    document.removeEventListener("click", initAudio);
    document.removeEventListener("keydown", initAudio);
    document.removeEventListener("touchstart", initAudio);
  };

  document.addEventListener("click", initAudio);
  document.addEventListener("keydown", initAudio);
  document.addEventListener("touchstart", initAudio);
});
