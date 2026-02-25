export function mergeSort(unsortedArray) {
    if(unsortedArray.length <= 1) {
        return unsortedArray
    }
    const midIndex = Math.ceil(unsortedArray.length / 2);
    const leftArray = mergeSort(unsortedArray.slice(0, midIndex));
    const rightArray = mergeSort(unsortedArray.slice(midIndex));

    return merge(leftArray, rightArray)
}
function merge(leftArray,rightArray) {
    let sorted = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while(leftIndex < leftArray.length && rightIndex < rightArray.length) {
        if(leftArray[leftIndex] <= rightArray[rightIndex]) {
            sorted.push(leftArray[leftIndex]);
            leftIndex++;
        } else {
            sorted.push(rightArray[rightIndex]);
            rightIndex++;
        }
    }
    while(leftIndex < leftArray.length) {
        sorted.push(leftArray[leftIndex++]);
    }
    while(rightIndex < rightArray.length) {
        sorted.push(rightArray[rightIndex++]);
    }

    return sorted;
}