const {scoreGreaterThanSeventy,increaseScoreByFive,squareOfNumbers,getAfternoonClass,getPriceOverFiftyDollar} = require ("./ArrayMethods")


test("check for pass score", ()=>{
   let numbers = [70,56,75,90,43]
    let result = scoreGreaterThanSeventy(numbers)
    expect(result).toEqual([70,75,90])
})

test("add five to scores", ()=>{
   let numbers = [70,56,75,90,43]
    let result = increaseScoreByFive(numbers)
    expect(result).toEqual([75,61,80,95,48])
})


test("get squares of each numbers", ()=>{
   let numbers = [2,4,6,8,10]
    let result = squareOfNumbers(numbers)
    expect(result).toEqual([4,16,36,64,100])
})

test("get afternoon class", ()=>{
   let time = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"]
    let result = getAfternoonClass(time)
    expect(result).toEqual(["1:00 PM", "3:00 PM", "5:00 PM"])
})


test("get price over 50 dollar", ()=>{
   const products = [ 
		{ name: "Laptop", price: 1200 }, 
		{ name: "Phone", price: 600 },
	 	{ name: "Mouse", price: 25 }, 
		{ name: "Monitor", price: 200 } 
	      ];
    let result = getPriceOverFiftyDollar(products)
    expect(result).toEqual([ 
		{ name: "Laptop", price: 1200 }, 
		{ name: "Phone", price: 600 },
		{ name: "Monitor", price: 200 } 
	      ])
})
