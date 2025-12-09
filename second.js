// let a =parseInt(prompt("Enter first number"));
// let b =parseInt(prompt("Enter second number"));
// console.log(a+b);


// let a = parseInt(prompt("Enter first number"));
// let b =parseInt(prompt("Enter second number"));
// let c =parseInt(prompt("Enter third number"));
// let d =parseInt(prompt("Enter four number"));

// console.log(a+b+c+d);



// let b =parseInt(prompt("Enter first number"));

// let a =parseInt(prompt("Enter second number"));

// console.log(b%a);

// let a =parseInt(prompt("Enter first number"));

// let b =parseInt(prompt("Enter second number"));

// let c = a-b;

// let d = c*c*c;

// let e = d%2;

// console.log(e);


// let a =7;
// let b =5;

// let c = a;
//      a=b;
//      b=c;

//      console.log(a);
//      console.log(b);

//conditional statement : 
//if else family:
//if 
//if then else
 //ladder if else
//nested if else

//Q .

// let a =parseInt(prompt("Enter any Number"));

// if(a>0){
//      alert("+ve number",a);
// }
// else{
//      alert("-ve number",a);
// }

// write a program to check number is greater than 15 or not

// let a = parseInt(prompt("enter any number"));

// if (a>=15){
//      alert("yes number is greater than 15")
// }
// else{
//      alert("no ")
// }

//Wap to check number is divisible by 3 or not?
// let a = parseInt(prompt("enter any number"));

// if (a%3==0){
//      alert("yes number is divisible by 3")
// }
// else{
//      alert("no ")
// }

//WAp to check number is odd or even?

// let b = parseInt(prompt("enter any number"));

// if (b%2==0){
//      alert("number is even")
// }
// else{
//      alert("odd number ")
// }

//Wap to take two input from user and check 2nd input even or odd?

// let c = parseInt(prompt("enter any number"));
// let d = parseInt(prompt("enter any number"));

// if (d%2==0 ){
//      alert("number is even")
// }
// else{
//      alert("odd number ")
// }

//if number is odd then print the cube of 1st input and number is even then find the area of circle of first input

// let e = parseInt(prompt("enter any number"));
// let f = parseInt(prompt("enter any number"));

// if (e%2==0 ){
//      let area = 3.14*e*e;
//      console.log(area);

     
// }
// else{
//      let cube = e*e*e;
//      console.log(cube);

// }

//Wap to check number is -ve +ve if number is -ve then print the square of that number and the number is +ve then print that number only

// let g = parseInt(prompt("Enter any number"));

// if(g>0){
//      console.log(g)
// }
// else{
//      let sqr = g*g;
//      console.log(sqr)
// }


// else if condition 

// let h = parseInt(prompt("Enter any number"));

// if (h>0){
//      console.log("+ve number")
// }
// else if(h<0){
//      console.log("-ve number")
// }
// else {
//      console.log("neutral")
// }


// Wap to take input of 5 subjects to find avg, and give grade to the studendent on the basis of their performance?


//nested if else :
// if (condition){
//      if(condition1){

//      }
//      else{

//      }
// }
// else{

// }

// Wap to take input from user integer and check even or odd if even then check 1 to 20 lies and
//  if it lies in then print cube of that number otherwise print square if number is odd then print that number?
// let i = parseInt(prompt("Enter any number"));


// if(i%2==0){
//      if(i>=1 && i<=20){
//           let r= i*i*i;
//           console.log(r);
//      }
//      else{
//           let s = i*i;
//           console.log(s);
//      }
// }
// else{
//      console.log(i);
// }

//wap to take integer and check +ve or -ve if +ve then check divisible by3 or 
// not if divisible by 3 then print divisible by 3 and if number is -ve then print square?

// let j = parseInt(prompt("Enter any number"));

// if(j>=0){
//      if(j%3==0){
//           console.log("number is divisible by 3")

//      }
//      else{
//           console.log("number is not divisible by 3")
//      }
// }
// else{
//      let m=j*j;
//      console.log(m)
// }

