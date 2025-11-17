function removeChars(text, charsToRemove){
    return text.split('').filter(ch => !charsToRemove.includes(ch)).join('')
}
const text = prompt('Enter line:')
const charsEnter = prompt('Enter chars to remove:')
alert('Result: ' + removeChars(text, charsEnter.split('')))
