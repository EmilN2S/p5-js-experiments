class Grass {
  static value = 1;

  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.multiply = 0

    this.directions = [
      [this.x - 1, this.y - 1],
      [this.x, this.y - 1],
      [this.x + 1, this.y - 1],
      [this.x - 1, this.y],
      [this.x + 1, this.y],
      [this.x - 1, this.y + 1],
      [this.x, this.y + 1],
      [this.x + 1, this.y + 1]
    ];
  }

  static create() {
    let cells = [];

    for (let y = 0; y < matrix.length; y++) {
      for (let x = 0; x < matrix[y].length; x++) {
        if (matrix[y][x] == 0) {
          cells.push([x, y]);
        }
      }
    }

    if (cells.length > 0) {
      let cell = random(cells);
      let x = cell[0];
      let y = cell[1];

      matrix[y][x] = Grass.value;

      let grass = new Grass(x, y);
      grassArr.push(grass);
    }
  }

  chooseCell(char) {
    let found = [];
    for (let i in this.directions) {
      let x = this.directions[i][0]
      let y = this.directions[i][1]
      if (x >= 0 && x < matrix[0].length && y >= 0 && y < matrix.length) {
        if (matrix[y][x] == char) {
          found.push(this.directions[i])
        }
      }
    }
    return found
  }

  mul() {
    this.multiply++
    let emptyCells = this.chooseCell(0)
    let newCell = random(emptyCells)
    if (newCell && this.multiply >= 6) {
      let newX = newCell[0];
      let newY = newCell[1];

      matrix[newY][newX] = Grass.value;
      let grass = new Grass(newX, newY);
      grassArr.push(grass);
      this.multiply = 0;
    }
  }
}