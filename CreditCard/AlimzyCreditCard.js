
     

     function checkCardType (number){
     let card =" ";    

        if (number[0]== '4'){
          card = "Visa Card";          
}
       else if (number[0]=='5'){
          card= "Master Card";
}
       else if (number[0]=='6'){
          card = "Discover Card";
}
        else if(number[0]=='3' && number[1]=='7'){

          card ="American Express Card";
}
          else {
          
              card = "Invalid Card";
     }

          return card;
}

     



     function getSumOfNumbersInEvenIndex (number){
     let sum=0;
     for(let count = number.length - 1; count >= 0;count--){
     if (count % 2 == 0){
          let convert = parseInt(number[count])
          let multiplication = convert * 2
          sum += checkNumber(multiplication)         
}
}
    return sum;
      
}




function checkNumber(number){
    
     myCheck = 0
     if(number < 10){
          myCheck = number
     }
     else{
          myCheck = Math.floor(number / 10) + (number % 10)
     }
    

return myCheck
}


function getSumOfNumbersInOddIndex (numbers){
     let sum=0;
     for(let count = numbers.length -1; count >= 0;count--){
     if (count % 2 != 0){
          let convert = parseInt(numbers[count])
          
          sum += checkNumber(convert)         
}
}
    return sum;

}




     function sumOfEvenAndOddIndex(numbers){

     let sum = getSumOfNumbersInOddIndex(numbers) + getSumOfNumbersInEvenIndex(numbers);

               return sum;
}
     
     function checkIfCardIsValid(number){

     let card = sumOfEvenAndOddIndex(number)%10;
     
     if (card == 0){
    
          return "Valid"}

     else{
     return     "Invalid"}
}


module.exports = {checkCardType,getSumOfNumbersInEvenIndex,getSumOfNumbersInOddIndex,checkNumber,sumOfEvenAndOddIndex,checkIfCardIsValid}