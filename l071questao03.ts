let lis: number[] = [1, 2, 3, 4, 5, 6]
let num = 0;

for (let i: number = 0; i < lis.length; i++){
    if (lis[i] % 2 == 1) {
        num += lis[i]
    }
} 
console.log(num)