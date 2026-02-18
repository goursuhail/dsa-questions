const s = "()[]{}"

// Output: true
function validParenthesis(str) {
    const stack = [];
    const openParenthesis = '({[';
    const closedParenthesis = ']})';
    const matchedParenthesis = {
        '}': '{', ')': '(', ']': '['
    }
    for (let i=0; i<str.length; i++) {
        if (openParenthesis.includes(str[i])) {
            stack.push(str[i]);
        } else if (closedParenthesis.includes(str[i])) {
            if (!stack.length || stack.pop() !== matchedParenthesis[str[i]]) {
                return false
            }
        }
    }
    return stack.length === 0;
}
console.log(validParenthesis(s))

