const text = "I see a beautiful moon in the sky, and it feels soothing.";

// output - 5

function countVowelPairInText(str) {
    const regex = /[aeiou]{2}/gi;
    const matches = text.match(regex)
    return matches.length
}
console.log(countVowelPairInText(text))