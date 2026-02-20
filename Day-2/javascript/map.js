let map = new map();

map.set("Name","Raj");
map.set("Email","rajgmail.com");

console.log(map.get("Email"));

for (let [key,value] of map){
    console.log(key,value);
}