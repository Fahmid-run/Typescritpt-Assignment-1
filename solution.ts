//PROBLEM 1

function filterEvenNumbers(array: number[]): number[] { 
  let evenNum:number[]=[]
  for (const element of array) {
    if (element % 2==0) { 
      evenNum.push(element)
    }
  }
  return evenNum;

}


//PROBLEM 2

function reverseString(str:string):string { 

  const reversedSt = str.split("").reverse().join("");
  return reversedSt;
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

// type UserType = {
//   id: number;
//   name: string;
//   age: number;
// };

// type keyType<T> = T extends keyof UserType;
// const user = {
//   id: 1,
//   name: "John Doe",
//   age: 21
// }

// function getProperty<T extends UserType>(userObj:UserType,key:string) { 

//   return userObj[key];

// }

// console.log(getProperty(user,'ata'))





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



