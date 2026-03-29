numbersOne = [2,1,6,7,10]
numbersTwo = [11,4,12,5,8]

function evenNumbersArray(numbersOne,numbersTwo){
    evenNumbers = []
    for (let count = 0; count < numbersOne.length; count++){
        if( numbersOne[count] %2 == 0){
                evenNumbers.push(numbersOne[count])
            }
    }

     for( let counter = 0;counter <numbersTwo.length;counter++){
            if( numbersTwo[counter] %2 == 0){
                evenNumbers.push(numbersTwo[counter])
            }
        }
    return evenNumbers
}



let evenArray = evenNumbersArray(numbersOne,numbersTwo)



function sortEven(evenArray){
    let swap = 0   
    for(let count = 0;count<evenArray.length;count++){
        for(let counter = 0;counter< evenArray.length;counter++){
            if(evenArray[counter] < evenArray[counter +1] ){
                swap = evenArray[counter +1]
                evenArray[counter +1 ] = evenArray[counter]
                evenArray[counter ] = swap
        }

        }
        
    }
    return evenArray

}


console.log(sortEven(evenArray))

module.exports = {evenNumbersArray,sortEven}