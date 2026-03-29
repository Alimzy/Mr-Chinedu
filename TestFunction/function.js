function addTwo(array){
    let newArray = []
    array.forEach((element) => {
        let answer = element + 2;
        newArray.push(answer)

    });
    return newArray
}

const multiplyByTwo = (numbers) => {
    let arr = []
    let result = numbers.map((number)=>(number`` *2))
    return result
}


module.exports = {addTwo}