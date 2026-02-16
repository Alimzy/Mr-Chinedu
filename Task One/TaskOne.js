let myArray = [3,4,5,6,7]

console.log(addAndSubstractArray(myArray));


function addAndSubstractArray( myArray){

for(let count = 0; count < myArray.length; count++){
if(count % 2 == 0){

myArray[count]  -= 2;

}else{

myArray[count] +=  1;

}

}
return myArray;
}
