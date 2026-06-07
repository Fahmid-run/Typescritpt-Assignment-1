//PROBLEM 1

function filterEvenNumbers(array: number[]): number[] {
  let evenNum: number[] = [];
  for (const element of array) {
    if (element % 2 == 0) {
      evenNum.push(element);
    }
  }
  return evenNum;
}


//PROBLEM 2

function reverseString(str: string): string {
  const reversedStr = str.split('').reverse().join('');
  return reversedStr;
}



//PROBLEM 3

type StringOrNumber = string | number;

function checkType(value:StringOrNumber) { 
  if (typeof value == "string") {
    return "String"
  } else { 
    return "Number"
  }

}





//PROBLEM 4

const user = { id: 1, name: 'John Doe', age: 21 };

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { 
  return obj[key];
}

getProperty(user, 'name');



//PROBLEM 5

interface Book {
  title: string;
  author: unknown;
  publishedYear: number;
}
const toggleReadStatus = (book: Book) => {
  const readStatus = {
    ...book,
    isRead: true,
  };
  return readStatus;
};

const myBook:Book = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear:2024
}
toggleReadStatus(myBook)



//PROBLEM 6

class Person {
  constructor(
    public name: string,
    public age: number,
  ) {}
}

class Student extends Person {
  constructor(
    name: string,
    age: number,
    public grade: string,
  ) {
    super(name, age);
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

//PROBLEM 7

const getInterscetion = (arr1: number[], arr2: number[]) => { 
  let commonElements=[]

  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]){ 

        commonElements.push(arr1[i])
      }
      
    }
    
  }

  return commonElements;
}



