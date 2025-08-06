const result = ()=>{
    let i =0
    do {
        i *=i;
        i++;
    } while(i<=20)

    return i
}

quotient = result()

console.log(quotient)