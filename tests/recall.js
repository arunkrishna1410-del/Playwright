let name = "arunjayapriyasanjay";

let duplicate = new Set();

for(let i =0; i<name.length; i++){
    for(let j=i+1; j<name.length; j++){
        if(name.charAt(i)===name.charAt(j)){
            duplicate.add(name.charAt(i))
        }
    }
}

duplicate.forEach(char=>console.log(char))