function formatValue(value: number | string | boolean): number | string | boolean {
    if (typeof value === "number") {
        return value * 10;          
    } else if (typeof value === "string") {
        return value.toUpperCase(); 
    } else if (typeof value === "boolean") {
        return !value;           
    }
    else
    {
        return value;
    }
}
function getLength (value:string | any[]):number{
     if(typeof value ==="string")
     {
        return value.length;
     }
     else if(Array.isArray(value))
     {
         return value.length;
     }
     else
     {
        return value;
     }
}
class Person{
    name:string;
    age:number;

    constructor(name:string,age:number)
    {
        this.name=name;
        this.age=age;
    }
     getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}
function filterByRating(itmes:{title:string,rating:number}[]):{title:string,rating:number}[]
{
    return itmes.filter(item=>item.rating>=4);
}
type Book = {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
};

function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";

  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}
function getUniqueValues(arr1: (number|string)[], arr2: (number|string)[]): (number|string)[] {
    const result: (number|string)[] = [];
    function alreadyAdded(value: number|string): boolean {
        for (let i = 0; i < result.length; i++) {
            if (result[i] === value) {
                return true;
            }
        }
        return false;
    }

    for (let i = 0; i < arr1.length; i++) {
        const value=arr1[i]!
        if (!alreadyAdded(value)) {
            result[result.length] = value;
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        const value=arr2[i]!;
        if (!alreadyAdded(value)) {
            result[result.length] = value;
        }
    }

    return result;
}
interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number; 
}

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;

  return products
    .map((p) => {
      const total = p.price * p.quantity;

      if (p.discount !== undefined) {
        const discountAmount = (total * p.discount) / 100;
        return total - discountAmount;
      }

      return total;
    })
    .reduce((sum, current) => sum + current, 0);
}

