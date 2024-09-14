##Recursion

Recursion is a problem solvinng technique where the solution depends on solutions to smaller instances of the same problem.

So technically recursion is a function that calls itself.

#### Why?

If you find yourself breaking down the broblem into smaller versions of the same problem, recursion is very useful.

#### Note

- Figure out how to breakdown the problem into smaller versions of the same problem
- Every recursive solution needs to have a base case - a condition to terminate the recursion. Without this, you will have an infinite loop which will crash your app.
- While recursion may simplify the solution, it is not always necessarily faster.

##Simple Recursive Exercises

###Recursive Fibonacci sequence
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

###[Search Algorithm](./SearchAlgorithm.md)
