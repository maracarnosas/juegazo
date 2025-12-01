
class Game {
  startCellCleared = false;

  constructor(canvasId, mapMatrix, images) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");

    // Dimensiones REALES del mapa (ya sincronizadas por Matrix.fillFromArray)
    this.rows = mapMatrix.rows;  // 20
    this.cols = mapMatrix.cols;  // 20

    // 👇 Usa tiles cuadrados que caben en pantalla
    this.cellSize = Math.floor(
      Math.min(this.canvas.width / this.cols, this.canvas.height / this.rows)
    );

    this.mapMatrix = mapMatrix;
    this.images = images;

    // Crear jugador
    this.player = this.initPlayer();
    this.enemies = this.initEnemies();

    // Cámara
    this.offsetX = 0;
    this.offsetY = 0;
    this.updateCamera();

    // Controles
    this.initControls();
  }

  updateCamera() {
    const targetX = this.player.col * this.cellSize;
    const targetY = this.player.row * this.cellSize;

    this.offsetX = targetX - this.canvas.width / 2;
    this.offsetY = targetY - this.canvas.height / 2;

    const worldWidth = this.cols * this.cellSize;
    const worldHeight = this.rows * this.cellSize;

    const maxOffsetX = worldWidth - this.canvas.width;
    const maxOffsetY = worldHeight - this.canvas.height;

    // Soporta mapas más pequeños que el canvas
    this.offsetX = Math.max(0, Math.min(this.offsetX, Math.max(0, maxOffsetX)));
    this.offsetY = Math.max(0, Math.min(this.offsetY, Math.max(0, maxOffsetY)));
  }
  
  initEnemies() {
    const list = [];
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.mapMatrix.getValue(r, c) === 150) {
          list.push(new Enemy(r, c, 150));
        }
      }
    }
    return list;
  }


  initPlayer() {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.mapMatrix.getValue(r, c) === 100) {
          return new Player(r, c, 100);
        }
      }
    }
    return new Player(0, 0, 100);
  }

  initControls() {
    document.addEventListener("keydown", (e) => {
      switch (e.key) {
        case "ArrowUp":
          this.handleMove(-1, 0);
          new Audio("assets/sounds/move.mp3").play();
          break;
        case "ArrowDown":
          this.handleMove(1, 0);
          new Audio("assets/sounds/move.mp3").play();
          break;
        case "ArrowLeft":
          this.handleMove(0, -1);
          new Audio("assets/sounds/move.mp3").play();
          break;
        case "ArrowRight":
          this.handleMove(0, 1);
          new Audio("assets/sounds/move.mp3").play();
          break;
      }
    });
  }

  handleMove(dr, dc) {
    const beforeRow = this.player.row;
    const beforeCol = this.player.col;

    this.player.move(dr, dc, this.rows, this.cols);

    const moved = this.player.row !== beforeRow || this.player.col !== beforeCol;

    if (moved && !this.startCellCleared) {
      this.mapMatrix.setValue(beforeRow, beforeCol, 1);
      this.startCellCleared = true;
    }

    this.updateCamera();
    this.draw();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Dibujar tiles con cámara
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const value = this.mapMatrix.getValue(r, c);
        const img = this.images[value];
        if (img) {
          this.ctx.drawImage(
            img,
            c * this.cellSize - this.offsetX,
            r * this.cellSize - this.offsetY,
            this.cellSize,
            this.cellSize
          );
        }
      }
    }
    
    for (const enemy of this.enemies) {
      const enemyImg = this.images[enemy.value];
      if (enemyImg) {
        this.ctx.drawImage(
          enemyImg,
          enemy.col * this.cellSize - this.offsetX,
          enemy.row * this.cellSize - this.offsetY,
          this.cellSize,
          this.cellSize
        );
      }
    }


    // Dibujar jugador encima
    const playerImg = this.images[this.player.value];
    if (playerImg) {
      this.ctx.drawImage(
        playerImg,
        this.player.col * this.cellSize - this.offsetX,
        this.player.row * this.cellSize - this.offsetY,
        this.cellSize,
        this.cellSize
      );
    }
  }
}
