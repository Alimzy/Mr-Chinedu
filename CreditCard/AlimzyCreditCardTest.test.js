    const {checkCardType,getSumOfNumbersInEvenIndex,getSumOfNumbersInOddIndex,checkNumber,sumOfEvenAndOddIndex,checkIfCardIsValid} = require("./AlimzyCreditCard")

    test("test for Visa Card Type",()=>{
    
    let result = checkCardType("4388576018410707")
    expect(result).toEqual("Visa Card")

})

test("test for Master Card Type",()=>{
    
    let result = checkCardType("5388576018410707")
    expect(result).toEqual("Master Card")

})

test("test for Discover Card Type",()=>{
    
    let result = checkCardType("6388576018410707")
    expect(result).toEqual("Discover Card")

})

test("test for American Express Card Type",()=>{
    
    let result = checkCardType("3788576018410707")
    expect(result).toEqual("American Express Card")

})

test("test that i can get sum of even numbers",()=>{
    
    let result = getSumOfNumbersInEvenIndex("4388576018402626")
    expect(result).toEqual(37)

})

test("test that i can add double figure with my check number method",()=>{
    
    let result = checkNumber(56)
    expect(result).toEqual(11)

})

test("test that my check number method returns input if it is not double figure",()=>{
    
    let result = checkNumber(56)
    expect(result).toEqual(11)

})

test("test that i can get sum of  odd numbers",()=>{
    
    let result = getSumOfNumbersInOddIndex("4388576018402626")
    expect(result).toEqual(38)

})


test("test that i can get sum of even and odd numbers",()=>{
    
    let result = sumOfEvenAndOddIndex("4388576018402626")
    expect(result).toEqual(75)

})

test("test validity of my card for invalid",()=>{
    
    let result = checkIfCardIsValid("4388576018402626")
    expect(result).toEqual("Invalid")

})

test("test validity of my card for valid card",()=>{
    
    let result = checkIfCardIsValid("5399831619690403")
    expect(result).toEqual("Valid")

})

