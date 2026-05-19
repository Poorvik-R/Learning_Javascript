// let car = {
//     brand:'Tata',
//     model:'punch ev',
//     price:'8.8 lacs',
//     engine : {
//         cap : 'v12',
//         type : 'Petrol',
//         cyl : '12'
//     } 
// };

// for(key in car.engine){
//     console.log(key,car.engine[key]);
// }

// let sub = function(a,b){
//     return a-b;
// }

// console.log(sub(6,2));

// let greet = function(name){
//     return `hi ${name} `;
// }


// let newgreet = (name) => {
//     return `hi ${name}`
// }

// let advance_greet = (name) =>  `hi ${name}`




// console.log(greet('poorvik'));

// console.log(newgreet('giddi'));

// console.log(advance_greet('kholi'));

let check_add = (num1,num2) => {
    if (num1 < 0 || num2<0){
        return 'Please enter positive values';
    }
    return num1+num2;
}



