
// ********************** Variables ********************************************


// var a =10;

// let a = 10;

// {
//     let a =20;
//     console.log("Inside:",a);
    
// }

// console.log("outside:",a);

// var keyboard sirf function ki resfect karte hai.

// var kabhi for, if ki resfect nahi karta hai.

// let hamesh {} karli bracket ki resfect karta .

//{

// const person = { name: "Harsh"};

// person.name = "sharma";  // allowed  updated kar sakte hai

//person = {};  
                    // } 

// Capital o object in javaScript.


// ************************* Data Types ***************************************

// {   primitives -> aisi sari values  jinko copy karne par
    //            tumhe ek real copy mil jaaye.

    // String , Number, Boolean , null, undefined, Symbol, bignit.      }

// refrence -> inko copy karne par real copy nahi milegi
 //            but apko refrence mil jayega.

 // array , object, functions.
 // []       {}       ()


//  *************************** String ***************************************

//   ''  - Single quotes

//   ""  -  double quotes   ye teen tarike hai "string" banena ke

//  `` - backticks

// null ka matlab hai apne koi value nahi di hai.

// undefine ka matlab ki aapne ek variable banaya aur usey value nahi di to jo
// value di to jo value by default mili wo hai undefined.


// object

// let a ={
//    name: "harshit",
// }

// b=a;

// b.name ="yabir";


//  Dynamic typing -> js mein static typing nahi hai and yaha par hai
// dybamic typing jiska matlab hai data ko change kr skte ho kyukli yaha par dynamic data types hai.


//{
// Type coercion (== vs ===)

// truthy vs falsy values

//  0 false "" null undefined Nan document.all               }

// all true value.

// Predict the result: true + false , null+1, 5+ "5", !! undefined

// type of NaN === 'Number'  // true
// NaN ek field number ha operation.

// let x;
// console.log(x); // undefine

// undefined by a value ('default milti hai')


// let y = null;
// console.log(y); // null
// null hum khudh se define karte hai.

// '5'  + 1  //  "51"  // string hamesh + operator assign karta hai to. 1 ko string me convert kar diya jise 51 value ho gayi

//  '5'  -1 //   4   // string me bakhi ke operator use hote ha to string ki value number me convert ho jati hai isliye subtract ho gaya.


/************************** Operator ********************************************** */

//Arithmetic , comparision, assingment, logical, unary, ternary.

//  ternary operator?:

// 12>13 ? console.log("true") : console.log("false");

// typesof & instanceof

//  typesof ka value check karta hai

//  Null ka type wrong batate hai.

//  instanceof

// ****************************** Control Flow ********************************************************** /
 
//  if else else if

// switch case

// early return pattern

//**************************if else */
// if(12>13){
//   console.log(true);
// }else if(24>25){
//     console.log(true);
    
// }else if(45>25){
//     document.writeln(true);
    
// }else{
//     console.log(false);
    
// }

//*********************** Switch Case************************ */
 

// switch (3) {
//     case 1:
//         break;
//     case 2:
//         break;
//     case 3:
//         console.log("yabir");
//         break;
//         default:
// }


// ********************** Function return if else***************************

// function getGrade(score){
//     if(score>=90 && score<=100){
//         return "A+";
//     }
//     else if (score>=80 && score<= 90){
//         return "A";
//     }
//     else if (score>=70 && score<= 80){
//         return "B";
//     }
//     else if (score>=60 && score<= 70){
//         return "C";
//     }
//     else if (score>=50 && score<= 60){
//         return "D";
//     }
//     else if (score>=40 && score<= 50){
//         return "D";
//     }
//     else if ( score>=30 && score<= 40){
//         return "Fail";
//     }else {
//        return "Invalid marks";
//     }
// }
//  console.log(getGrade(95));


// ******************************** Early Return Pattern ***************************//

// function getGrade(score){
//     if(score>=90 && score<=100)return "A+";
    
//      if (score>=80 && score<= 90)return "A";
    
//      if (score>=70 && score<= 80) return "B";
    
//     if (score>=60 && score<= 70) return "C";
    
//      if (score>=50 && score<= 60)return "D";
    
//      if (score>=40 && score<= 50)return "D";
//      if ( score>=30 && score<= 40)return "Fail";
//     else 
//        return "Invalid marks";
    
// }
//  console.log(getGrade(45));



// ********************************************** Loops *****************************************************//
/*
For Loop

 let i=1;
for(let i =1;i<110;i++){
    console.log(i);
}

*/


// ********************************************

// do while loop

/* let i =0;

do{
    console.log(i);
    i++;
}
       while(i<=2) */

// ************************************************


// while loop

// let i =0;
// while( i<=12){
//     console.log(i);
//     i++;
    
// }


// ******************************************************** Practise ******************************************



// for(let i=1; i<=10; i++){
//     console.log(5*i);
// }



// ********************************************************  Function ********************************************

// ***********Function Expression*****

// let dance = function(){

//     console.log("yabir khan");

// }

// dance();



// ******function declartion *****


// function dance() {
//     console.log("ghoda nach raha hai");
    
// }

// dance();


// *****************function  (v1)  ke  andar parameter value hai isliye use parmeter function kahte hai.

// function dance(v1){
//     console.log(`${v1} naach raha hai`);
    
// }

// dance("ghoda");



//******************* Argument ****************************** */

//  jab arguments kai saare ho to humein utne hi parameter banaaane padega.
//  issey bachne ke liye, hum rest ka use karte hai... agar ... function ke parameter space mein lage to wo
//  rest operator hai and agar wo arrays and object mein lage
// to wo spread operator hai


// function abcd(a,b,c, ...val) {
//     console.log(a,b,c, val);
    
// }
// abcd(1,2,3,4,5,6);


//***************Return******************** */


// return ki value ko store nai karyega to wapas return ho jayegi.

// isliye use val me store karaye console log mai dekhaaye hai humne hai.


// function abc() {
    
//     return 12;
// }

// let val = abc();
//  console.log(val);



// *******************PURE VS IMPURE*************************

//    let a =12;

//    function abcd() {
//     console.log("hehehe");
    
//    }

//    abcd();          pure

//  aisa function jo ki baahar ki value ko naa badle wo hai pure function.

//   aisa function jo ki baahar ki value ko  badle wo hai impure function.

//  function hui(){
//     a++;                impure
//  }

// *************************** Closures *********************

//   closures  ->  ek fnc jo return kare ek aur function aur return hone waala function humesha youse karega parent fnc ka koi variable.

// is called closures function

// function abcd(){
//     let a =12;
    
    
//     return function(){
//         console.log("a");
//     }
// }  

// abcd();


// call kaise karega ye

// ******************************** lexical Scoping Function ******************************

// lexical Scoping function

// bo usi jagah axix karega jaha tak uska function ho ga.

 // function abcd() {      ye usi jagah tak axis karega jaha tak uske variable ho ga
//     let a =12;

//    function ghij(){
//     let b = 14;
//    } 

//    function jklm(){
//     let c = 14;
//    } 
    
   
// }  

// ********************* Hoisting *****************************

// call karne se pehle hi chal ta hai function

// abcd();

// function abcd() {
//     console.log("hay");
    
// }


// Pass a function into another function & execute it inside.


// ************************** Function practise ************************

 // q1: What's the difference between function declartion & expression in yerms of hoisting ?



 