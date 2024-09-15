```js
function quickSort(arr){

  const pivot = arr[arr.length - 1]
  const left = []
  const right = []
  let i = 0

   
  while(arr.length >1){
    if(arr[i] > pivot){
      right.push(arr[i])
    }else{
      left.push(arr[i])
    }

    arr.splice(i,1)
    console.log(arr)
    i ++
           
  }

  return arr


}

const arr = [-6, 20, 8, -2, 4]

console.log(quickSort(arr))

```
