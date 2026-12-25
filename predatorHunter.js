class PredatorHunter {
    static value = 4;

    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.energy = 80;

        this.directions = [];
        this.eatenCount = 0;
    }

    getNewCoordinates() {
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

            matrix[y][x] = PredatorHunter.value;

            let predatorHunter = new PredatorHunter(x, y);
            predatorHunterArr.push(predatorHunter);
        }
    }

    chooseCell(char) {
        this.getNewCoordinates();

        let found = [];

        for (let i in this.directions) {
            let x = this.directions[i][0];
            let y = this.directions[i][1];

            if (x >= 0 && x < matrix[0].length &&
                y >= 0 && y < matrix.length) {

                if (matrix[y][x] == char) {
                    found.push(this.directions[i]);
                }
            }
        }

        return found;
    }

    mul() {
        let emptyCells = this.chooseCell(0);
        let newCell = random(emptyCells);

        if (newCell) {
            let newX = newCell[0];
            let newY = newCell[1];

            matrix[newY][newX] = PredatorHunter.value;

            let predatorHunter = new PredatorHunter(newX, newY);
            predatorHunterArr.push(predatorHunter);
        }
    }

    eat() {
        let food = this.chooseCell(Predator.value);
        let newFood = random(food);

        if (newFood) {
            this.energy += 5;
            this.eatenCount++;

            let newX = newFood[0];
            let newY = newFood[1];

            for (let i in predatorArr) {
                if (predatorArr[i].x == newX &&
                    predatorArr[i].y == newY) {

                    predatorArr.splice(i, 1);
                    break;
                }
            }

            matrix[newY][newX] = PredatorHunter.value;
            matrix[this.y][this.x] = 0;

            this.x = newX;
            this.y = newY;

            if (this.eatenCount >= 7) {
                this.mul();
                this.eatenCount = 0;
            }

        } else {
            this.move();
        }

        if (this.energy <= 0) {
            this.die();
        }
    }

    move() {
        let emptyCells = this.chooseCell(0);
        let grassCells = this.chooseCell(Grass.value);

        let cellToMove = emptyCells.concat(grassCells);
        let newCell = random(cellToMove);

        if (newCell) {
            this.energy--;

            let newX = newCell[0];
            let newY = newCell[1];

            if (matrix[newY][newX] == Grass.value) {
                for (let i in grassArr) {
                    if (grassArr[i].x == newX && grassArr[i].y == newY) {

                        grassArr.splice(i, 1);
                        break;
                    }
                }
            }

            matrix[newY][newX] = PredatorHunter.value;
            matrix[this.y][this.x] = 0;

            this.x = newX;
            this.y = newY;
        }

        if (this.energy <= 0) {
            this.die();
        }
    }

    die() {
        matrix[this.y][this.x] = 0;

        for (let i in predatorHunterArr) {
            if (predatorHunterArr[i].x == this.x &&
                predatorHunterArr[i].y == this.y) {

                predatorHunterArr.splice(i, 1);
                break;
            }
        }
    }
}
