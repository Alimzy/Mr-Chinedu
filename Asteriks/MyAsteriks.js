
function getAsteriks(number){
    for(let count = 1;count <= number;count++){
        let space = " ".repeat(number-1)
        let star ="* ".repeat(count )
        console.log(space + star + space )
        }

    for(let counter=number-1;counter < number;counter--){
        let space = " ".repeat(number-1)
        let star ="* ".repeat(counter )
        console.log(space + star + space )
    }
}

getAsteriks(3)