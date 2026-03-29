let students = {
    name:"john Doe",
    age: 22,
    courses: [ "Math", "Physics", "Computer Science"],
    address: {
    city: "New York",
    zip: 10001
}
}

function getStudentName(){
    return students.name
}

function getStudentAge(){
    return students.age
}

function getStudentCourse(index){
    return students.courses[index]
}

function getAddressCity(){
    return students.address.city
}

function getAddressZip(){
    return students.address.zip
}

function updateStudentAge(newAge){
    students.age = newAge
    return students.age
}



function addGPA(){
students.GPA = 3.8
return students.GPA

}



function getDetails(){
    return students.name + " is " + students.age + " years old and has a GPA of " + students.GPA 
}

console.log(getDetails())


let bankAccount = {
    owner: "Alice",
    balance : 500,

     "deposit":deposit,

     
    "withdraw": withdraw
}

function deposit(amount){
    bankAccount.balance += amount
    return bankAccount.balance
}

function withdraw(amount){
        if(amount > bankAccount.balance){
            return "invalid amount"
        }
        bankAccount.balance -= amount
        return bankAccount.balance
    }
    

function getAccountName (){
    return bankAccount.owner
}

function getAccountBalance(){
    return bankAccount.balance
}

bankAccount.deposit(200)
bankAccount.withdraw(1000)

console.log(bankAccount.balance)


const inventory = {
   apple: 10,
   banana: 5,
   orange: 8,
   mango: 12
 };

 function getQuantityOfApple(){
    return inventory.apple
 }

 function getQuantityOfBanana(){
    return inventory.banana
 }

 function getQuantityOfOrange(){
    return inventory.orange
 }
function getQuantityOfMango(){
    return inventory.mango
 }





// function printAllFruitsAndQuantity(){
//     fruits = []
//     for(let fruit in inventory){
//     fruits.push({`${fruit} : ${inventory[fruit]}`})
    
//  }
// }

function getAdditionOfAllFruitsQuantity(){
 addition = 0
 for(let fruit in inventory){

    addition += inventory[fruit]
   
 }
 return addition
}
 



 const company = {
    name :"TechCorp",
    location: "San Francisco",
    employees :[
        {id:23,name:"Alimzy",department: "Engineering"},
        {id:12,name:"David",department: "HR"},
        {id:45,name:"Tobi",department: "Marketing"},
        {id:14,name:"Dayo",department: "Marketing"}
]}


function printSecondEmployeeName(){
    return company.employees[1].name
}


function getCompanyName(){
    const {name, location} = company
    return name
}

function getCompanyLocation(){
    const {name, location} = company
    return location
}


function printEachEmployeeNameAndDepartment(){
   const employees = []
    for(employee of company.employees){
    employees.push([employee.name , employee.department])

}

return employees


}

console.log(printEachEmployeeNameAndDepartment())




function  findExpensiveProducts(product, threshold){
    const collection = []
    for(let prod of product){
        if(prod.price > threshold){
            collection.push(prod)
        }
        
    }
    return collection
    
}




module.exports = {getStudentName,getStudentAge,updateStudentAge,getAdditionOfAllFruitsQuantity,findExpensiveProducts,getCompanyName,getCompanyLocation,getStudentCourse,printEachEmployeeNameAndDepartment,getAddressZip,addGPA,getAccountName,printSecondEmployeeName,getAccountBalance,deposit,withdraw,getQuantityOfApple,getQuantityOfBanana,getQuantityOfOrange,getQuantityOfMango}
