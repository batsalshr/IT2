
/*{
    var x= 100;
    var y= 101; 
    const z =22;
}

console.log(y,z); //cannot access outside scope
console.log(x)*/

/*const str1 = "I am a String in JavaScript"
console.log(str1.length, str1.endsWith('g'), str1.split(' '))
console.log(str1.lastIndexOf('t'))*/

/*const obj = {
    id: 1, 
    ssd: 'room',
    name: 'New Name'
}
console.log(obj)*/

//loops 

/*for (i=0; i<=10; i++){
    console.log(i);
}*/

/*let arr =[1, 2, 3, 4, ,5]
for (let val of arr){
    console.log(val);
}

*/

/*for (let keys in {name: 'Ram', age: 23}){
    console.log(keys)
}*/

//json 
/*const person = {
    id: 1,
    name: 'Prashant',
    address:{
        street: 'Nakhipot',
        city: 'Lalitpur'
    }
}
const jsonString = JSON.stringify(person);
console.log(jsonString)//Json to string

const personObj = JSON.parse(jsonString)
console.log(personObj)//String to Json*/
/*function greet(){
    console.log('hi')
}

function fx(x,y){

    console.log(x+y)
}

greet();
fx(2,4);*/


//conditions

flag = true 

if (flag){
    console.log("hi there")
}

if (flag === true){
    console.log("check check")
}

