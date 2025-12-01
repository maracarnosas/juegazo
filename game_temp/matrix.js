
class Matrix {
  rows;
  cols;
  data;

  constructor(rowsParam, colsParam, defaultValue = 1) {
    this.rows = rowsParam;
    this.cols = colsParam;
    this.data = [];
    for (let i = 0; i < rowsParam; i++) {
      const rowTemp = [];
      for (let j = 0; j < colsParam; j++) {
        rowTemp.push(defaultValue);
      }
      this.data.push(rowTemp);
    }
  }

  isValidPosition(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }

  setValue(row, col, value) {
    if (this.isValidPosition(row, col)) {
      this.data[row][col] = value;
    }
  }

  getValue(row, col) {
    if (!this.isValidPosition(row, col)) return null;
    return this.data[row][col];
  }

  // 🔧 Importante: sincroniza tamaño con el arreglo recibido
  fillFromArray(array2D) {
    this.data = array2D;
    this.rows = array2D.length;
    this.cols = array2D[0]?.length ?? 0;
  }

  toString() {
    return this.data.map(row => row.join('\t')).join('\n');
  }
}

