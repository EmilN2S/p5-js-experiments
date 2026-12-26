function matrixGenerator(matrixSize, grassCount, grassEaterCount, predatorCount, predatorHunterCount) {
    let matrix = [];
    for (let y = 0; y < matrixSize; y++) {
        matrix.push([]);
        for (let x = 0; x < matrixSize; x++) {
            matrix[y].push(0);
        }
    }

    for (let i = 0; i < grassCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = Grass.value
        }
    }

    for (let i = 0; i < grassEaterCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = GrassEater.value
        }
    }

    for (let i = 0; i < predatorCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = Predator.value
        }
    }

    for (let i = 0; i < predatorHunterCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = PredatorHunter.value
        }
    }

    return matrix
}

const side = 15
const matrixSize = 40
let matrix = matrixGenerator(matrixSize, 100, 25, 14, 8)

let grassArr = []
let grassEaterArr = []
let predatorArr = []
let predatorHunterArr = []
let bombArr = []
let lightningArr = []
let virusArr = []

function sendBomb() {
    Bomb.create();
}

function callLightning() {
    Lightning.create()
}

function spawnGrass() {
    Grass.create()
}

function spawnGrassEater() {
    GrassEater.create()
}

function spawnPredator() {
    Predator.create()
}

function spawnPredatorHunter() {
    PredatorHunter.create()
}

function spawnVirus() {
    Virus.create()
}

function destroyEntity(x, y) {
    let allArrays = [
        grassArr,
        grassEaterArr,
        predatorArr,
        predatorHunterArr,
        bombArr,
        lightningArr
    ];

    for (let arr of allArrays) {
        for (let i = arr.length - 1; i >= 0; i--) {
            if (arr[i].x == x && arr[i].y == y) {
                arr.splice(i, 1);
                break;
            }
        }
    }
}

function setup() {
    frameRate(10)
    let canvas = createCanvas(matrixSize * side, matrixSize * side);
    canvas.parent("game");

    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] == Grass.value) {
                let grass = new Grass(x, y);
                grassArr.push(grass)

            } else if (matrix[y][x] == GrassEater.value) {
                let grEat = new GrassEater(x, y);
                grassEaterArr.push(grEat)

            } else if (matrix[y][x] == Predator.value) {
                let predator = new Predator(x, y);
                predatorArr.push(predator)

            } else if (matrix[y][x] == PredatorHunter.value) {
                let predatorHunter = new PredatorHunter(x, y);
                predatorHunterArr.push(predatorHunter)
            }
        }
    }
}

function draw() {
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] == Grass.value) {
                fill("green")
            } else if (matrix[y][x] == GrassEater.value) {
                fill("yellow")
            } else if (matrix[y][x] == Predator.value) {
                fill("red")
            } else if (matrix[y][x] == PredatorHunter.value) {
                fill("blue")
            } else if (matrix[y][x] == Bomb.value) {
                fill("black")
            } else if (matrix[y][x] == Lightning.value) {
                fill("cyan");
            } else if (matrix[y][x] == Virus.value) {
                fill("#2c0909");
            } else {
                fill("#828181");
            }

            rect(x * side, y * side, side, side);
        }
    }

    for (let i = grassEaterArr.length - 1; i >= 0; i--) {
        grassEaterArr[i].eat()
    }

    for (let i = predatorArr.length - 1; i >= 0; i--) {
        predatorArr[i].eat()
    }

    for (let i = predatorHunterArr.length - 1; i >= 0; i--) {
        predatorHunterArr[i].eat()
    }

    for (let i = bombArr.length - 1; i >= 0; i--) {
        bombArr[i].boom();
    }

    for (let i = lightningArr.length - 1; i >= 0; i--) {
        lightningArr[i].boom();
    }

    for (let i = virusArr.length - 1; i >= 0; i--) {
        virusArr[i].boom();
    }

    for (let i = grassArr.length - 1; i >= 0; i--) {
        grassArr[i].mul()
    }
}