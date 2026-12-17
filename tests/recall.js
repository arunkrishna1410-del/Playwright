//Replace all vowels in a string with *.
let value = "TomorrOw";

let result = "";

for(let i=0; i<value.length; i++){
    if('aeiouAEIOU'.includes(value[i])){
        result = result+"*"
    }else{
        result=result+value[i]
    }
}
console.log(result)