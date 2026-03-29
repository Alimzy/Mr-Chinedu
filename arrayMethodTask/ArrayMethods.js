numbers = [70,56,75,90,43]

const scoreGreaterThanSeventy = (numbers) => {
    let arr = []
    let result = numbers.filter((number)=>(number >= 70))
    return result
}

const increaseScoreByFive = (numbers) => {
    let arr = []
    let result = numbers.map((number)=>(number + 5))
    return result
}

const squareOfNumbers = (numbers) => {
    let arr = []
    let result = numbers.map((number)=>(number * number))
    return result
}


const getAfternoonClass = (schedules) =>{
    let arr = []
    let result = schedules.filter((schedules)=>(schedules.includes("PM")))
    return result
}

const getPriceOverFiftyDollar = (products) =>{
    let result = products.filter((product)=>(product.price > 50))

    return result
}

const addDiscountedPrice = (higherProducts) =>{
    let result = higherProducts.map((products) =>(products.discountedPrice))
}





module.exports = {scoreGreaterThanSeventy,increaseScoreByFive,squareOfNumbers,getAfternoonClass,getPriceOverFiftyDollar}