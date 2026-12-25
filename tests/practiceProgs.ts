


export function findLongestSubstring(text:string):string{

let longestsubstring = '';
let currentsubstring = '';

for(let t of text){
if(currentsubstring.includes(t)){

    currentsubstring = currentsubstring.slice(currentsubstring.indexOf(t)+1);
    }
    currentsubstring = currentsubstring+t;

    if(currentsubstring.length>longestsubstring.length){
        longestsubstring = currentsubstring;
    }


}


return longestsubstring;
}

export function isPrime(num:number){

    for(let j=1;j<num;j++){
    let prime = true;

    for(let i=2;i<=j/2;i++){

        if(j%i==0){
            prime=false;
            break;
        }

   }
   if(prime){
    console.log( `${j} is a primeNumber`)
   }
   else{
   console.log( `${j} is not a primeNumber`)
   }
}
}
console.log(isPrime(100))

//console.log(findLongestSubstring("abcccbaaaddefjlk"))