/*
swtch :

swithch(variable){
           case variablename:
               code
               break;
           case variablename:
               code
               break;
           case variablename:
               code
               break;

           case variablename:
               code
               break;
               default:
                code

}

*/
// let x = parseInt(prompt("Enter any number"));

// switch(x){
//      case 1:
//           console.log(1111)
//           break;
//       case 2:
//           console.log(2222)
//           break;
//       case 3:
//           console.log(3333)
//           break;
//       default:
//           console.log("invalid input")
//}
//Wap to take input from the use and check character is vowel or not?

// let vowel = prompt('Enter any char');

// switch(vowel){
//      case 'a' && 'A':
//           console.log("vowel")
//           break;
//       case 'e' && 'E':
//           console.log("vowel")
//           break;
//       case 'i' && 'I':
//           console.log("vowel")
//           break;
//       case 'o' && 'O':
//           console.log("vowel")
//           break;
//       case 'u' && 'U':
//           console.log("vowel")
//           break;
//       default:
//           console.log("consonants")
// }

//loop in js : do while , while,for, for in , for of , forEach?

// do{
//      code
// }while(condition)
// let x = 1;
// do{
//      console.log(x)
//      x++;
// }while(a<=10)

//WAp to print a table of any number

// let x = 1;
// do{
//      console.log(2*x)
//      x++;
// }while(x<=10)

// while(condition){
//      code
// }
// let a=1;
// while(a<=15){
//      console.log(a)
//      a++
// }

//WAp to print digit between 25 t0 1?
// let a=25;
// while(a>=1){
//      console.log(a)
//      a--;
// }

//WAp to print square of all odd number between 18 to 1?

// let b =18;
// while(b>=1){
//      if(b%2!=0){
//           console.log(b*b)
//      }
//      b--;
// }
//WAp to print only even number between 5 to 25?
// let c =5;
// while(c<=25){
//      if(c%2==0){
//           console.log(c)
//      }
//      c++;
// }
// WAp to print reverse table of andy numvber?
// let a = parseInt(prompt("Enter any Number"));
// let b =10;
// while(b>=1){
//      console.log(b*a);
//      b--;
// }

//Array : array is a collection of multiple type of element and data.we can store multile type of data in asingle array.
//denoted by ([]),ordered (indexing = address /position of element in the array )
// let ar = ["Abc",29,"bpl",5.9,"India"]
// console.log(ar[4]);
// for(let vl=0;vl<5;vl++){
//     console.log(ar[vl]);
// }
// let person=[]
// for(let a=0;a<5;a++){
//     person[a]=window.prompt("enter elements")
// }
// console.log(person);

// let person=[1,2,3,4,5,6];
// let sum =0;
// for(let a=0;a<7;a++){
//     sum=person[a]+sum;
    
// }
// console.log(sum)
//wap to take input from user 10 elements integer and print the square of all even number in an array
// let person=[];
// let b;
// for(let a=0;a<5;a++){
//     person[a]=parseInt(window.prompt("enter elements"));
//     if(person[a]%2==0){
//         b=person[a]*person[a];
        
//     }
//     console.log[b];
// }
//wap to take input from user 10 elements integer and print the sum of all odd number in an array
// let person1=[];
// let c;
// let sum=0;
// for(let v=0;v<5;v++){
//     person1[v]=parseInt(window.prompt("enter elements"))
//     if(person1[v]%2!=0){
//         sum=sum+person1[v]
        
//     }
//     console.log[sum];
// }
//function of array:
// let person=["sourav",32,"Bihar"]
// console.log(person)

//push:add elements at last index

// person.push("TIT","bhopal")
// console.log(person)

//pop:last element remove only one

// person.pop()
// console.log(person)

//unshift:add elements at start index:
// person.unshift("Mr","Male")
// console.log(person)

//shift:remove one element at start:

// person.shift()
// console.log(person)

