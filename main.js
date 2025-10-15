const arithmetic=require('./a');//the.and /denotes thecurrent directries
const fs=require('fs');

const a=10;
const b=5;
const sum=arithmetic.add(a,b);
const difference=arithmetic.subtract(a,b);
const product=arithmetic.multiply(a,b);
const quotient=arithmetic.divide(a,b);

console.log(`Sum:${sum}`);
console.log(`Differenece:${difference}`);
console.log(`Product:${product}`);
console.log(`Quotient:${quotient}`);

const results=`
Sum:${sum}
Differenece:${difference}
Product:${product}
Quotient:${quotient}
`;
fs.writeFile('results.txt',results, (err) =>{
if(err){
console.log('Error writing the file',err);
} else{
console.log('result written to results.txt:');
}
});
fs.readFile('results.txt','utf-8',(err,data) =>{
    if(err){
    console.log('Error reading the file',err);
    } else{
    console.log('Content of results.txt:');
    }
});
