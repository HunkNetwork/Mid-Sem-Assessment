const avg = (arr)=>{
    const len = arr.length
   
    let sum = 0
    for (i of arr){
        sum +=i;
    }
    return sum/len
}
numbers = [1,2,3]
console.log(avg(numbers))