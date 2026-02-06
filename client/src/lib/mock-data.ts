export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  explanation: string;
}

export const MOCK_QUESTIONS: Record<Difficulty, Question[]> = {
  Easy: [
    {
      id: 1,
      text: "What is the correct file extension for Python files?",
      options: [".pyth", ".pt", ".py", ".pe"],
      correctAnswer: 2,
      explanation: "Python source code is saved in files with the .py extension."
    },
    {
      id: 2,
      text: "Which function is used to output text to the console in Python?",
      options: ["console.log()", "print()", "echo()", "write()"],
      correctAnswer: 1,
      explanation: "The print() function sends the specified message to the screen or other standard output device."
    },
    {
      id: 3,
      text: "How do you create a variable with the numeric value 5?",
      options: ["x = 5", "x == 5", "int x = 5", "variable x = 5"],
      correctAnswer: 0,
      explanation: "In Python, variables are created the moment you assign a value to them, like x = 5."
    },
    {
      id: 4,
      text: "Which of the following is NOT a valid variable name?",
      options: ["my_var", "_myvar", "2myvar", "myVar2"],
      correctAnswer: 2,
      explanation: "Variable names cannot start with a number."
    },
    {
      id: 5,
      text: "What data type is the object below?\nL = [1, 23, 'hello', 1]",
      options: ["List", "Dictionary", "Tuple", "Array"],
      correctAnswer: 0,
      explanation: "Lists are created using square brackets []."
    }
  ],
  Medium: [
    {
      id: 1,
      text: "Which collection is ordered, changeable, and allows duplicate members?",
      options: ["Set", "Dictionary", "Tuple", "List"],
      correctAnswer: 3,
      explanation: "Lists are ordered, mutable (changeable), and allow duplicate values."
    },
    {
      id: 2,
      text: "What does the 'break' keyword do?",
      options: ["Stops the loop", "Skips the current iteration", "Exits the program", "Defines a function"],
      correctAnswer: 0,
      explanation: "The break statement allows you to exit a loop when an external condition is triggered."
    },
    {
      id: 3,
      text: "How do you start a for loop in Python?",
      options: ["for x in y:", "for each x in y:", "loop x in y:", "for (x in y)"],
      correctAnswer: 0,
      explanation: "Python uses 'for item in sequence:' syntax for iteration."
    },
    {
      id: 4,
      text: "Which method removes whitespace from the beginning and end of a string?",
      options: ["trim()", "strip()", "clean()", "cut()"],
      correctAnswer: 1,
      explanation: "The strip() method removes any whitespace from the beginning or the end."
    },
    {
      id: 5,
      text: "What is the correct syntax to create a function?",
      options: ["function myFunc():", "def myFunc():", "create myFunc():", "func myFunc():"],
      correctAnswer: 1,
      explanation: "Functions in Python are defined using the 'def' keyword."
    }
  ],
  Hard: [
    {
      id: 1,
      text: "What is a decorator in Python?",
      options: [
        "A function that modifies the behavior of another function",
        "A class for styling UI",
        "A method to decorate strings",
        "A variable type"
      ],
      correctAnswer: 0,
      explanation: "Decorators allow you to wrap another function in order to extend the behavior of the wrapped function, without permanently modifying it."
    },
    {
      id: 2,
      text: "What is the difference between __str__ and __repr__?",
      options: [
        "__str__ is for developers, __repr__ is for users",
        "__str__ is for end-users, __repr__ is for developers",
        "They are the same",
        "__repr__ is deprecated"
      ],
      correctAnswer: 1,
      explanation: "__str__ is intended to be readable for the end user, while __repr__ is unambiguous and helpful for debugging/developers."
    },
    {
      id: 3,
      text: "What is the Global Interpreter Lock (GIL)?",
      options: [
        "A mutex that protects access to Python objects",
        "A security feature",
        "A database lock",
        "A threading library"
      ],
      correctAnswer: 0,
      explanation: "The GIL is a mutex that prevents multiple native threads from executing Python bytecodes at once."
    },
    {
      id: 4,
      text: "What does the *args and **kwargs syntax allow?",
      options: [
        "Only fixed arguments",
        "Variable number of arguments and keyword arguments",
        "Pointer arithmetic",
        "Nothing, it is syntax error"
      ],
      correctAnswer: 1,
      explanation: "*args allows passing a variable number of non-keyword arguments, **kwargs allows variable keyword arguments."
    },
    {
      id: 5,
      text: "What is a generator?",
      options: [
        "A function that returns an iterator using 'yield'",
        "A tool to create files",
        "A class constructor",
        "A type of list comprehension"
      ],
      correctAnswer: 0,
      explanation: "Generators are functions that return an iterator that produces a sequence of values when iterated over, using the yield statement."
    }
  ]
};