//slice
// 
// let arr=["Qasim",28,"Bhopal","India"]
// let vl=arr.slice(1,3)
// console.log(vl)
//splice(index,number of element)
//splice(index,number of element,add value)
// arr.splice(1,1)
// console.log(arr);

// arr.splice(1,0,"Khan")
// console.log(arr);

//spread operator: (...)
// let arr1=[1,2,3,4]
// let arr2=[5,6,7,8]
// let arr3=[...arr1,...arr2]
// console.log(arr3)

//function : a set of instructions or block of codes used to implement the or avoid repetative 
//syntax:
// function identifier(){
//     //code
// }

// identifier()

//function declaration
//defination
//calling
//example:-
// function Demo(){
//     console.log("inside the function")
// }
// Demo()
// //wap to add two number using function?

// let a = 22;
// let b = 33;
// function Add(){
//         console.log(a+b)
// }
// Add()
// //wap to take one integer input from the user and check number is odd or even?

// let c = parseInt(window.prompt("Enter any Integer value"))

// function Check(){

//      if(c%2==0){
//                 console.log("Even Number")
//      }
//      else{
//         console.log("Odd Number")
//      }
        
// }
// Check()


// //wap to print reverse table of any number using function

// let d = parseInt(window.prompt("Enter any Integer value"))
// let e = 10;
// function Reverse(){
//    while(e>=1){
//            console.log(d*e);
//            e--;
//    }
// }
// Reverse()

// // user defined function Types:-   (1)     No argument and no return(all the above done questions)          (2) with argument and no retuen     (3)   with argument and with return
// //  (4)  no argument and with return

// function Demo(a){//a as a parameter
//     //code
// }
// Demo(10)//10 as a argument or input

// //(2) Example :-
// function Demo(a){//a as a parameter
//     console.log(a*a);
// }
// Demo(10)//10 as a argument or input
// (3) Example:-

// function Demo(a){//a as a parameter
//     return a+a;
// }
// Demo(10)//10 as a argument or input
// console.log(Demo(10));
// OR 
// let res = Demo(10);

//WAP to add two numbers using function type 1.
// let a1 = 22;
// let b1 = 33;
// function Add(){
//         console.log(a1+b1)
// }
// Add()
// //WAP to check number is even and odd using function type2


// function Check(c1){

//      if(c1%2==0){
//                 console.log("Even Number")
//      }
//      else{
//         console.log("Odd Number")
//      }
        
// }
// Check(4)


// //WAP to take input from the user and check it is even or odd if the number is even then print sum of all digits 1-10 
// // and the number is odd then print the table of that number
// // using function type3

// function Check(d){

//      if(d%2==0){
//                 for(let e =1;e<=10;e++){
//                          let sum =0
//                         sum=sum+e;
//                          return sum;
//                 }
//      }
//      else{
//         for(let f=10;f>=1;f--){
//                 return d*f;
//         }
//      }
        
// }
// Check(10);
// let res=Check(10);
// console.log(res)
// //WAP to create an array inside the function 25-1 and print sum of all elements which present in array usimg function type 4

// function Array(){
//     let arr=[25,24,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1];
//     for(let vl=0;vl<25;vl++){
//        return arr[vl];
//        let esum =0
//        esum=esum+arr[vl]
//        return esum;
//      }
     
         
// }
// Array()
// let res1=Array();

// function two types :- 1) Anonomous function (without name function in 2015 )  2) Named function :- user defined (all the above solved problems)
//arrow function is an alternatives to the traditional function.
//arrow function is concise way of function or anonomous function 
//Syntax :-
//()=>{return }// when line of code more then used
//()=>() return not needed in 2nd type of syntax
//() =>
   // =>
    //    =>()

// let fun = ()=>{return "Qasim"}     
// console.log(fun())

// let fun1 = (n1,n2) =>{return n1+n2};
// console.log(fun1(12,4));
// let fun2 = num =>(num*num);
// console.log(fun2(5));
// let fun3 = (num1,num2) =>(num1-num2)
// console.log(fun3(9,1));

// let fun4 = a =>a*a;
// console.log(fun4(3));

