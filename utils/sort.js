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