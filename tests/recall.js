let value = "autom!@##$asdfas!@#$"

let char = value.replace(/[^a-zA-Z0-9]/gi,'')
let num = value.replace(/[a-zA-Z0-9]/gi,'')

console.log(char+num)