// function which pass under the parameter is called call back function
// function Demo(function(){}){

// }
// the function in which passes is called highter order function

//DOM:-document object model :
//nodes :-when an element or tag brought from html to js 
//text nodes :- or text target is called text nodes.// html page is called Document 
// let res=document.getElementById("main");
// console.log(res);
// res.textContent="utkarsh welcomes you";

// let head = document.getElementsByTagName('h2');
// console.log(head);
// head[1].textContent ="Nikhil";
// head[3].textContent ="Nikhil mera naam";

// let wraper = document.getElementsByClassName('container');
// console.log(wraper);
// wraper[1].textContent="Dono same hai ";

// let code = document.getElementById('code')
// code.innerHTML = "<i>Transform the text with inner html</i>";

// code.style.backgroundColor="yellow";
// code.style.padding="24px"

// code.style.cssText= "background-color:blue;color:red;padding:20px"
// document.getElementById("htmlimage").src="WhatsApp Image 2025-05-18 at 07.59.13_3df569f5.jpg"
// //events are called the actions performewd by the user for our webpage

// // function fun(){
// //     alert("hello")
// // }

// // function change(){
// //     document.getElementById("text").textContent="Text changed"
// // }
// function fun1(){
//     document.getElementById("hover").innerHTML="<i>Text changed</i>"
//     hover.style.color="red"
// }
// function fun2(){
//     document.getElementById("hover").innerHTML="Hover"
//     hover.style.color="black"
// }

// let count = 0 ;

// function handledecrease(){
//     if(count>0){
//            document.getElementById("zero").innerHTML= --count ;
//     }
//     else{
//         alert("Number not less than 0");
//     }
// }
// function handlereset(){
//     count = 0 ;
//     document.getElementById("zero").innerHTML= count ;
// }
// function handleincrease(){
//     ++count  ;
//     document.getElementById("zero").innerHTML= count ;
// }
// function fun3(){
//     document.getElementById("html1").src ="3S1hKw.jpg"
// }
// function fun5(){
//     document.getElementById("html1").src ="i.jpg"
// }
// function fun7(){
//     document.getElementById("html1").src ="WhatsApp Image 2025-05-18 at 07.59.13_3df569f5.jpg"
// }

//Query selector :- to target the multiple element in the js.all (id,class,tag )target by query selector.

// document.querySelector('#head').style.color="red"
// document.querySelector('.head2').textContent="Utkarsh welcomes you"
// let head=document.querySelectorAll('h2')
// head.style.color="blue"
// console.log(head[1])

//addeventlistener:-to add event and function at same place.
// let btn=document.querySelector('#btn')
// btn.addEventListener('click',()=>{alert("working")})

//timeinfunction:setInterval(function,timer):certain function run at certain interval ,

// setTimeout(function,timer):certain function run at only one time
// setInterval(()=>{document.write("working"),3000});

// let btn = document.querySelector('#btn')
// var vl=0;
// let st;
// btn.addEventListener('click',()=>{
//     st=setInterval(()=>{
//         document.querySelector('#valuee').textContent=++vl;
//     },1000)
// })
// let btn1 = document.querySelector('#btn1')
// btn1.addEventListener('click',()=>{
//     clearInterval(st)
// })

// setTimeout(()=>{console.log("working")},3000)

// setTimeout(()=>{
//     document.querySelector("form").style.display="block"
// },3000)

// function handle(){
//     let num1=parseInt(document.querySelector("#num1").value)
//     let num2=parseInt(document.querySelector("#num2").value)
//     alert(num1+num2)
// }

