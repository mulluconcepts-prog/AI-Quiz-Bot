export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  explanation: string;
}

const generateMockQuestions = (difficulty: Difficulty, count: number): Question[] => {
  return Array.from({ length: count }, (_, i) => {
    const id = i + 1;
    if (difficulty === "Easy") {
      const easyPool = [
        { text: "What is the correct file extension for Python files?", options: [".pyth", ".pt", ".py", ".pe"], correct: 2, exp: "Python source code is saved in files with the .py extension." },
        { text: "Which function outputs text to the console?", options: ["console.log()", "print()", "echo()", "write()"], correct: 1, exp: "The print() function sends the specified message to the screen." },
        { text: "How do you create a variable x with value 5?", options: ["x = 5", "x == 5", "int x = 5", "var x = 5"], correct: 0, exp: "In Python, variables are created by assignment." },
        { text: "Which is a valid variable name?", options: ["2myvar", "my-var", "my_var", "my var"], correct: 2, exp: "Variable names can contain letters, numbers, and underscores but cannot start with a number." },
        { text: "What is the output of print(2 + 2)?", options: ["22", "4", "2 + 2", "Error"], correct: 1, exp: "Python performs arithmetic operations within print statements." },
        { text: "Which keyword defines a function?", options: ["function", "def", "func", "define"], correct: 1, exp: "The 'def' keyword is used to start a function definition." },
        { text: "How do you start a comment in Python?", options: ["//", "/*", "#", "--"], correct: 2, exp: "The '#' symbol starts a single-line comment." },
        { text: "Which data type is 'Hello'?", options: ["int", "float", "str", "bool"], correct: 2, exp: "Text wrapped in quotes is a string (str)." },
        { text: "Which collection is surrounded by []?", options: ["List", "Tuple", "Set", "Dictionary"], correct: 0, exp: "Lists use square brackets." },
        { text: "What is 10 / 2 in Python?", options: ["5", "5.0", "2", "10"], correct: 1, exp: "In Python 3, division returns a float." }
      ];
      const template = easyPool[i % easyPool.length];
      return { id, text: `${template.text} (${id})`, options: template.options, correctAnswer: template.correct, explanation: template.exp };
    } else if (difficulty === "Medium") {
      const mediumPool = [
        { text: "Which method adds an item to the end of a list?", options: ["add()", "insert()", "append()", "extend()"], correct: 2, exp: "The append() method adds a single item to the end of a list." },
        { text: "What is the result of 3 ** 2?", options: ["6", "9", "5", "8"], correct: 1, exp: "** is the exponentiation operator." },
        { text: "How do you check the length of a string 's'?", options: ["s.length()", "len(s)", "size(s)", "count(s)"], correct: 1, exp: "The len() function returns the number of items in an object." },
        { text: "Which collection is unordered and unindexed?", options: ["List", "Tuple", "Set", "Dictionary"], correct: 2, exp: "Sets are unordered and do not support indexing." },
        { text: "What does range(5) produce?", options: ["1,2,3,4,5", "0,1,2,3,4", "0,1,2,3,4,5", "1,2,3,4"], correct: 1, exp: "range(n) generates numbers from 0 up to (but not including) n." },
        { text: "How do you handle exceptions in Python?", options: ["try/catch", "try/except", "do/while", "if/else"], correct: 1, exp: "Python uses try/except blocks for error handling." },
        { text: "What is a dictionary key requirements?", options: ["Must be unique", "Must be a string", "Must be a list", "No requirements"], correct: 0, exp: "Keys in a dictionary must be unique and hashable." },
        { text: "Which keyword is used for 'else if'?", options: ["elseif", "elsif", "elif", "else if"], correct: 2, exp: "Python uses 'elif' as a shorthand for 'else if'." },
        { text: "What is the result of 'abc' * 3?", options: ["abcabcabc", "abc3", "Error", "a3b3c3"], correct: 0, exp: "The multiplication operator repeats strings." },
        { text: "How do you import a module 'math'?", options: ["include math", "import math", "using math", "require math"], correct: 1, exp: "The 'import' keyword is used to bring in modules." }
      ];
      const template = mediumPool[i % mediumPool.length];
      return { id, text: `${template.text} (${id})`, options: template.options, correctAnswer: template.correct, explanation: template.exp };
    } else {
      const hardPool = [
        { text: "What is the Global Interpreter Lock (GIL)?", options: ["A memory lock", "A mutex for bytecode", "A network protocol", "A file system"], correct: 1, exp: "The GIL prevents multiple native threads from executing Python bytecodes at once." },
        { text: "What is a decorator?", options: ["A design pattern", "A function wrapper", "A class attribute", "A UI component"], correct: 1, exp: "Decorators wrap functions to modify their behavior." },
        { text: "What does __init__ do in a class?", options: ["Deletes an object", "Initializes an object", "Calls a method", "Inherits a class"], correct: 1, exp: "__init__ is the constructor method for a class." },
        { text: "What is list comprehension?", options: ["A way to read lists", "A concise syntax to create lists", "A method to sort lists", "A list documentation style"], correct: 1, exp: "List comprehensions provide a concise way to create lists based on existing sequences." },
        { text: "What is the purpose of 'yield'?", options: ["To return a value and stop", "To create a generator", "To wait for input", "To skip an iteration"], correct: 1, exp: "The 'yield' statement suspends function execution and sends a value back to the caller, turning the function into a generator." },
        { text: "What is 'self' in Python classes?", options: ["A global variable", "The class instance", "A keyword like 'this'", "A static method"], correct: 1, exp: "Self represents the instance of the class." },
        { text: "What is a lambda function?", options: ["A large function", "An anonymous function", "A recursive function", "A main function"], correct: 1, exp: "Lambdas are small, anonymous one-line functions." },
        { text: "What is the difference between is and ==?", options: ["No difference", "is checks identity, == checks value", "== checks identity, is checks value", "is is faster"], correct: 1, exp: "'is' checks if two variables point to the same object, '==' checks if values are equal." },
        { text: "What is a tuple?", options: ["Mutable list", "Immutable list", "A function", "A dictionary"], correct: 1, exp: "Tuples are immutable sequences." },
        { text: "What does the 'with' statement do?", options: ["Loops over items", "Manages resources/context", "Defines a class", "Prints multiple items"], correct: 1, exp: "The 'with' statement is used for context management (e.g., closing files automatically)." }
      ];
      const template = hardPool[i % hardPool.length];
      return { id, text: `${template.text} (${id})`, options: template.options, correctAnswer: template.correct, explanation: template.exp };
    }
  });
};

export const MOCK_QUESTIONS: Record<Difficulty, Question[]> = {
  Easy: generateMockQuestions("Easy", 50),
  Medium: generateMockQuestions("Medium", 50),
  Hard: generateMockQuestions("Hard", 50)
};
