let person  = {
    name : "raj",
    email:"raj@gmail.com",
    dob:"13-10-2000",
    city:"bhopal"
};
console.log(person.name);
console.log(person["city"]);
console.log(person);

for(let key in person){
     console.log(key,person[key]);
}