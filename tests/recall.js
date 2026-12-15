let input = "autom!@##$asdfas!@#$"

let first = input.replace(/[^a-zA-Z0-9]/gi,'')
let second= input.replace(/[a-zA-Z0-9]/gi,'')

console.log(first+second)
