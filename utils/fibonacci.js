export function iterativeFib(n) {
    let fibArray = [0, 1];
    let previous = 0;
    let current = 1;
    
   if(n <= 1) {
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
export function recursionFib(n) {
    if (n === 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const prev = recursionFib(n - 1);
    const nextValue = prev[prev.length - 1] + prev[prev.length - 2];

    return [...prev, nextValue];
}