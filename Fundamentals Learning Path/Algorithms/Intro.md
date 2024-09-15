## Intro to Algorithms

### What is an Algorithm?

**An algorithm is the steps it takes to solve a problem.** Think of it as a recipe.

You have things that go into the recipe like rice and salt and tomatoes etc. These are called inputs. Then you have the recipe itself (take a cup of rice, cut 2 onions, boil tomatoes for 3 mins etc). These are the steps, the algorithm. And of course you have the food which is the result. **Input -> Algorithm -> Result**

Now the performance of an algorithm is evaluated in terms of its input.
We evalaluate the time complesity ad the space complexity.

#### Time Complexity

The time it takes for an algorithm to runn as a function of its inputs.

#### Space Complexity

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

 [Math Algorithms](./MathAlgorithms.md)
