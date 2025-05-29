"use strict";
/* DO NOT MODIFY EXCEPT WHERE ALLOWED */
module.exports = compare; // DO NOT MODIFY - USED FOR TESTING

function compare( word, guess ) {  // DO NOT MODIFY THIS LINE

/* YOU MAY MODIFY THE LINES BELOW */
    if (!word.length || !guess.length) return 0; // if either one is empty return 0

    const wordArr = word.toLowerCase().split('').sort();
    const guessArr = guess.toLowerCase().split('').sort();
    const used = Array(guessArr.length).fill(false);
    let matchCount = 0;

    for (let w of wordArr) {
        for (let j = 0; j < guessArr.length; j++) {
            if (w === guessArr[j] && !used[j]) {
                matchCount++;
                used[j] = true; // mark as used
                break;
            }
        }
    }
    return matchCount;
}
