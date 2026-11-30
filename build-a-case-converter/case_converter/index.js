function getLowerCase(str){
    return str.toLowerCase()
}

function getSentenceCase(str){
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

function getProperCase(str){
    let sentence = ""
    words = str.split(" ").map(word => word.charAt(0).toUpperCase()+word.slice(1).toLowerCase())
    for( word of words){
        sentence += word + " "
    }

    return sentence.trimEnd()

}

console.log(getProperCase('jed is gOOD'))
