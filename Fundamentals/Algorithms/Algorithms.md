# Algorithms Content

1. [Introduction](#intro-to-algorithms)
2. [Math Algorithms](#math-algorithms)
3. [Recursion](#recursion)
4. [Search Algorithm](#search-algorithms)
5. [Sorting Algorithms](#sorting-algorithms)



# Intro to Algorithms

## What is an Algorithm?

**An algorithm is the steps it takes to solve a problem.** Think of it as a recipe.

You have things that go into the recipe like rice and salt and tomatoes etc. These are called inputs. Then you have the recipe itself (take a cup of rice, cut 2 onions, boil tomatoes for 3 mins etc). These are the steps, the algorithm. And of course you have the food which is the result. **Input -> Algorithm -> Result**

Now the performance of an algorithm is evaluated in terms of its input.
We evalaluate the time complesity ad the space complexity.

## Time Complexity

The time it takes for an algorithm to runn as a function of its inputs.

## Space Complexity

The amount of memory it takes for an algorithm to run as a function of its inputs.

We use **Asymptotic** notations to denote complexity
We have:
**Big O notation** => Worst case complexity
**Big θ notation** => Medium case complexity
**Big Ω notation** => Best case complexity

## Big O notation

It describes the complexity of an algorithm using algebraic terms

- It focuses on the big picture
- It is expressed in terms of its input

## Big O time complexity

```js
function sum(n) {
  const sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  return sum;
}
```

The first line runs once, the next statement runs n times. the last line runs once.
so we have a complexity on n + 2.
time complexity increases as input size icreases. n could be 100 or n could be 1million.
Big O focuuses on the biger picture so the 2 is igored because has a much larger impace on the algorithm.
So this will be expressed as O(n).

## Big O space complexity

O(1) - constant

- sorting array doesnt involve creating a new array. So the space complexity doesn't change with input size.

O(n) - Linear
O(logn) - Logarithmic reduces by half with input size

![BigOChart](./images/BigOChart.png)

**Note:**
-Different algorithms can solve the same problem.
-Different algorithms work well under different constraints
-The same algorithm with same language can be implemented in different ways
-Sometimes code that's easy to read and maintain is better tha overly optimised code.

---


# Math Algorithms

![BigOHelper](./images/BigONotations.png)

## Fibonacci

```js
function fibonacci(n) {
  const fib = [0, 1];

  for (let i = 0; i <= n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }

  return fib;
}
```

The time complexity of fibonaci sequence is O(n) which is a linear time complexity

## Factorial

```js
function factorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}
```

Time complexity for finding the factorial of a number is O(n) linear

## IsPrime

```js
function isPrime(n) {
  if (n <= 1) {
    return false;
  }

  for (let i = 2; i <= Math.ceil(n / 2); i++) {
    const divisionCheck = n / i;
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

function isPrime(n) {
  if (n <= 1) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}
```

The time complexity of the first function is O(n/2) because the function runs about half the times of the input size
The time complexity of the optimised isPrime function is O(sqrt(n)) because the function runs about as many times as the square root of the input.

## IsPowerOfTwo

```js
function isPowerOfTwo(n) {
  function isPowerOfTwo(n) {
    if (n < 1) {
      return false;
    }

    while (n > 1) {
      if (n % 2 !== 0) {
        return false;
      }
      n = n / 2;
    }

    return true;
  }
}
```

Time complexity is O(logn) because the input size itself is being reduced by half. It isn't like a for loop where we iterate throuth the input and the input size doesnt change. Here in this example the input size changes and it is being divided by half therefore it has a logarithmic time complexity. The number of instruction execution increases as n grows but not by the same amount.

Now there is a more efficient way to solve this using the bitwise operator

```js
function isPowerOfTwoBitwise(n) {
  return n > 0 && (n & (n - 1)) === 0;
}
```

**Explanation**

- n > 0: Ensures that n is positive, as powers of two are positive.
- (n & (n - 1)) === 0: This bitwise operation checks if n is a power of two. Powers of two have exactly one bit set in their binary representation, so n - 1 will have all bits below that bit set, and n & (n - 1) will be zero if n is a power of two.

Imagine You Have a Line of Lights
Think of the number n as a line of lights, where each light can be either on or off. Each light represents a bit in the number’s binary form.

- A number like 8 (which is 1000 in binary) has only one light on.
- A number like 6 (which is 0110 in binary) has two lights on.
  The Trick: Turning Off All Lights
  When you subtract 1 from a number that has only one light on (like 8), you turn off that light and turn on all the lights to its right:

- For 8 (which is 1000 in binary), subtracting 1 gives 7 (which is 0111 in binary). You see that 8 & 7 (where & means we’re checking if both lights are on) results in 0, meaning no lights are both on in the same position. This tells us 8 is a power of two.
  Why This Works
- If n has only one light on, subtracting 1 flips all the lights to the right of it, which makes the & operation result in 0.
- If n has more than one light on, subtracting 1 won't make the & operation result in 0, because there will be overlapping lights that are on in both n and n - 1.
  So, by using this trick, we can easily check if a number is a power of two without having to divide by 2 over and over!

So in essence the time complexity of isPowerOfTwoBitwise(n) is O(1) which is constant time complexity because the time taken for the algorithm to run doesn't change with the size of its input.

---

# Recursion

Recursion is a problem solvinng technique where the solution depends on solutions to smaller instances of the same problem.

So technically recursion is a function that calls itself.

## Why Recursion?

If you find yourself breaking down the broblem into smaller versions of the same problem, recursion is very useful.

### Note

- Figure out how to breakdown the problem into smaller versions of the same problem
- Every recursive solution needs to have a base case - a condition to terminate the recursion. Without this, you will have an infinite loop which will crash your app.
- While recursion may simplify the solution, it is not always necessarily faster.

## Simple Recursive Exercises

### Recursive Fibonacci sequence
Find the nth element in a fibonacci sequence

```js
function recursiveFibonacci(n) {
  if (n < 2) {
    return n;
  }

  return recursiveFibonacci(n - 1) + recursiveFibonacci(n - 2);
}

console.log(recursiveFibonacci(6)); //8;
```

Recursion is not a good solution to the recursive fibonnacci problem because the time complexity is O(2^n)

### Recursive Fibonacci sequence

Given an integrer 'n' find the factorial of that integer

![BigOHelper](./images/RecursiveFactorial.png)

```js
function recursiveFactorial(n) {
  if (n > 2) {
    return n * recursiveFactorial(n - 1);
  }
  return n;
}

console.log(recursiveFactorial(5)); //120;
```

Recursion is a good solution to the recursive factorial problem because the time complexity is O(n)

---

# Search Algorithms

- Linear Search
- Binary Search
- Recursive Binary Search

## Linear Search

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

## Binary Search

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

## Recursive Binary Search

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

---

# Sorting Algorithms

With sorting algorithms we typically sort by newest item first or items with the most upvotes.

We will look at 4 different algorithms

- Bubble sort
- Insertion sort
- Quick sort
- Merge sort

## Bubble Sort

In the real world bubble sort is a poor sorting algorithm. But it is used as a stepping stone to learn other sorting algorithms.
Compare adjacent elements in the array and swap the positions if they are not in the intended order. This process is repeated until the list is sorted.

Steps:
1. Pass through the list: Compare each pair of adjacent elements.
2. Swap if needed: If the current element is greater than the next, swap them.
3. Repeat: Continue passes through the list until no swaps are needed.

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

Problem: Given a array of integers, sort the array. Sorting can be ascending or descending.

Insertion Sort is a simple, comparison-based sorting algorithm that builds the final sorted array one element at a time. It works similarly to sorting playing cards in your hand.

Steps:
1. Start with the second element: Assume the first element is already sorted.
2. Insert each element: Pick the next element and compare it with elements in the sorted portion.
3. Shift and insert: Shift elements in the sorted portion to the right to make room and insert the current element into its correct position.
4. Repeat: Continue this process for all elements in the array.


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
      arr[j] = NTI;
      j = j - 1;
    }
  }

  return arr;
}

console.log(insertionSortWhileLoop(array));
```

The Big-0 of the insertion sort algorithm is O(n^2) which is a quuadratic time complexity

## Quick Sort

Problem: Given a array of integers, sort the array. Sorting can be ascending or descending.

Quick Sort is an efficient, divide-and-conquer sorting algorithm. It works as follows:

1. Choose a Pivot: Select an element from the array as the pivot. Common strategies include picking the first element, the last element, or the middle element.
2. Partition the Array: Rearrange the array elements so that all elements less than the pivot are on its left, and all elements greater than the pivot are on its right. The pivot element ends up in its correct position.
3. Recursively Sort the Subarrays: Recursively apply the same process to the subarrays on the left and right of the pivot.

Steps of Quick Sort:
1. Choose a pivot element.
2. Partition the array into two subarrays:
3. Elements less than the pivot.
4. Elements greater than the pivot.
5. Recursively apply the process to the subarrays.


```js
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
```
The Big O (worst case) time complexity of the quickSort algorithm is O(n^2)
The θ (average case) time complexity of the quickSort algorithm is O(nlogn). This is because we have a forloop that is O(n) and we are recursively looping over smaller arrays O(logn)


---

## Merge Sort

Problem: Given a array of integers, sort the array. Sorting can be ascending or descending.

const arr = [-6, 20, 8, -2, 4];


---

