function matrix_generator(y_length, x_length){
    let matrix = [];
    for(let y = 0; y < y_length; y++){
        matrix.push([]);
        for(let x = 0; x < x_length; x++){
            matrix[y].push(0);
        }
    }
    return matrix
}

matrix = matrix_generator(8, 8)

side = 100

function setup(){
    createCanvas(matrix[0].length * side, matrix.length * side)
    background("#32394a")
}

let counter = 0

function draw(){
    for(let y = 0; y < matrix.length; y++){
        counter++
        for(let x = 0; x < matrix[y].length; x++){
            counter++
            if (counter % 2 == 0){
                fill("#f0f2ec");
            }else if(counter % 2 != 0){
                fill("#297b25");
            }

            rect(x * side, y * side, side, side);
        }
    }
}
