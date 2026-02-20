/* 
-loops

while - while(condition){
}


do while - do{
}
while();

for(){
}

*/

//// while loop
//program to check whether a no is prime or non prime
let no = 9;
let flag = 0;

for(let i =1;i<=no;i++){
    if(no%i == 0){
        flag++;
    }
}

if(flag ==2){
    console.log("prime");
}else{
    console.log("non prime");
}