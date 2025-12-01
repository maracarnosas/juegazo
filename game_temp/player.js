
class Player {
  constructor(row, col, value = 100) {
    this.row = row;
    this.col = col;
    this.value = value; // solo para localizar; no lo usaremos para dibujar

    // Animación y dirección
    this.direction = 'down';      // 'up' | 'down' | 'left' | 'right'
    this.state = 'idle';          // 'idle' | 'walk'
    this.frameIndex = 0;
    this.frameTimer = 0;
    this.frameDelay = 0.12;       // segundos por frame (ajústalo al gusto)
  }

  // Solo límites; la colisión por tiles la manejamos en Game.handleMove(...)
  move(dr, dc, rows, cols) {
    const newRow = this.row + dr;
    const newCol = this.col + dc;
    if (newRow < 0 || newRow >= rows) return;
    if (newCol < 0 || newCol >= cols) return;

    // Actualiza pos y estado/dirección
    this.row = newRow;
    this.col = newCol;
    if (dr < 0) this.direction = 'up';
    else if (dr > 0) this.direction = 'down';
    else if (dc < 0) this.direction = 'left';
    else if (dc > 0) this.direction = 'right';

    this.state = 'walk';
  }

  // Llamar cada frame con dt.
  updateAnimation(dt, isMoving) {
    this.frameTimer += dt;

    // si no se está moviendo, estado idle y velocidad de animación menor (opcional)
    this.state = isMoving ? 'walk' : 'idle';

    // Avanza frame cuando toca
    if (this.frameTimer >= this.frameDelay) {
      this.frameTimer = 0;
      this.frameIndex++;
    }
  }

  // Devuelve el índice de sprite a dibujar según estado/dirección/frameIndex
  getCurrentSpriteIndex(spriteSets) {
    const set =
      this.state === 'walk'
        ? spriteSets.walk[this.direction]
        : spriteSets.idle[this.direction];

    // Evita overflow
    const idx = set[this.frameIndex % set.length];
    return idx;
  }
}
