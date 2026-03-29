function slidingArray(array){
    let highestSum = 0
    let highestSumArray = []
    let sum = 0;
    let sumArray = []



    for(let count = 0;count < array.length -2;count++){
        
        for(let counter = count ;counter < count +3  ;counter++ ){
            console.log("counter", myArray[counter])
             sumArray.push(array[counter])
            sum += array[counter]
                              
        }
         if(sum > highestSum){
            highestSum = sum
            highestSumArray = sumArray
        }
       
        sum = 0
        sumArray = []
        console.log("highest sum " + highestSum)
    }
    return highestSumArray
    
}

let myArray = [2,1,5,6,2,1]
console.log(slidingArray(myArray))
