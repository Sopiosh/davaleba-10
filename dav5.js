function multiplyNumbers(n){
    let res=1;
    for (let m=1; m<=n; m++){
        res *=m;
    }
    return res;
}
console.log(multiplyNumbers(6));