// function handle1(){
//     let name=document.querySelector("#name").value
//     let place=document.querySelector("#place").value
//     let mobile=document.querySelector("#mobile").value
//     let address=document.querySelector("#address").value
//     let email=document.querySelector("#email").value
//     let pass=document.querySelector("#pass").value
//     let cpass=document.querySelector("#cpass").value
    
    
//      if(name==""){
//         alert("please fill your name")
//         document.querySelector("#name").focus()
//          return false;
//      }
//        else if(place==""){
//         alert("please fill your place")
//         document.querySelector("#place").focus()
//          return false;
//      }
//      else if(isNaN(mobile)){
//         alert("please fill your mobile number in digits")
//         document.querySelector("#mobile").focus()
//         // if(Number(mobile)=10){
//         //     alert("$[mobile]");
//         // }
//         // else{
//         //     alert("please enter valid credentials");
//         // }
//                  return false;
//      }
//        else if(address==""){
//         alert("please fill your address")
//         document.querySelector("#address").focus()
//          return false;
//      }
//     else if(!(email.includes('@gmail.com'))){
//         alert("please fill your valid e-mail")
//         document.querySelector("#email").focus()
//          return false;
//      }
//      else if(mobile.length<10 || mobile.length>10){
//         alert("enter the valid mobile number")
//          document.querySelector("#mobile").focus()
//          return false;
//      }
//      else if(!(pass.match(/[`!@#$%^&*]/))){
//         alert("please enter one special character")
//         document.querySelector("#pass").focus()
//          return false;
//      }
//      else if(pass!=cpass){
//         alert("Reenter your password")
//         document.querySelector("#cpass").focus()
//          return false;
//      }      
    
// }
// //Destructuring array   
// let [name,age,ci,cl] =["Utkarsh",23,"BPL","TIT"];
// console.log(ci);

//object is an unordered data types used to stored values or element.the only difference between array and object is array is ordered pair

// let person ={
//     name:"Utkarsh",age:21,city:"Bhopal"
// }
// person.email="kumarsinghutkarsh595@gmail.com"
// person.age=84
// console.log(person)

// let emp = {
//     emp_name:"", emp_age:"" , emp_contact:""
// }
// emp.emp_name=window.prompt("enter the emp name")
// emp.emp_age=window.prompt("enter the emp age")
// emp.emp_contact=window.prompt("enter the emp contact")

// console.log(emp)
// for(let k in person){
//     console.log(person[k])
//     console.log(k)
// }

// let k = Object.keys(person)
// console.log(k[0])

// let v = Object.values(person)
// cpnsole.log(v)

// let store={
//     stname:"kirana store",
//     weekly_income:[12000,11000,10000],
//     franchise:{
//         first:"lal ghati",
//         second:"indp"
//     },
//     add: function(){
//         console.log(3+6)
//     },
//     sub: function(a,b){
//         return a-b;
//     }

// }
// console.log(store.weekly_income[2]);
// console.log(store.franchise.second);

// store.add();
// console.log(store.sub(9,3));

// let person ={
//     name:"Deepak",city:"Bhopal"
// }
// let salary={
//     ...person,
//     monthly_salary:30000,
//     yearly:"3.6LPA"
// }

// console.log(salary);

// //Destructuring of object:
// let {stdname,stdcity,stdage}={
//     stdname:"Aniket",
//     stdcity:"BPL",
//     stdage:32
// }
// console.log(stdname)

// let students = [
//     {
//         stdname:"Deepak",
//         stdage:23
//     },
//     {
//         stdname:"Aniket",
//         stdage:24
//     },
//     {
//         stdname:"subh",
//         stdage:45
//     }
// ]
// console.log(students)

// students.push(
//     {stdname:"Utkarsh",
//      stdage:20      

//     },
//     {stdname:"Nikhil",
//      stdage:20      

//     }

// )
// console.log(students);
// students.pop();
// console.log(students);
//map(): To fetch the elements of array and return new array.

// let newAr = students.map((e)=>{return e.stdage})
// console.log(newAr);
// let newstage = students.filter((e)=>{return e.stdage>=24 && e.stdage<45})
// console.log(newstage);

