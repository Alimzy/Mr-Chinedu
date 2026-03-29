const {addTwo} = require ("./function")


test("add two numbers to each element", ()=>{
    let numbers = [9,4,6,3,7,7];
    let result = addTwo(numbers)
    expect(result).toEqual([11,6,8,5,9,9])
})