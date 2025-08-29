/**
 * Separates input data into different categories
 * @param {Array} data - Input array
 * @returns {Object} Separated data
 */
const separateData = (data) => {
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    const numbers = [];

    data.forEach(item => {
        const str = String(item).trim();
        
        if (str === '') return;

        // Check if it's a number
        if (!isNaN(str) && !isNaN(parseFloat(str)) && isFinite(str)) {
            const num = parseInt(str);
            numbers.push(num);
            
            if (num % 2 === 0) {
                evenNumbers.push(str);
            } else {
                oddNumbers.push(str);
            }
        }
        // Check if it's alphabetic (single or multiple characters)
        else if (/^[a-zA-Z]+$/.test(str)) {
            alphabets.push(str);
        }
        // Everything else is special character
        else {
            specialCharacters.push(str);
        }
    });

    return {
        oddNumbers,
        evenNumbers,
        alphabets,
        specialCharacters,
        numbers
    };
};

/**
 * Calculates sum of numbers
 * @param {Array} numbers - Array of numbers
 * @returns {number} Sum
 */
const calculateSum = (numbers) => {
    return numbers.reduce((sum, num) => sum + num, 0);
};

/**
 * Creates concatenated string from alphabets in reverse order with alternating caps
 * @param {Array} alphabets - Array of alphabetic strings
 * @returns {string} Concatenated string
 */
const createConcatString = (alphabets) => {
    // Extract all individual characters
    let allChars = [];
    
    alphabets.forEach(str => {
        for (let char of str) {
            allChars.push(char.toLowerCase());
        }
    });

    // Reverse the array
    allChars.reverse();

    // Apply alternating caps
    let result = '';
    allChars.forEach((char, index) => {
        if (index % 2 === 0) {
            result += char.toLowerCase();
        } else {
            result += char.toUpperCase();
        }
    });

    return result;
};

module.exports = {
    separateData,
    calculateSum,
    createConcatString
};
