class Bomb {
    static value = 5;

    constructor(x, y) {
        this.x = x;
        this.y = y;

        this.energy = 20;
    }

    static create() {
        let cells = [];

        for (let y = 0; y < matrix.length; y++) {
            for (let x = 0; x < matrix[y].length; x++) {
                cells.push([x, y]);
            }
        }

        if (cells.length > 0) {
            let cell = random(cells);
            let bomb = new Bomb(cell[0], cell[1]);

            bomb.destroy();

            matrix[bomb.y][bomb.x] = Bomb.value;
            bombArr.push(bomb);
        }
    }

    destroy() {
        destroyEntity(this.x, this.y);
    }

    boom() {
        this.energy--;

        if (this.energy <= 0) {
            this.fade();
        }
    }

    fade() {
        if (matrix[this.y][this.x] == Bomb.value) {
            matrix[this.y][this.x] = 0;
        }

        for (let i = bombArr.length - 1; i >= 0; i--) {
            if (bombArr[i] === this) {
                bombArr.splice(i, 1);
                break;
            }
        }
    }
}