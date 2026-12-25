class Predator {
    static value = 3
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.energy = 26;

        this.directions = [];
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

            matrix[y][x] = Predator.value;

            let predator = new Predator(x, y);
            predatorArr.push(predator);
        }
    }

    chooseCell(char) {
        this.getNewCoordinates()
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
        let emptyCells = this.chooseCell(0)
        let newCell = random(emptyCells)
        if (newCell) {
            let newX = newCell[0];
            let newY = newCell[1];

            matrix[newY][newX] = Predator.value;
            let predator = new Predator(newX, newY);
            predatorArr.push(predator);
        }
    }

    eat() {
        let food = this.chooseCell(2)
        let newFood = random(food)
        if (newFood) {
            this.energy += 5
            let newX = newFood[0]
            let newY = newFood[1]

            for (let i in grassEaterArr) {
                if (grassEaterArr[i].x == newX && grassEaterArr[i].y == newY) {
                    grassEaterArr.splice(i, 1)
                    break
                }
            }

            matrix[newY][newX] = Predator.value;
            matrix[this.y][this.x] = 0;

            this.y = newY;
            this.x = newX;

            if (this.energy % 2 == 1) {
                this.mul()
            }
        } else {
            this.move()
        }
    }

    move() {
        let emptyCells = this.chooseCell(0)
        // variation with moving on the grass
        // let grassCells = this.chooseCell(1)
        // let cellToMove = emptyCells.concat(grassCells)
        // let newCell = random(cellToMove)

        let newCell = random(emptyCells)
        if (newCell) {
            this.energy--

            let newX = newCell[0]
            let newY = newCell[1]

            matrix[newY][newX] = Predator.value
            matrix[this.y][this.x] = 0

            this.x = newX;
            this.y = newY;
        }

        if (this.energy <= 0) {
            this.die()
        }
    }

    die() {

        matrix[this.y][this.x] = 0

        for (let i in predatorArr) {
            if (predatorArr[i].x == this.x && predatorArr[i].y == this.y) {
                predatorArr.splice(i, 1)
                break
            }
        }
    }
}