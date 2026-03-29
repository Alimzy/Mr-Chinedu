const {evenNumbersArray,sortEven} = require ("./getEven")

test("get even number",()=>{
   let first = [2,1,6,7,10]
   let second = [11,4,12,5,8]
    let result = evenNumbersArray(first,second);
    expect(result).toEqual([2,6,10,4,12,8])

})


test("get even number",()=>{
   let first = [2,1,6,7,10]
   let second = [11,4,12,5,8]

   let even = evenNumbersArray(first,second)
   
    let result = sortEven(even);
    expect(result).toEqual([12,10,8,6,4,2])

})