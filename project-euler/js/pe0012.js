const requiredDivisors = 500
let triangular = 1
let divisors = 1

for (let i = 2; divisors < requiredDivisors; i++) {
    divisors = numDivisors(triangular)
    triangular+=i
}
console.log(triangular, divisors)

function numDivisors(n) {
    if(n===1) return 1
    let sum = 0
    let nSqrt = Math.floor(Math.sqrt(n)) + 1
    for (let i = 1; i < nSqrt; i++) {
        if(n%i===0) {
            sum+=2
        }
    }
    return sum
}
