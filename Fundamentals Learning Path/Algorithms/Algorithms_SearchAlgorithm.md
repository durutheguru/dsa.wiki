##Search Algorithms

- Linear Search
- Binary Search
- Recursive Binary Search

###Linear Search

Given an array of 'n' elements and a target element 't', find the index of 't' in the array. Return -1 if the target element is not found.

```js
function linearSearch(array, target) {
  let result = -1;

  array.forEach((item, index) => {
    if (item === target) {
      result = index;
    }
  });
  return result;
}

or;

function linearSearch(array, target) {
  const result = array.indexOf(target);
  return result;
}

console.log(linearSearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 8)); //7
console.log(linearSearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 18)); //-1
```

The Big-O of the linear search is O(n) which is a liear complexity because the worst case scenario is that you have to go through the length of the entire array to find the target. So time complexity increases with the length of the array.

###Binary Search

Given a sorted array of 'n' elements and a target elemet 't', find the index of 't' in the array. Retuur -1 if the target element is not found.

```js
function binarySearch(array, target) {
  let leftIndex = 0;
  let rightIndex = array.length - 1;

  while (leftIndex <= rightIndex) {
    let middleIndex = Math.floor((leftIndex + rightIndex) / 2);
    if (target === array[middleIndex]) {
      return middleIndex;
    }
    if (target < array[middleIndex]) {
      rightIndex = middleIndex - 1;
    } else {
      leftIndex = middleIndex + 1;
    }
  }

  return -1;
}
console.log(binarySearch([-5, 2, 4, 6, 10], 10)); //6
```

Big -O = O(logn) because the number of times that program runs increases as the array length increases but not at the same rate

###Recursive Binary Search

Given a sorted array of 'n' elements and a target elemet 't', find the index of 't' in the array. Retuur -1 if the target element is not found.

```js
function binarySearch(array, target, leftIndex, rightIndex) {
  if (leftIndex > rightIndex) {
    return -1;
  }

  let middleIndex = Math.floor((leftIndex + rightIndex) / 2);

  if (target === array[middleIndex]) {
    return middleIndex;
  }

  if (target < array[middleIndex]) {
    return binarySearch(array, target, leftIndex, middleIndex - 1);
  } else {
    return binarySearch(array, target, middleIndex + 1, rightIndex);
  }
}

const recursiveBinarySearch = (array, target) => {
  return binarySearch(array, target, 0, array.length - 1);
};

console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 10)); //4
console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 6)); //3
console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 4)); //2
console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 2)); //1
console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], -5)); //0
console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 20)); //-1
console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], -6)); //-1
```

for numbers that are not in the array, but the target is less than the middle index the function will end at leftIndex = 0, right Index = -1.
And for numbers that are not in the array, but the target is greater than the middle index the function will end at leftIndex = array.length, right Index = array.length -1

BigO = O(logn) because the number of times that program runs increases as the array length increases but not at the same rate

###[Sorting Algorithms](./SortingAlgorithms.md)
