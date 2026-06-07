# Keeping code DRY with Typescript Utility Types: Pick and Omit

## Introduction
When writing Typescript Code, we often have a Big interface for a User or maybe product. Sometimes we may have to access only  one or maybe two properties. We don't always need the whole thing. Or maybe we want all properties except one or two. <br>
Instead of copying and pasting code, Typescript us utility types like ``Pick`` and ``Omit``

<br>

## How this keeps code DRY(Don't Repeat Yourself)

Without these , we would end up creating five different types of a interface. Later if we want to add any properties there we would have to update all five versions manually. With ``Pick`` and ``Omit``, we just update the main interface  and all our slices update automatically.


## Usage of ``Pick`` and  ``Omit `` utility



### ``Pick`` usage:

The ``Pick`` utility type allows us to create a new type by choosing specifice Propertiesfrom an existing interface

```tsx

//usage of Pick utility 
interface User {
  id: number;
  name: string;
  age: number;
  isAnimeLover: boolean;
  aura: number;
}

type AnimeLoverUser = Pick<User, "id" | "name" | "isAnimeLover">;

const animeLover: AnimeLoverUser = {
  id: 621,
  name: "Monkey D. Luffy",
  isAnimeLover: true
};
```

### ``Omit `` usage:


The ``Omit`` utility is the opposite of ``Pick`` . ``Omit`` lets us to remove properties..It creates a new type by taking all properties except passed property
```tsx

//usage of Omit utility 
interface User {
  id: number;
  name: string;
  age: number;
  isAnimeLover: boolean;
  aura:number

}

type NewUser=Omit<User,"id">
const newUser:NewUser={
  name: "Roronoa Zoro",
  age: 21, 
  isAnimeLover: true,
  aura: 9999

}
```

## Conclution 
 By using ``Pick`` And ``Omit`` , we avoid repeating our interface.If the main interface gets updated , the slices will automatically update too. This make our code much cleaner and easier to maintain
