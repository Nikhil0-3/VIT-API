// Test data examples from the question paper

const testCases = [
    {
        name: "Example A",
        input: {
            "data": ["a", "1", "334", "4", "R", "$"]
        },
        expected: {
            "odd_numbers": ["1"],
            "even_numbers": ["334", "4"],
            "alphabets": ["A", "R"],
            "special_characters": ["$"],
            "sum": "339",
            "concat_string": "Ra"
        }
    },
    {
        name: "Example B",
        input: {
            "data": ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]
        },
        expected: {
            "odd_numbers": ["5"],
            "even_numbers": ["2", "4", "92"],
            "alphabets": ["A", "Y", "B"],
            "special_characters": ["&", "-", "*"],
            "sum": "103",
            "concat_string": "ByA"
        }
    },
    {
        name: "Example C",
        input: {
            "data": ["A", "ABcD", "DOE"]
        },
        expected: {
            "odd_numbers": [],
            "even_numbers": [],
            "alphabets": ["A", "ABCD", "DOE"],
            "special_characters": [],
            "sum": "0",
            "concat_string": "EoDdCbAa"
        }
    }
];

module.exports = testCases;
