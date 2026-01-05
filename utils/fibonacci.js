export function iterativeFib(n) {
    let fibArray = [0, 1];
    let previous = 0;
    let current = 1;
    
    if(n === 1) {
        return [0];
    } else if(n < 2) {
        return fibArray;
    }

    for(let i = fibArray.length; i < n; i++) {
        let sum = previous + current
        fibArray.push(sum)
        previous = current;
        current = sum;
    }
    return fibArray;
}