const input = require("prompt-sync")();

items =[]


function addItems(itemName,price,quantity){
    items.push({itemName,price,quantity})
    return items
}

function calculateTotalOfItem(price, quantity){
    let amount = price * quantity
    return amount
}

function calculateSubTotalOfAllItems(){

    let new_amount = 0;
    for(let count = 0; count < items.length;count++){
        new_amount += calculateTotalOfItem(items[count].price , items[count].quantity)      
    }
    return new_amount

}


function calculateVat(subtotal){
    let vat = (17.50 / 100) * subtotal
    return vat
}

function calculateDiscount(percentage,subtotal){
    let discout =(percentage / 100) * subtotal
    return discout
}


function calculateTotalOfAllItems(subtotal, vat,discount){
let total = (subtotal - discount) + vat        
    return total
}



    console.log(">>>>> Welcome to Alimzy Store <<<<<<<")

    let cashierName = input("HI! who is the cashier for this invoice? ")

    let customerName = input("HI! who is the customer for this invoice? ")


    let itemName = input("what did the user buy? ")
    let price = input("How much per unit? ")
    let quantity = input("How many pieces? ")

    addItems(itemName,price,quantity)


while(true){

    let addMore = input("Do you want to add more items?(yes/no) ").toLowerCase().trim()

    if( addMore == "yes"){
        let itemName = input("what did the user buy? ")
        let price = input("How much per unit? ")
        let quantity = input("How many pieces? ")

        addItems(itemName,price,quantity)
    }else if(addMore == "no"){
        console.log("loading subTotal.......")
        break;
    }else{
        console.log("Enter yes or no")
    }
}

let subTotal = calculateSubTotalOfAllItems(items)

let discount = input("How much discount is the customer getting? ")
discount = calculateDiscount(discount,subTotal)

let vat = calculateVat(subTotal)

let totalBill = calculateTotalOfAllItems(subTotal,vat,discount)

console.log("SEMICOLON STORES")
console.log("MAIN BRANCH")
console.log("LOCATION: 312, HERBERT MACAULAY WAY, SABO YABA, LAGOS")
console.log("TEL : 08056906817")
console.log("Date : ", new Date())
console.log("Cashier : ", cashierName)
console.log("Customar Name : ", customerName)

console.log("=".repeat(70))

process.stdout.write("ITEM".padStart(30))
process.stdout.write("QTY".padStart(20))
process.stdout.write("PRICE".padStart(15))
process.stdout.write("TOTAL(NGN)".padStart(15))
console.log("")

for(count = 0; count < items.length;count++){
    process.stdout.write(`${items[count].itemName.padStart(30)}`)
    process.stdout.write(`${items[count].quantity.padStart(20)}`)
    process.stdout.write(`${items[count].price.padStart(15)}`)
    process.stdout.write(`${calculateTotalOfItem(items[count].price,items[count].quantity).toString().padStart(15)}`)
    console.log("")
    
    
}
    console.log("")
    console.log("=".repeat(70))
    console.log("")
    
    console.log(`Sub Total:     ${subTotal}`.padStart(40))
    console.log(`Discount:     ${discount}`.padStart(40))
    console.log(`VAT @ 17.50%:   ${vat}`.padStart(40))


     console.log("")
    console.log("=".repeat(70))
    console.log("")

    console.log(`Bill Total:    ${totalBill}`.padStart(40))

    console.log("")
    console.log("THIS IS NOT A RECEIPT KINDLY PAY ", totalBill )
    console.log("")


    let amountPaid = input("How much did the customer give to you? ")


    balance = amountPaid - totalBill


    console.log("SEMICOLON STORES")
console.log("MAIN BRANCH")
console.log("LOCATION: 312, HERBERT MACAULAY WAY, SABO YABA, LAGOS")
console.log("TEL : 08056906817")
console.log("Date : ", new Date())
console.log("Cashier : ", cashierName)
console.log("Customar Name : ", customerName)

console.log("=".repeat(70))

process.stdout.write("ITEM".padStart(30))
process.stdout.write("QTY".padStart(20))
process.stdout.write("PRICE".padStart(15))
process.stdout.write("TOTAL(NGN)".padStart(15))
console.log("")

for(count = 0; count < items.length;count++){
    process.stdout.write(`${items[count].itemName.padStart(30)}`)
    process.stdout.write(`${items[count].quantity.padStart(20)}`)
    process.stdout.write(`${items[count].price.padStart(15)}`)
    process.stdout.write(`${calculateTotalOfItem(items[count].price,items[count].quantity).toString().padStart(15)}`)
    console.log("")
    
    
}
    console.log("")
    console.log("=".repeat(70))
    console.log("")
    
    console.log(`Sub Total:     ${subTotal}`.padStart(40))
    console.log(`Discount:     ${discount}`.padStart(40))
    console.log(`VAT @ 17.50%:   ${vat}`.padStart(40))


     console.log("")
    console.log("=".repeat(70))
    console.log("")

    console.log(`Bill Total:    ${totalBill}`.padStart(40))
    console.log(`Amount Paid:    ${amountPaid}`.padStart(40))
     console.log(`Balance:    ${balance}`.padStart(40))

    console.log("")
    
    console.log("=".repeat(70))
    console.log("THANK YOU FOR YOUR PARTRONAGE" )
    console.log("=".repeat(70))
    console.log("")














module.exports = {calculateTotalOfItem,calculateTotalOfAllItems: calculateSubTotalOfAllItems,addItems}