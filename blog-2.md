# Understanding type safety: why ``any`` is dangerous and ``unknown`` is better

## Introduction: 

In typescript we have the great feauture that is 'type safety'.But sometimes, we don't know the exact type of our data. In this case, we have options like ``any`` and ``unknown``.
#
<br>

But when we use ``any`` , we are basically telling typescript to stop checking types. It completely turns off typescripts rules for that variable. This defeats the whole purpose of using typescript and can lead to bugs that crash our application at runtime.

```tsx
let myData:any="Hello";
myData.push(5)
```



Thats why ``unknown`` is the safer choice! ``unknown`` is like a safer version of any. We can assign any value to an unknown variable, just like ``any`` .But in this case typescript will not let us do anything with that variable untill we prove what type it actually is!

```tsx
let myData: unknown = "Hello";

if (typeof myData === "string") {
  console.log(myData.toUpperCase()); 
}
```


## Conclusion:
Using ``any`` might seem easy, but it creates hidden bugs. By using ``unknow`` and type narrowing, we can keep out code 