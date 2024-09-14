# Sorting Algorithms

With sorting algorithms we typically sort by newest item first or items with the most upvotes.

We will look at 4 different algorithms

- Bubble sort
- Insertion sort
- Quick sort
- Merge sort

## Bubble Sort

In the real world bubble sort is a poor sorting algorithm. But it is used as a stepping stone to learn other sorting algorithms.
Compare adjacent elements in the array and swap the positions if they are not in the intended order

Problem: Given a array of integers, sort the array. Sorting can be ascending or descending.

```js
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      const index = arr[i];
      const temp = arr[j];
      if (index < temp) {
        arr[i] = temp;
        arr[j] = index;
      }
    }
  }

  return arr;
}

function recursiveBubbleSort(arr) {
  let swapped = false;
  for (let i = 0; i < arr.length; i++) {
    const index = arr[i];
    const temp = arr[i + 1];
    if (index > temp) {
      arr[i] = temp;
      arr[i + 1] = index;
      swapped = true;
    }
  }
  if (swapped) {
    return bubbleSort(arr);
  } else {
    return arr;
  }
}
function doWhileBubbleSort(arr) {
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < arr.length; i++) {
      const index = arr[i];
      const temp = arr[i + 1];
      if (index > temp) {
        arr[i] = temp;
        arr[i + 1] = index;
        swapped = true;
      }
    }
  } while (swapped);

  return arr;
}
console.log(bubbleSort([-6, 20, 8, -2, 4]));
console.log(recursiveBubbleSort([-6, 20, 8, -2, 4]));
console.log(doWhileBubbleSort([-6, 20, 8, -2, 4]));
```

The BigO = O(n^2). As input increases, the comparison increases by input size raised to the power of 2.

## Insertion Sort



```js
function insertionSort(arr) {

  for (let i = 0; i < arr.length; i++) {

    for (let j = 0; j < i; j++) {
      const NTI = arr[i];
      const sortedIndex = arr[j];
      if (NTI < sortedIndex) {

        arr[j] = NTI;
        arr[i] = sortedIndex;
      }
    }
  }

  return arr;
}

const array = [-6, 20, 8, -2, 4];
console.log(insertionSort(array));

function insertionSortWhileLoop(arr) {
  for (let i = 1; i < arr.length; i++) {
    const NTI = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > NTI) {
      arr[j + 1] = arr[j];
      arr[j] = NTI
      j = j - 1;

    }
  }

  return arr;
}

console.log(insertionSortWhileLoop(array));
```

The Big-0 of the insertion sort algorithm is O(n^2) which is a quuadratic time complexity


## Quick Sort

```js
function quickSort(arr){
  const pivot = arr[arr.length - 1]
  console.log(pivot)
  return arr
}

const arr = [-6, 20, 8, -2, 4]

console.log(quickSort(arr));

```