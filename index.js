import { iterativeFib } from "./utils/fibonacci.js";
import { recursionFib } from "./utils/fibonacci.js";
import { mergeSort } from "./utils/sort.js";

console.log(iterativeFib(6));
console.log(recursionFib(6));
console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]))
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]))
console.log(mergeSort([105, 79, 100, 110]));