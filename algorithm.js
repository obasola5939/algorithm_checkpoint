function simpleSentenceAnalyzer(sentence) {
    // Three counter variables
    let lengthCount = 0;
    let wordCount = 0;
    let vowelCount = 0;
    let inWord = false;
    
    // Process each character separately
    for (let i = 0; i < sentence.length; i++) {
        const char = sentence[i];
        
        // Count character
        lengthCount++;
        
        // Count vowels
        if ('aeiouAEIOU'.includes(char)) {
            vowelCount++;
        }
        
        // Handle word counting
        if (char === ' ') {
            if (inWord) inWord = false;
        } else if (char === '.') {
            if (inWord) inWord = false;
        } else {
            if (!inWord) {
                inWord = true;
                wordCount++;
            }
        }
    }
    
    return { lengthCount, wordCount, vowelCount };
}

// Usage examples
const result1 = simpleSentenceAnalyzer("Hello world.");
console.log("'Hello world.':", result1);

const result2 = simpleSentenceAnalyzer("I love programming.");
console.log("'I love programming.':", result2);
