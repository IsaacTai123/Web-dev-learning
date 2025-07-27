export function compareLetters(word1, word2) {
  const w1 = [...word1.toLowerCase()];
  const w2 = [...word2.toLowerCase()];

  const countLetter = (arr) => {
    const map = {};
    for (const char of arr) {
      map[char] = (map[char] || 0) + 1;
    }
    return map;
  }

  const w1Map = countLetter(w1);
  const w2Map = countLetter(w2);

  let totalMatches = 0;

  for (const char in w1Map) {
    if (w2Map[char]) {
      totalMatches += Math.min(w1Map[char], w2Map[char]);
    }
  }

  return totalMatches;
}
