/* function - 
    type of function - 
       1. User defined
          - default
             function hello(){
               statement;
             } 
               hello();
          - paramaterized
               function sum(a,b)
                  { 
               }
                  sum(12,12)
          -return type function
          -arrow function
   */

  //default function
// function hello(){
//     console.log("This is a default function")
// }
// hello();

//Parameterized function and return type
let a = 0;
let b = 0;
function sum(a,b){
    let ans = a+b;
    return ans;
}

console.log(sum(2,4));