const MATRIX_SIZE = 40
const CELL_SIZE = 15
let creatures = []

function createMatrix(y_length, x_length){
    let matrix = [];
    for(let y = 0; y < y_length; y++){
        matrix.push([]);
        for(let x = 0; x < x_length; x++){
            matrix[y].push(0);
        }
    }
    return matrix
}

let matrix = createMatrix(MATRIX_SIZE, MATRIX_SIZE)

class Creature {
  constructor(y, x, matrixValue) {
    this.y = y;
    this.x = x;
    this.matrixValue = matrixValue
    this.alive = true
  }
  
  getNearbyCells (matrixValue){
    let foundCells = [];
    for(let y = this.y - 1; y <= this.y + 1; y++){
        for(let x = this.x - 1; x <= this.x + 1; x++){
            if (x >= 0 && y >= 0 && x < MATRIX_SIZE && y < MATRIX_SIZE ){
                if (x == this.x && y == this.y) continue;
                if (matrixValue == matrix[y][x]){
                    foundCells.push([y, x]);
                }
            }
        }
    }
    return foundCells
  }

  die () {
    this.alive = false;
    matrix[this.y][this.x] = 0;
  }
}

class Grass extends Creature {
    constructor(y, x){
        super(y, x, 1)
    }

    grow (){
        let places = this.getNearbyCells(0)
        if (places.length >= 1){
            let index = floor(random(0, places.length))
            spawn(1, places[index][0], places[index][1])
        }
    }

    act (){
        if (frameCount % 5 == 0){
            this.grow()
        }
    }
}

class GrassEater extends Creature {
    constructor(y, x){
        super(y, x, 2)
        this.energy = 5
    }

    move (){
    let grassPlaces = [];

    for (let r = 1; r <= 4; r++){
        grassPlaces = this.getNearbyCells(1, r);

        if (grassPlaces.length > 0) break;
    }

    if (grassPlaces.length > 0){
        let index = floor(random(grassPlaces.length));
        let newY = grassPlaces[index][0];
        let newX = grassPlaces[index][1];

        this.eatGrassAt(newY, newX);
    }else{
        let places = this.getNearbyCells(0);
        if (places.length >= 1){
            let index = floor(random(0, places.length));
            let newY = places[index][0]
            let newX = places[index][1]
            
            matrix[this.y][this.x] = 0;
            matrix[newY][newX] = this.matrixValue
            
            this.y = newY
            this.x = newX
            }
        }
    }

    eatGrass (){
        let grass_places = this.getNearbyCells(1);
        if (grass_places.length >= 1){
            let index = floor(random(0, grass_places.length));
            let newY = grass_places[index][0]
            let newX = grass_places[index][1]
            
            let cell = findCreature(newY, newX)
            if (cell != -1){
                creatures[cell].die()
            }

            matrix[this.y][this.x] = 0;
            matrix[newY][newX] = this.matrixValue

            this.y = newY
            this.x = newX
        }
    }

    multiply (){
        let places = this.getNearbyCells(0);

        if (places.length >= 1){
            let chance = Math.random()

            if (chance < 0.2){
                let index = floor(random(0, places.length));
                let y = places[index][0]
                let x = places[index][1]

                spawn(2, y, x)
                this.energy -= 3
            }
        }
    }

    act (){
        if (this.energy <= 0){
            this.die()
        }else {
            let grass_places = this.getNearbyCells(1);

            if (grass_places.length >= 1){
                this.eatGrass()
                this.energy++
            }else{
                this.move()
                this.energy--
            }

            if (this.energy >= 10){
                this.multiply()
            }
        }
    }
    
}

function spawn(matrixValue, y, x){  
    if (matrixValue == 1){
        matrix[y][x] = matrixValue;
        creatures.push(new Grass(y, x))
    }else if (matrixValue == 2){
        matrix[y][x] = matrixValue;
        creatures.push(new GrassEater(y, x))
    }
}

function findCreature (y, x){
    for (let i = 0; i < creatures.length; i++){
        if (creatures[i].y == y && creatures[i].x == x && creatures[i].alive == true){
            return i
        }
    }
    return -1
}

function populateWorld(matrixValue, count){
    let placed = 0;
    while (placed < count){
        let y = floor(random(MATRIX_SIZE));
        let x = floor(random(MATRIX_SIZE));
        if (matrix[y][x] == 0) {
            spawn(matrixValue, y, x);
            placed++
        }
    }
}

function step(){
    let current_length = creatures.length
    for (let i = 0; i < current_length; i++){
        if (creatures[i].alive == true){
            creatures[i].act()
        }
    }
    for (let i = creatures.length - 1; i >= 0; i--){
        if (creatures[i].alive == false){
            creatures.splice(i, 1)
        }
    }
}

function setup(){
    createCanvas(matrix[0].length * CELL_SIZE, matrix.length * CELL_SIZE)
    background("#32394a")
    frameRate(5)
    
    populateWorld(1, 300); // grass
    populateWorld(2, 5); // grass eater
}

function draw(){
    for(let y = 0; y < matrix.length; y++){
        for(let x = 0; x < matrix[y].length; x++){
            if (matrix[y][x] == 1){
                fill("green")
            }else if (matrix[y][x] == 2) {
                fill("yellow")
            }else {
                fill("#dddddd");
            }
            rect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
    } 
    step()

    let count = 0
    for (let i = 0; i < creatures.length; i++){
        if (creatures[i].matrixValue == 1 && creatures[i].alive){
            count++
        }
    }

    if (count <= 30){
        populateWorld(1, 5)
    }
}
