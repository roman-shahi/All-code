
function addNumbers(m,n){
    let c = m + n
   // console.log(c)
   return c;
   // console.log("dsadasd")
}

// addNumbers();
// addNumbers();
//no parameter function
let result1= addNumbers(100,150);
let result2= addNumbers(103,150);
let result3= addNumbers(2,15);

console.log(result1, result2,result3)

//function call /invoke the function //call the function


//write a function to find square of given number

function squareNum(num) {
    return num * num
}

console.log(squareNum(8))

const squareName = num1 => num1 * num1
console.log(squareName(9))

const addTwoNumbers = (a,b) => a + b

const simpleInterest = (p,t,r) => {
    let rate = p * t * r /100
return rate 
}