    const {getStudentName,getStudentAge,updateStudentAge,getStudentCourse,getCompanyName,addGPA,findExpensiveProducts,getAddressZip,getCompanyLocation,printSecondEmployeeName,getAccountName,printEachEmployeeNameAndDepartment,getAccountBalance,deposit,withdraw,getAdditionOfAllFruitsQuantity,getQuantityOfApple,getQuantityOfBanana,getQuantityOfOrange,getQuantityOfMango} = require("./TaskOne")


    test("get my student name",()=>{
    
    let result = getStudentName();
    expect(result).toEqual("john Doe")

})


    test("get my student age",()=>{
    
    let result = getStudentAge();
    expect(result).toEqual(22)

})


test("I can update my student age",()=>{
    
    let result = updateStudentAge(72);
    expect(result).toEqual(72)

})

test("get my student courses",()=>{
    
    let result = getStudentCourse(1);
    expect(result).toEqual("Physics")

})


   


    test("get my address zip",()=>{
    
    let result = getAddressZip();
    expect(result).toEqual(10001)

})


 test("GPA is updated successfully",()=>{
    
    let result = addGPA();
    expect(result).toEqual(3.8)

})



test("get my account name",()=>{
    let result = getAccountName();
    expect(result).toEqual("Alice")

})

test("get my account balance",()=>{
    let result = getAccountBalance();
    expect(result).toEqual(700)

})

test("test that I can deposit",()=>{
    let result = deposit(600);
    expect(result).toEqual(1300)
})

test("test that I can withdraw",()=>{
    let result = withdraw(300);
    expect(result).toEqual(1000)
})

test("test that I can withdraw",()=>{
    let result = withdraw(2000);
    expect(result).toEqual("invalid amount")
})


test("test that I can check quantity of apple",()=>{
    let result = getQuantityOfApple();
    expect(result).toEqual(10)
})

test("test that I can check quantity of banana",()=>{
    let result = getQuantityOfBanana();
    expect(result).toEqual(5)
})


test("test that I can check quantity of orange",()=>{
    let result = getQuantityOfOrange();
    expect(result).toEqual(8)
})


test("test that I can check quantity of mango",()=>{
    let result = getQuantityOfMango();
    expect(result).toEqual(12)
})


// test("test that i can get all fruits and their quantity",()=>{
//     let result = printAllFruitsAndQuantity();
//     expect(result).toEqual({apple: 10},
//         {banana: 5},
//         { orange: 8},
//         {mango: 12}
//     )
// })


test("test the addition of all fruits quantity",()=>{
    let result = getAdditionOfAllFruitsQuantity();
    expect(result).toEqual(35)
})

test("test that i can get second employer name",()=>{
    let result = printSecondEmployeeName();
    expect(result).toEqual("David")
    
})


test("test that i can get company name",()=>{
    let result = getCompanyName();
    expect(result).toEqual("TechCorp")
    
})

test("test that i can get company location",()=>{
    let result = getCompanyLocation();
    expect(result).toEqual("San Francisco")
    
})


test("test that i can get each employee's name and department",()=>{
    let result = printEachEmployeeNameAndDepartment();
    expect(result).toEqual([["Alimzy", "Engineering"],
        ["David", "HR"],
        ["Tobi", "Marketing"],
        ["Dayo", "Marketing"]])
    
    })


    test("test that i can get prices avove threshold",()=>{

let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 500 },
  { id: 4, name: "Desktop", price: 700 }
]
    let result =findExpensiveProducts(products,700);
    expect(result).toEqual([{ id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Phone", price: 800 }])
    
    })
    


