class Virus {
    static value = 7;

    constructor(x, y) {
        this.x = x;
        this.y = y;

        this.energy = 5;
    }
    getNearbyCells() {
        let nearbyCells = [];

        for (let y = mainY - range; y <= mainY + range; y++) {
            for (let x = mainX - range; x <= mainX + range; x++) {
                if (x >= 0 && x < matrixSize && y >= 0 && y < matrixSize) {
                    if (x == mainX && y == mainY) {
                        continue;
                    }

                    nearbyCells.push([x, y]);
                }
            }
        }
    }
    
    static create() {
        let range = 1;
        let lightningCells = [];

        let mainX = floor(random(matrixSize));
        let mainY = floor(random(matrixSize));

        lightningCells.push([mainX, mainY]);


        for (let i = 0; i < 4; i++) {
            if (nearbyCells.length > 0) {
                let randomIndex = floor(random(nearbyCells.length));
                let cell = nearbyCells[randomIndex];

                lightningCells.push(cell);
                nearbyCells.splice(randomIndex, 1);
            }
        }

        for (let cell of lightningCells) {
            let x = cell[0];
            let y = cell[1];

            let lightning = new Lightning(x, y);

            lightning.destroy();
            matrix[y][x] = Lightning.value;
            lightningArr.push(lightning);
        }
    }

    mul() {
        this.energy--;

        if (this.energy <= 0) {
            this.fade();
        }
    }

    destroy() {
        destroyEntity(this.x, this.y);
    }

    fade() {
        if (matrix[this.y][this.x] == virusArr.value) {
            matrix[this.y][this.x] = 0;
        }

        for (let i = virusArr.length - 1; i >= 0; i--) {
            if (virusArr[i] === this) {
                virusArr.splice(i, 1);
                break;
            }
        }
    }
}