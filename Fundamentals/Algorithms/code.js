 function quickSort(arr) {
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];
 

  if (arr.length <= 1) {
    return arr;
  }

  for (let i = 0; i < arr.length - 1;  i++) {
    if (arr[i] > pivot) {
      right.push(arr[i]);
    } else {
      left.push(arr[i]);
    }
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}

function whileQuickSort(arr) {
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];
  let i = 0;

  if (arr.length <= 1) {
    return arr;
  }

  while (arr.length - 1 > i) {
    if (arr[i] > pivot) {
      right.push(...arr.splice(i, 1));
    } else {
      left.push(...arr.splice(i, 1));
    }
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}

const arr = [-6, 20, 8, -2, 4];

console.log(quickSort(arr));
console.log(whileQuickSort(arr));


