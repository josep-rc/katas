const limit = 1_000_000
let maxSeqLength = 0
let maxSeqStart = 0

for(let i=1; i<limit;i++){
    const m = countSeq(i)
    if(m>maxSeqLength){
        maxSeqLength = m
        maxSeqStart = i
        //console.log(i, m)
    }
}

function countSeq(start){
    let count = 0
    let i = start
    while(i>1){
        if(i%2===0){
            i/=2
        }else{
            i = 3*i + 1
        }
        count++
    }
    return count+1
}

console.log(maxSeqLength)
console.log("Response: " + maxSeqStart)