// let store =[
//       {
//         storename:"store1",
//         storelocation:"INDRAPURI",
//         storerevenue:10
//       },
//         {
//         storename:"store2",
//         storelocation:"m.p nagar",
//         storerevenue:20
//       },
//        {
//         storename:"store3",
//         storelocation:"INDRAPURI",
//         storerevenue:4
//       },
//       {
//         storename:"store4",
//         storelocation:"m.p nagar",
//         storerevenue:34
//       },
//       {
//         storename:"store5",
//         storelocation:"INDRAPURI",
//         storerevenue:80
//       },

// ]
// let newstore = store.filter((e)=>{return e.storelocation=="INDRAPURI" && e.storerevenue>=10})
// console.log(newstore);

//local storage --> 3-10mb browser
//format --> key ,value,string
//permanent storage
//setItem(),getItem(),removeItem(),clear().

//localStorage.setItem("name","Sagar")
// localStorage.setItem("city","BHOPAL")

// let username =localStorage.getItem("name")
// document.write(username)
// console.log(username);
// let username1 =localStorage.removeItem("city")
// console.log(username1);

// let person={
//   name:"Adarsh",age:34,city:"BPL",clg:"OIST"
// }
// localStorage.setItem("userdata",JSON.stringify(person));

// let newobject=JSON.parse(localStorage.getItem("userdata"))
// console.log(newobject.name)
// let name ="qasim";
// console.log(name[0]);
// let name2="UTKARSH"
// console.log(name.toUpperCase());
// console.log(name2.toLowerCase());

// let name1= "   Sumit is very good boy      "

// console.log(name1.trimStart())
// console.log(name1.trimEnd())
// console.log(name1.trim())

// let st = "Welcome to the world ...|| "
// document.writeln(st.repeat(8))

// document.write(st.replace("world","Bhopal"))

// let st1="Sumit is very very good boy and good in studies"
// document.write(st1.replaceAll('good','great'))

// let st2= "js class \n "
// let st3= st2+ "with Qasim"
// console.log(st3)

// //template literals``

// let st4 = `js class
//  with Qasim`

//  console.log(st4)

//  let st5 = `${st4} in cybrom`
//  console.log(st5);

// function handle(){
// let h1 = document.querySelector("#h1")
// let h2 = document.querySelector("#h2")
// let h3 = document.querySelector("#h3")
// let st1 = document.querySelector("#name").value;
// let st2 = document.querySelector("#age").value;
// let st3 = document.querySelector("#place").value;
//     h1.innerHTML=`My Name is ${st1}`
//     h2.innerHTML=`My age is ${st2}`
//     h3.innerHTML=`My Place is ${st3}`
//   return false;
// }

//date module

// let today = new Date()
// console.log(today);

// console.log(today.getFullYear());
// console.log(today.getDate())
// console.log(today.getMonth()+1);

// console.log(today.toLocaleDateString())

// console.log(today.toLocaleTimeString());

// setInterval(()=>{
//           let time=new Date()
//           let current=time.toLocaleTimeString()
//           document.querySelector('#h1').innerHTML=current
//         },1000)

//API:Application Programming Interface.


//http method :get ,post,delete,put(hyper text transfer protocol)
//get to fetch data from the api we use this.
//post : to fetch data from browser to api.fetch(url,method)
//synchronous means execution of code in sequence time manner irrespective of time taken and Asynchronous of code of lowest time taken 
//java script has both synchronous and Asynchronous .it behaves asynchronous in api fetching otherwise it behaves Synchronous
//async await comes with it when we first execute the api fetching process then api print or final result
//promises parameters : reject,fulfill : when we fetch data from api,pending ;by default get method used in fetch function

async function accessdata() {
         let apidata = await fetch('https://jsonplaceholder.typicode.com/comments');
         let resdata = await apidata.json();
        //  let em = resdata.map((e)=>{return e.email})
        //   console.log(em);
        let finaldata = resdata.map((e)=>`
        <tr> 
            <td> ${e.id}</td>
            <td> ${e.name}</td>
            <td> ${e.email}</td> 
        </tr>
       
          `  ).join("")
        document.querySelector('#showdata').innerHTML= finaldata
     }
accessdata();



















































































































































































































































































































































