
class Enemy {
  constructor(row, col, value = 150) {
    this.row = row;
    this.col = col;
    this.value = value; // ID del sprite del enemigo
  }

  // IA básica: moverse hacia el jugador
  updateAI(player, rows, cols) {
    let dr = 0, dc = 0;
    if (player.row > this.row) dr = 1;
    else if (player.row < this.row) dr = -1;

    if (player.col > this.col) dc = 1;
    else if (player.col < this.col) dc = -1;

    this.tryMove(dr, dc, rows, cols);
  }

  tryMove(dr, dc, rows, cols) {
    const newRow = this.row + dr;
    const newCol = this.col + dc;

    // límites del mapa
    if (newRow < 0 || newRow >= rows) return;
    if (newCol < 0 || newCol >= cols) return;

    this.row = newRow;
    this.col = newCol;
  }
}
