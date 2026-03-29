function getEvenNumbers(numbers){
    let newAray =[]
    for(const number of numbers){
        if(number % 2 === 0){
            newAray.push(number)
        }
    
    }
    return newAray
}

function getOddNumbers(numbers){
    let newAray =[]
    for(const number of numbers){
        if(number % 2 !== 0){
            newAray.push(number)
        }
    
    }
    return newAray
}



module.exports = {getEvenNumbers,getOddNumbers}
 