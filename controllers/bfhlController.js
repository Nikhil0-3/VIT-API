const { 
    separateData, 
    calculateSum, 
    createConcatString 
} = require('../utils/dataProcessor');

const processData = async (req, res) => {
    try {
        // Validate request body
        if (!req.body || !req.body.data || !Array.isArray(req.body.data)) {
            return res.status(400).json({
                is_success: false,
                message: 'Invalid input. Expected an array in "data" field.'
            });
        }

        const { data } = req.body;

        // Process the data
        const {
            oddNumbers,
            evenNumbers,
            alphabets,
            specialCharacters,
            numbers
        } = separateData(data);

        // Calculate sum
        const sum = calculateSum(numbers);

        // Create concatenated string
        const concatString = createConcatString(alphabets);

        // Response
        const response = {
            is_success: true,
            user_id: process.env.USER_ID || "john_doe_17091999",
            email: process.env.EMAIL || "john@xyz.com",
            roll_number: process.env.ROLL_NUMBER || "ABCD123",
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets.map(char => char.toUpperCase()),
            special_characters: specialCharacters,
            sum: sum.toString(),
            concat_string: concatString
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing data:', error);
        res.status(500).json({
            is_success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = {
    processData
};
