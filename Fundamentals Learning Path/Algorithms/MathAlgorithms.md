### Math Algorithms

![BigOHelper](./images/BigONotations.png)

#### Fibonacci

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

#### Factorial

```js
function factorial(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorial(n - 1);
}
```

Time complexity for finding the factorial of a number is O(n) linear

#### IsPrime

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

#### IsPowerOfTwo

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

#### [Recursion](./Recursion.md)
