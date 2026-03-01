const PROBLEM_DB = 
{
  "variables": [
    {
      "id": "var-1",
      "icon": "\ud83d\udccb",
      "title": "Store and print your own details",
      "difficulty": "easy",
      "topic": "Variables & Data Types",
      "description": "Create variables to store your own details and print them out.\n\n**Requirements:**\n- Create a variable `name` storing your name as a string\n- Create a variable `age` storing your age as an integer  \n- Create a variable `cgpa` storing your CGPA as a float (e.g. 8.5)\n- Create a variable `passed` storing True or False as a boolean\n- Print all four variables with a descriptive label\n\n**Example Output:**\n```\nName: Priya\nAge: 20\nCGPA: 8.5\nPassed: True\n```",
      "constraints": [
        "Use correct data types for each variable",
        "Print all 4 values",
        "Each print should have a label"
      ],
      "examples": [
        {
          "input": "No input needed",
          "output": "Name: Priya\\nAge: 20\\nCGPA: 8.5\\nPassed: True"
        }
      ],
      "starter": {
        "python": "name = \"\"\nage = 0\ncgpa = 0.0\npassed = False\n\n# Print your details below\n",
        "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"\";\n    int age = 0;\n    float cgpa = 0.0;\n    bool passed = false;\n    \n    // Print your details below\n    \n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        String name = \"\";\n        int age = 0;\n        float cgpa = 0.0f;\n        boolean passed = false;\n        \n        // Print your details below\n    }\n}",
        "c": "#include <stdio.h>\n\nint main() {\n    char name[] = \"\";\n    int age = 0;\n    float cgpa = 0.0;\n    int passed = 0; // 0=false, 1=true\n    \n    // Print your details below\n    \n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "All 4 variables declared and printed",
          "hint": "Make sure you print all 4 values with labels"
        }
      ],
      "solution": {
        "python": "name = \"Priya\"\nage = 20\ncgpa = 8.5\npassed = True\n\nprint(\"Name:\", name)\nprint(\"Age:\", age)\nprint(\"CGPA:\", cgpa)\nprint(\"Passed:\", passed)"
      }
    },
    {
      "id": "var-2",
      "icon": "\u2795",
      "title": "Simple calculator \u2014 two numbers",
      "difficulty": "easy",
      "topic": "Variables & Data Types",
      "description": "Store two integers and perform all basic arithmetic operations.\n\n**Requirements:**\n- Store two integers `a = 10` and `b = 3`\n- Print their sum, difference, product\n- Print integer division and float division separately\n\n**Example Output:**\n```\nSum: 13\nDifference: 7\nProduct: 30\nInteger Division: 3\nFloat Division: 3.3333333333333335\n```",
      "constraints": [
        "a = 10, b = 3",
        "Show all 5 operations",
        "Integer division and float division must be separate"
      ],
      "examples": [
        {
          "input": "a=10, b=3",
          "output": "Sum: 13\\nDifference: 7\\nProduct: 30\\nInteger Division: 3\\nFloat Division: 3.333..."
        }
      ],
      "starter": {
        "python": "a = 10\nb = 3\n\n# Calculate and print sum, difference, product,\n# integer division, and float division\n",
        "cpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10, b = 3;\n    \n    // Calculate and print all operations\n    \n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int a = 10, b = 3;\n        \n        // Calculate and print all operations\n    }\n}",
        "c": "#include <stdio.h>\n\nint main() {\n    int a = 10, b = 3;\n    \n    // Calculate and print all operations\n    \n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Sum = 13",
          "hint": "Use + operator"
        },
        {
          "desc": "Float division \u2260 integer division",
          "hint": "Cast to float before dividing"
        }
      ],
      "solution": {
        "python": "a = 10\nb = 3\nprint(\"Sum:\", a + b)\nprint(\"Difference:\", a - b)\nprint(\"Product:\", a * b)\nprint(\"Integer Division:\", a // b)\nprint(\"Float Division:\", a / b)"
      }
    },
    {
      "id": "var-3",
      "icon": "\ud83d\udd04",
      "title": "Swap two variables",
      "difficulty": "easy",
      "topic": "Variables & Data Types",
      "description": "Swap the values of two variables.\n\n**Requirements:**\n- Start with `a = 5` and `b = 10`\n- After swap: a should be 10, b should be 5\n- In Python: do it WITHOUT a third variable (use tuple unpacking)\n- In C/C++/Java: use a third variable `temp`\n\n**Example Output:**\n```\nBefore: a=5, b=10\nAfter: a=10, b=5\n```",
      "constraints": [
        "Python: no third variable allowed",
        "C/C++/Java: use temp variable",
        "Print before and after"
      ],
      "examples": [
        {
          "input": "a=5, b=10",
          "output": "Before: a=5, b=10\\nAfter: a=10, b=5"
        }
      ],
      "starter": {
        "python": "a = 5\nb = 10\n\nprint(\"Before: a=\" + str(a) + \", b=\" + str(b))\n\n# Swap WITHOUT a third variable\n# Hint: a, b = ?, ?\n\nprint(\"After: a=\" + str(a) + \", b=\" + str(b))\n",
        "cpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5, b = 10;\n    cout << \"Before: a=\" << a << \", b=\" << b << endl;\n    \n    // Swap using a temp variable\n    int temp;\n    // your code here\n    \n    cout << \"After: a=\" << a << \", b=\" << b << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int a = 5, b = 10;\n        System.out.println(\"Before: a=\" + a + \", b=\" + b);\n        \n        // Swap using a temp variable\n        int temp;\n        // your code here\n        \n        System.out.println(\"After: a=\" + a + \", b=\" + b);\n    }\n}",
        "c": "#include <stdio.h>\n\nint main() {\n    int a = 5, b = 10;\n    printf(\"Before: a=%d, b=%d\\n\", a, b);\n    \n    // Swap using a temp variable\n    int temp;\n    // your code here\n    \n    printf(\"After: a=%d, b=%d\\n\", a, b);\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "a = 10 after swap",
          "hint": "Assign b's original value to a"
        },
        {
          "desc": "b = 5 after swap",
          "hint": "Assign a's original value to b"
        }
      ],
      "solution": {
        "python": "a = 5\nb = 10\nprint(\"Before: a=\" + str(a) + \", b=\" + str(b))\na, b = b, a\nprint(\"After: a=\" + str(a) + \", b=\" + str(b))"
      }
    },
    {
      "id": "var-4",
      "icon": "\ud83e\uddee",
      "title": "Type conversion chain",
      "difficulty": "medium",
      "topic": "Variables & Data Types",
      "description": "Practice type conversion step by step.\n\n**Requirements:**\n- Start with the string `\"42.7\"`\n- Convert it to float and print with its type\n- Multiply the float by 2 and print with its type  \n- Convert the result to int and print with its type\n\n**Example Output:**\n```\nStep 1 - float: 42.7 <class 'float'>\nStep 2 - after *2: 85.4 <class 'float'>\nStep 3 - int: 85 <class 'int'>\n```",
      "constraints": [
        "Start with string '42.7'",
        "Show type at each step using type()",
        "int() truncates, does not round"
      ],
      "examples": [
        {
          "input": "string = \"42.7\"",
          "output": "Step 1 - float: 42.7\\nStep 2 - after *2: 85.4\\nStep 3 - int: 85"
        }
      ],
      "starter": {
        "python": "s = \"42.7\"\n\n# Step 1: convert to float\n\n# Step 2: multiply by 2\n\n# Step 3: convert to int\n",
        "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s = \"42.7\";\n    // Step 1: convert string to float using stof()\n    float f = stof(s);\n    cout << \"Step 1 - float: \" << f << endl;\n    // Step 2: multiply by 2\n    \n    // Step 3: convert to int\n    \n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        String s = \"42.7\";\n        // Step 1: convert to float\n        float f = Float.parseFloat(s);\n        System.out.println(\"Step 1 - float: \" + f);\n        // Step 2: multiply by 2\n        \n        // Step 3: convert to int\n    }\n}",
        "c": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    char s[] = \"42.7\";\n    // Step 1: convert using atof()\n    float f = atof(s);\n    printf(\"Step 1 - float: %.1f\\n\", f);\n    // Step 2 & 3 below\n    \n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Float = 42.7",
          "hint": "Use float() in Python"
        },
        {
          "desc": "After *2 = 85.4",
          "hint": "Multiply float by 2"
        },
        {
          "desc": "Int = 85 (truncated)",
          "hint": "int() truncates the decimal part"
        }
      ],
      "solution": {
        "python": "s = \"42.7\"\nf = float(s)\nprint(\"Step 1 - float:\", f, type(f))\nresult = f * 2\nprint(\"Step 2 - after *2:\", result, type(result))\nfinal = int(result)\nprint(\"Step 3 - int:\", final, type(final))"
      }
    },
    {
      "id": "var-5",
      "icon": "\ud83d\udd0d",
      "title": "Identify the bug",
      "difficulty": "medium",
      "topic": "Variables & Data Types",
      "description": "Debug a type error in the following code:\n\n```python\nage = \"20\"\nresult = age + 5\nprint(result)\n```\n\n**This code crashes!** Your task:\n1. Understand WHY it crashes (type mismatch)\n2. Fix it so it prints `25`\n3. Print a message explaining what was wrong\n\n**Expected Output:**\n```\nBug: Cannot add string and int directly\nFixed result: 25\n```",
      "constraints": [
        "Must explain the bug in a print statement",
        "Fixed result must be 25",
        "Convert string to int before adding"
      ],
      "examples": [
        {
          "input": "age = \"20\"",
          "output": "Bug: Cannot add string and int directly\\nFixed result: 25"
        }
      ],
      "starter": {
        "python": "age = \"20\"\n\n# This crashes:\n# result = age + 5\n\n# Step 1: Print what the bug is\n\n# Step 2: Fix it and print the result\n",
        "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string age = \"20\";\n    // Convert and add\n    int ageInt = stoi(age);\n    int result = ageInt + 5;\n    cout << \"Fixed result: \" << result << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        String age = \"20\";\n        // Convert and add\n        int ageInt = Integer.parseInt(age);\n        int result = ageInt + 5;\n        System.out.println(\"Fixed result: \" + result);\n    }\n}",
        "c": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    char age[] = \"20\";\n    int ageInt = atoi(age);\n    int result = ageInt + 5;\n    printf(\"Fixed result: %d\\n\", result);\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Output contains 'Bug' explanation",
          "hint": "Print a message about the type error"
        },
        {
          "desc": "Fixed result = 25",
          "hint": "Convert age to int first, then add 5"
        }
      ],
      "solution": {
        "python": "age = \"20\"\nprint(\"Bug: Cannot add string and int directly\")\nresult = int(age) + 5\nprint(\"Fixed result:\", result)"
      }
    }
  ],
  "conditionals": [
    {
      "id": "cond-1",
      "icon": "\ud83c\udf82",
      "title": "Voter eligibility checker",
      "difficulty": "easy",
      "topic": "Conditionals",
      "description": "Check if a person is eligible to vote.\n\n**Requirements:**\n- Take `age = 20` (hardcoded for now)\n- If age >= 18: print \"Eligible to vote\"\n- Else: print \"Not eligible yet\"\n\n**Example Output (age=20):**\n```\nEligible to vote\n```\n**Example Output (age=15):**\n```\nNot eligible yet\n```",
      "constraints": [
        "Use if-else",
        "Threshold is exactly 18"
      ],
      "examples": [
        {
          "input": "age = 20",
          "output": "Eligible to vote"
        },
        {
          "input": "age = 15",
          "output": "Not eligible yet"
        }
      ],
      "starter": {
        "python": "age = 20\n\n# Write your if-else here\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int age = 20;\n    // Write your if-else here\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int age = 20;\n        // Write your if-else here\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int age = 20;\n    // Write your if-else here\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "age=20 \u2192 Eligible to vote",
          "hint": "20 >= 18 is true"
        },
        {
          "desc": "age=15 \u2192 Not eligible yet",
          "hint": "15 < 18, so else runs"
        }
      ],
      "solution": {
        "python": "age = 20\nif age >= 18:\n    print(\"Eligible to vote\")\nelse:\n    print(\"Not eligible yet\")"
      }
    },
    {
      "id": "cond-2",
      "icon": "\ud83d\udcca",
      "title": "Grade calculator",
      "difficulty": "easy",
      "topic": "Conditionals",
      "description": "Calculate grade based on marks using if-elif-else.\n\n**Grade Scale:**\n- A: marks >= 90\n- B: marks >= 80  \n- C: marks >= 70\n- D: marks >= 60\n- F: below 60\n\n**Example Output (marks=85):**\n```\nGrade: B\n```",
      "constraints": [
        "Use if-elif-else chain",
        "Check from highest to lowest",
        "Marks range: 0-100"
      ],
      "examples": [
        {
          "input": "marks = 85",
          "output": "Grade: B"
        },
        {
          "input": "marks = 55",
          "output": "Grade: F"
        }
      ],
      "starter": {
        "python": "marks = 85\n\n# Use if-elif-else to determine grade\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int marks = 85;\n    // Use if-elif-else to determine grade\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int marks = 85;\n        // Use if-else if chain\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int marks = 85;\n    // Use if-else if chain\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "marks=95 \u2192 Grade: A"
        },
        {
          "desc": "marks=85 \u2192 Grade: B"
        },
        {
          "desc": "marks=55 \u2192 Grade: F"
        }
      ],
      "solution": {
        "python": "marks = 85\nif marks >= 90:\n    print(\"Grade: A\")\nelif marks >= 80:\n    print(\"Grade: B\")\nelif marks >= 70:\n    print(\"Grade: C\")\nelif marks >= 60:\n    print(\"Grade: D\")\nelse:\n    print(\"Grade: F\")"
      }
    },
    {
      "id": "cond-3",
      "icon": "\ud83d\udd22",
      "title": "Positive, negative, or zero",
      "difficulty": "easy",
      "topic": "Conditionals",
      "description": "Classify a number as Positive, Negative, or Zero.\n\n**Example Output (n=5):**\n```\nPositive\n```\n**Example Output (n=-3):**\n```\nNegative\n```\n**Example Output (n=0):**\n```\nZero\n```",
      "constraints": [
        "Handle all 3 cases",
        "Use if-elif-else"
      ],
      "examples": [
        {
          "input": "n = 5",
          "output": "Positive"
        },
        {
          "input": "n = -3",
          "output": "Negative"
        },
        {
          "input": "n = 0",
          "output": "Zero"
        }
      ],
      "starter": {
        "python": "n = 5\n\n# Classify as Positive, Negative, or Zero\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int n = 5;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int n = 5;\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int n = 5;\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "n=5 \u2192 Positive"
        },
        {
          "desc": "n=-3 \u2192 Negative"
        },
        {
          "desc": "n=0 \u2192 Zero"
        }
      ],
      "solution": {
        "python": "n = 5\nif n > 0:\n    print(\"Positive\")\nelif n < 0:\n    print(\"Negative\")\nelse:\n    print(\"Zero\")"
      }
    },
    {
      "id": "cond-4",
      "icon": "\ud83c\udfe6",
      "title": "Loan eligibility \u2014 nested if",
      "difficulty": "medium",
      "topic": "Conditionals",
      "description": "Check loan eligibility using nested conditions.\n\n**All 3 conditions must be true:**\n- age >= 21\n- salary >= 25000\n- credit_score >= 700\n\n**Example Output:**\n```\nLoan Approved \u2713\n```\nor\n```\nLoan Denied \u2014 credit score too low\n```",
      "constraints": [
        "Check each gate separately with nested ifs",
        "Print which condition failed if denied",
        "All 3 must pass for approval"
      ],
      "examples": [
        {
          "input": "age=25, salary=30000, credit=750",
          "output": "Loan Approved \u2713"
        },
        {
          "input": "age=25, salary=30000, credit=650",
          "output": "Loan Denied \u2014 credit score too low"
        }
      ],
      "starter": {
        "python": "age = 25\nsalary = 30000\ncredit_score = 750\n\n# Use nested if to check each condition\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int age = 25, salary = 30000, credit_score = 750;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int age = 25, salary = 30000, creditScore = 750;\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int age = 25, salary = 30000, credit_score = 750;\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "All conditions met \u2192 Approved"
        },
        {
          "desc": "Age < 21 \u2192 Denied with reason"
        },
        {
          "desc": "Credit < 700 \u2192 Denied with reason"
        }
      ],
      "solution": {
        "python": "age = 25\nsalary = 30000\ncredit_score = 750\n\nif age < 21:\n    print(\"Loan Denied \u2014 age requirement not met\")\nelif salary < 25000:\n    print(\"Loan Denied \u2014 salary too low\")\nelif credit_score < 700:\n    print(\"Loan Denied \u2014 credit score too low\")\nelse:\n    print(\"Loan Approved \u2713\")"
      }
    },
    {
      "id": "cond-5",
      "icon": "\ud83d\udcc5",
      "title": "Leap year checker",
      "difficulty": "medium",
      "topic": "Conditionals",
      "description": "Determine if a year is a leap year.\n\n**Rules:**\n- Divisible by 4 \u2192 leap year\n- BUT if divisible by 100 \u2192 NOT a leap year\n- UNLESS also divisible by 400 \u2192 IS a leap year\n\n**Examples:**\n- 2024 \u2192 Leap year (divisible by 4, not by 100)\n- 1900 \u2192 Not a leap year (divisible by 100 but not 400)\n- 2000 \u2192 Leap year (divisible by 400)",
      "constraints": [
        "Use % operator for divisibility",
        "Handle century years correctly",
        "Use and/or logical operators"
      ],
      "examples": [
        {
          "input": "year = 2024",
          "output": "2024 is a Leap Year"
        },
        {
          "input": "year = 1900",
          "output": "1900 is NOT a Leap Year"
        },
        {
          "input": "year = 2000",
          "output": "2000 is a Leap Year"
        }
      ],
      "starter": {
        "python": "year = 2024\n\n# Check leap year conditions\n# Hint: use % 400, % 100, % 4\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int year = 2024;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int year = 2024;\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int year = 2024;\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "2024 \u2192 Leap Year"
        },
        {
          "desc": "1900 \u2192 NOT a Leap Year"
        },
        {
          "desc": "2000 \u2192 Leap Year"
        }
      ],
      "solution": {
        "python": "year = 2024\nif (year % 400 == 0) or (year % 4 == 0 and year % 100 != 0):\n    print(str(year) + \" is a Leap Year\")\nelse:\n    print(str(year) + \" is NOT a Leap Year\")"
      }
    },
    {
      "id": "cond-6",
      "icon": "\ud83d\udd3a",
      "title": "Triangle type classifier",
      "difficulty": "medium",
      "topic": "Conditionals",
      "description": "Given 3 sides, classify the triangle type.\n\n**Types:**\n- Equilateral: all 3 sides equal\n- Isosceles: exactly 2 sides equal\n- Scalene: all 3 sides different\n\n**Example Output:**\n```\nEquilateral triangle\n```",
      "constraints": [
        "Check equilateral first",
        "Then isosceles",
        "Scalene is the default else"
      ],
      "examples": [
        {
          "input": "a=5, b=5, c=5",
          "output": "Equilateral triangle"
        },
        {
          "input": "a=5, b=5, c=3",
          "output": "Isosceles triangle"
        },
        {
          "input": "a=3, b=4, c=5",
          "output": "Scalene triangle"
        }
      ],
      "starter": {
        "python": "a = 5\nb = 5\nc = 5\n\n# Classify the triangle\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 5, b = 5, c = 5;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int a = 5, b = 5, c = 5;\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int a = 5, b = 5, c = 5;\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "(5,5,5) \u2192 Equilateral"
        },
        {
          "desc": "(5,5,3) \u2192 Isosceles"
        },
        {
          "desc": "(3,4,5) \u2192 Scalene"
        }
      ],
      "solution": {
        "python": "a = 5\nb = 5\nc = 5\nif a == b == c:\n    print(\"Equilateral triangle\")\nelif a == b or b == c or a == c:\n    print(\"Isosceles triangle\")\nelse:\n    print(\"Scalene triangle\")"
      }
    }
  ],
  "loops": [
    {
      "id": "loop-1",
      "icon": "1\ufe0f\u20e3",
      "title": "Print numbers 1 to N",
      "difficulty": "easy",
      "topic": "Loops",
      "description": "Print all numbers from 1 to N (inclusive).\n\n**Requirements:**\n- Set `N = 10`\n- Use a for loop with range()\n- Print each number on a new line\n\n**Example Output:**\n```\n1\n2\n3\n...\n10\n```",
      "constraints": [
        "Use range() \u2014 remember it starts at 0",
        "1 to N inclusive means N is included",
        "Try both for loop and while loop versions"
      ],
      "examples": [
        {
          "input": "N = 10",
          "output": "1\\n2\\n3\\n...\\n10"
        }
      ],
      "starter": {
        "python": "N = 10\n\n# Print numbers 1 to N using a for loop\nfor i in range(1, N+1):\n    # your code here\n    pass\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 10;\n    for (int i = 1; i <= N; i++) {\n        // print i\n    }\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int N = 10;\n        for (int i = 1; i <= N; i++) {\n            // print i\n        }\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int N = 10;\n    for (int i = 1; i <= N; i++) {\n        // print i\n    }\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "First number printed = 1"
        },
        {
          "desc": "Last number printed = 10"
        },
        {
          "desc": "Total 10 lines printed"
        }
      ],
      "solution": {
        "python": "N = 10\nfor i in range(1, N+1):\n    print(i)"
      }
    },
    {
      "id": "loop-2",
      "icon": "\u2795",
      "title": "Sum of first N natural numbers",
      "difficulty": "easy",
      "topic": "Loops",
      "description": "Find the sum of all natural numbers from 1 to N.\n\n**Requirements:**\n- Set `N = 100`\n- Use a loop to accumulate the sum\n- Print the final result\n\n**Example Output:**\n```\nSum of first 100 natural numbers: 5050\n```",
      "constraints": [
        "Initialize sum variable to 0 before loop",
        "Add each number to sum inside loop",
        "N = 100"
      ],
      "examples": [
        {
          "input": "N = 100",
          "output": "Sum of first 100 natural numbers: 5050"
        }
      ],
      "starter": {
        "python": "N = 100\ntotal = 0\n\n# Loop and accumulate\nfor i in range(1, N+1):\n    # add i to total\n    pass\n\nprint(\"Sum of first\", N, \"natural numbers:\", total)\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 100, total = 0;\n    for (int i = 1; i <= N; i++) {\n        // add to total\n    }\n    cout << \"Sum: \" << total << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int N = 100, total = 0;\n        for (int i = 1; i <= N; i++) {\n            // add to total\n        }\n        System.out.println(\"Sum: \" + total);\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int N = 100, total = 0;\n    for (int i = 1; i <= N; i++) {\n        // add to total\n    }\n    printf(\"Sum: %d\\n\", total);\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Sum = 5050 for N=100"
        },
        {
          "desc": "total starts at 0"
        }
      ],
      "solution": {
        "python": "N = 100\ntotal = 0\nfor i in range(1, N+1):\n    total += i\nprint(\"Sum of first\", N, \"natural numbers:\", total)"
      }
    },
    {
      "id": "loop-3",
      "icon": "\ud83d\udd22",
      "title": "Print only even numbers from 1 to 20",
      "difficulty": "easy",
      "topic": "Loops",
      "description": "Print only even numbers from 1 to 20 using `continue`.\n\n**Requirements:**\n- Loop through 1 to 20\n- Use `continue` to skip odd numbers\n- Print only the even ones\n\n**Example Output:**\n```\n2\n4\n6\n8\n10\n12\n14\n16\n18\n20\n```",
      "constraints": [
        "Must use continue to skip odds",
        "Loop from 1 to 20",
        "Do not use range(2, 21, 2) \u2014 use continue"
      ],
      "examples": [
        {
          "input": "range 1 to 20",
          "output": "2\\n4\\n6\\n...\\n20"
        }
      ],
      "starter": {
        "python": "for i in range(1, 21):\n    if i % 2 != 0:\n        continue  # skip odd numbers\n    # print even numbers here\n    pass\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 1; i <= 20; i++) {\n        if (i % 2 != 0) continue;\n        // print i\n    }\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 20; i++) {\n            if (i % 2 != 0) continue;\n            // print i\n        }\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    for (int i = 1; i <= 20; i++) {\n        if (i % 2 != 0) continue;\n        // print i\n    }\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Only even numbers printed"
        },
        {
          "desc": "10 numbers total (2,4,...,20)"
        },
        {
          "desc": "Uses continue statement"
        }
      ],
      "solution": {
        "python": "for i in range(1, 21):\n    if i % 2 != 0:\n        continue\n    print(i)"
      }
    },
    {
      "id": "loop-4",
      "icon": "\ud83d\udd0d",
      "title": "Find a specific number in a list",
      "difficulty": "easy",
      "topic": "Loops",
      "description": "Search for a target number in a list using break.\n\n**Requirements:**\n- List: `[3, 7, 1, 9, 4, 6, 8, 2]`\n- Target: `9`\n- If found: print \"Found 9 at position X\"\n- If not found: print \"9 not found in list\"\n- Use break when found, and else on the loop\n\n**Example Output:**\n```\nFound 9 at position 3\n```",
      "constraints": [
        "Use break when found",
        "Use for-else (loop else runs if no break)",
        "Position is 0-indexed"
      ],
      "examples": [
        {
          "input": "nums=[3,7,1,9,4,6,8,2], target=9",
          "output": "Found 9 at position 3"
        }
      ],
      "starter": {
        "python": "nums = [3, 7, 1, 9, 4, 6, 8, 2]\ntarget = 9\n\nfor i in range(len(nums)):\n    if nums[i] == target:\n        print(\"Found\", target, \"at position\", i)\n        break\nelse:\n    print(target, \"not found in list\")\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    int nums[] = {3,7,1,9,4,6,8,2};\n    int target = 9, n = 8;\n    bool found = false;\n    for (int i = 0; i < n; i++) {\n        if (nums[i] == target) {\n            cout << \"Found \" << target << \" at position \" << i << endl;\n            found = true;\n            break;\n        }\n    }\n    if (!found) cout << target << \" not found\" << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        int[] nums = {3,7,1,9,4,6,8,2};\n        int target = 9;\n        boolean found = false;\n        for (int i = 0; i < nums.length; i++) {\n            if (nums[i] == target) {\n                System.out.println(\"Found \" + target + \" at position \" + i);\n                found = true;\n                break;\n            }\n        }\n        if (!found) System.out.println(target + \" not found\");\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    int nums[] = {3,7,1,9,4,6,8,2};\n    int target = 9, n = 8, found = 0;\n    for (int i = 0; i < n; i++) {\n        if (nums[i] == target) {\n            printf(\"Found %d at position %d\\n\", target, i);\n            found = 1;\n            break;\n        }\n    }\n    if (!found) printf(\"%d not found\\n\", target);\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "target=9 \u2192 Found at position 3"
        },
        {
          "desc": "target=99 \u2192 not found in list"
        }
      ],
      "solution": {
        "python": "nums = [3, 7, 1, 9, 4, 6, 8, 2]\ntarget = 9\nfor i in range(len(nums)):\n    if nums[i] == target:\n        print(\"Found\", target, \"at position\", i)\n        break\nelse:\n    print(target, \"not found in list\")"
      }
    },
    {
      "id": "loop-5",
      "icon": "\u2b50",
      "title": "Print a 5\u00d75 star pattern",
      "difficulty": "medium",
      "topic": "Loops",
      "description": "Print a 5\u00d75 grid of stars using nested loops.\n\n**Expected Output:**\n```\n* * * * *\n* * * * *\n* * * * *\n* * * * *\n* * * * *\n```\n\nUse an outer loop for rows and an inner loop for columns.",
      "constraints": [
        "Use nested loops (no string multiplication)",
        "Outer loop: 5 rows",
        "Inner loop: 5 columns per row"
      ],
      "examples": [
        {
          "input": "None",
          "output": "5 rows \u00d7 5 stars each"
        }
      ],
      "starter": {
        "python": "for i in range(5):        # outer: 5 rows\n    for j in range(5):    # inner: 5 columns\n        # print star without newline\n        pass\n    # print newline after each row\n    pass\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j < 5; j++) {\n            // print \"* \"\n        }\n        // print newline\n    }\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        for (int i = 0; i < 5; i++) {\n            for (int j = 0; j < 5; j++) {\n                // print \"* \"\n            }\n            // println\n        }\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j < 5; j++) {\n            // print \"* \"\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "5 rows printed"
        },
        {
          "desc": "5 stars per row"
        },
        {
          "desc": "Pattern is rectangular"
        }
      ],
      "solution": {
        "python": "for i in range(5):\n    for j in range(5):\n        print(\"*\", end=\" \")\n    print()"
      }
    },
    {
      "id": "loop-6",
      "icon": "\ud83d\udcd0",
      "title": "Right-angle triangle star pattern",
      "difficulty": "medium",
      "topic": "Loops",
      "description": "Print a right-angle triangle using stars.\n\n**Expected Output:**\n```\n*\n* *\n* * *\n* * * *\n* * * * *\n```\n\nRow 1 has 1 star, Row 2 has 2 stars, Row N has N stars.",
      "constraints": [
        "Inner loop runs i times (not 5)",
        "Use range(i+1) for inner loop",
        "5 rows total"
      ],
      "examples": [
        {
          "input": "None",
          "output": "Triangle pattern with 5 rows"
        }
      ],
      "starter": {
        "python": "for i in range(5):\n    for j in range(i+1):  # inner runs i+1 times!\n        # print star\n        pass\n    # newline\n    pass\n",
        "cpp": "#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j <= i; j++) {\n            // print \"* \"\n        }\n        // newline\n    }\n    return 0;\n}",
        "java": "public class Solution {\n    public static void main(String[] args) {\n        for (int i = 0; i < 5; i++) {\n            for (int j = 0; j <= i; j++) {\n                // print \"* \"\n            }\n            // println\n        }\n    }\n}",
        "c": "#include <stdio.h>\nint main() {\n    for (int i = 0; i < 5; i++) {\n        for (int j = 0; j <= i; j++) {\n            // print\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Row 1 = 1 star"
        },
        {
          "desc": "Row 3 = 3 stars"
        },
        {
          "desc": "Row 5 = 5 stars"
        }
      ],
      "solution": {
        "python": "for i in range(5):\n    for j in range(i+1):\n        print(\"*\", end=\" \")\n    print()"
      }
    }
  ],
  "functions": [
    {
      "id": "fn-1",
      "icon": "\ud83d\udc4b",
      "title": "Write a greet function",
      "difficulty": "easy",
      "topic": "Functions",
      "description": "Write a function that greets a person by name.\n\n**Requirements:**\n- Define a function `greet(name)` \n- It should print: `Hello, <name>! Welcome to DSAdhyay.`\n- Call it with your own name\n\n**Example Output:**\n```\nHello, Priya! Welcome to DSAdhyay.\n```",
      "constraints": [
        "Function must take name as parameter",
        "Use the exact greeting format shown",
        "Call the function after defining it"
      ],
      "examples": [
        {
          "input": "greet(\"Priya\")",
          "output": "Hello, Priya! Welcome to DSAdhyay."
        }
      ],
      "starter": {
        "python": "def greet(name):\n    # print the greeting\n    pass\n\ngreet(\"Priya\")  # Call your function\n",
        "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\nvoid greet(string name) {\n    // print greeting\n}\n\nint main() {\n    greet(\"Priya\");\n    return 0;\n}",
        "java": "public class Solution {\n    static void greet(String name) {\n        // print greeting\n    }\n    public static void main(String[] args) {\n        greet(\"Priya\");\n    }\n}",
        "c": "#include <stdio.h>\n\nvoid greet(char name[]) {\n    // print greeting\n}\n\nint main() {\n    greet(\"Priya\");\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "Output contains 'Hello, Priya!'"
        },
        {
          "desc": "Output contains 'Welcome to DSAdhyay'"
        }
      ],
      "solution": {
        "python": "def greet(name):\n    print(\"Hello, \" + name + \"! Welcome to DSAdhyay.\")\n\ngreet(\"Priya\")"
      }
    },
    {
      "id": "fn-2",
      "icon": "\u2795",
      "title": "Add two numbers \u2014 with return",
      "difficulty": "easy",
      "topic": "Functions",
      "description": "Write a function that returns the sum of two numbers.\n\n**Requirements:**\n- Define `add(a, b)` that RETURNS a+b (don't print inside!)\n- Call it and store the result\n- Print the result outside the function\n\n**Example Output:**\n```\nSum: 15\n```",
      "constraints": [
        "Use return, not print inside function",
        "Store result in a variable",
        "a=7, b=8"
      ],
      "examples": [
        {
          "input": "add(7, 8)",
          "output": "Sum: 15"
        }
      ],
      "starter": {
        "python": "def add(a, b):\n    # return the sum\n    pass\n\nresult = add(7, 8)\nprint(\"Sum:\", result)\n",
        "cpp": "#include <iostream>\nusing namespace std;\n\nint add(int a, int b) {\n    // return a + b\n}\n\nint main() {\n    int result = add(7, 8);\n    cout << \"Sum: \" << result << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    static int add(int a, int b) {\n        // return a + b\n    }\n    public static void main(String[] args) {\n        int result = add(7, 8);\n        System.out.println(\"Sum: \" + result);\n    }\n}",
        "c": "#include <stdio.h>\n\nint add(int a, int b) {\n    // return a + b\n}\n\nint main() {\n    int result = add(7, 8);\n    printf(\"Sum: %d\\n\", result);\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "add(7,8) returns 15"
        },
        {
          "desc": "Result printed as 'Sum: 15'"
        }
      ],
      "solution": {
        "python": "def add(a, b):\n    return a + b\n\nresult = add(7, 8)\nprint(\"Sum:\", result)"
      }
    },
    {
      "id": "fn-3",
      "icon": "\ud83d\udd22",
      "title": "Maximum of three numbers",
      "difficulty": "easy",
      "topic": "Functions",
      "description": "Write a function to find the maximum of three numbers.\n\n**Requirements:**\n- Define `max_three(a, b, c)` that returns the largest\n- Do NOT use Python's built-in max()\n- Use if-elif-else inside the function\n\n**Example Output:**\n```\nMaximum: 42\n```",
      "constraints": [
        "No built-in max() allowed",
        "Use if-elif-else logic",
        "Return the value, don't print inside"
      ],
      "examples": [
        {
          "input": "max_three(10, 42, 7)",
          "output": "Maximum: 42"
        }
      ],
      "starter": {
        "python": "def max_three(a, b, c):\n    # find maximum using if-elif-else\n    # return the result\n    pass\n\nresult = max_three(10, 42, 7)\nprint(\"Maximum:\", result)\n",
        "cpp": "#include <iostream>\nusing namespace std;\n\nint maxThree(int a, int b, int c) {\n    // use if-else logic\n}\n\nint main() {\n    cout << \"Maximum: \" << maxThree(10, 42, 7) << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    static int maxThree(int a, int b, int c) {\n        // use if-else logic\n    }\n    public static void main(String[] args) {\n        System.out.println(\"Maximum: \" + maxThree(10, 42, 7));\n    }\n}",
        "c": "#include <stdio.h>\n\nint maxThree(int a, int b, int c) {\n    // use if-else logic\n}\n\nint main() {\n    printf(\"Maximum: %d\\n\", maxThree(10, 42, 7));\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "max_three(10,42,7) = 42"
        },
        {
          "desc": "max_three(5,5,5) = 5"
        },
        {
          "desc": "max_three(1,2,3) = 3"
        }
      ],
      "solution": {
        "python": "def max_three(a, b, c):\n    if a >= b and a >= c:\n        return a\n    elif b >= a and b >= c:\n        return b\n    else:\n        return c\n\nresult = max_three(10, 42, 7)\nprint(\"Maximum:\", result)"
      }
    },
    {
      "id": "fn-4",
      "icon": "\ud83d\udd23",
      "title": "Factorial with a function",
      "difficulty": "medium",
      "topic": "Functions",
      "description": "Compute the factorial of a number using a function.\n\n**Factorial:** n! = n \u00d7 (n-1) \u00d7 (n-2) \u00d7 ... \u00d7 1\n\n**Examples:**\n- 5! = 120\n- 0! = 1\n\n**Requirements:**\n- Define `factorial(n)` using a loop\n- Return the result\n- Test with n=5\n\n**Output:**\n```\n5! = 120\n```",
      "constraints": [
        "Use a loop, not recursion",
        "Handle n=0 case (0! = 1)",
        "n = 5"
      ],
      "examples": [
        {
          "input": "factorial(5)",
          "output": "5! = 120"
        }
      ],
      "starter": {
        "python": "def factorial(n):\n    result = 1\n    for i in range(1, n+1):\n        # multiply result by i\n        pass\n    return result\n\nn = 5\nprint(str(n) + \"! =\", factorial(n))\n",
        "cpp": "#include <iostream>\nusing namespace std;\n\nint factorial(int n) {\n    int result = 1;\n    for (int i = 1; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}\n\nint main() {\n    cout << \"5! = \" << factorial(5) << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    static int factorial(int n) {\n        int result = 1;\n        for (int i = 1; i <= n; i++) result *= i;\n        return result;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"5! = \" + factorial(5));\n    }\n}",
        "c": "#include <stdio.h>\n\nint factorial(int n) {\n    int result = 1;\n    for (int i = 1; i <= n; i++) result *= i;\n    return result;\n}\n\nint main() {\n    printf(\"5! = %d\\n\", factorial(5));\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "factorial(5) = 120"
        },
        {
          "desc": "factorial(0) = 1"
        },
        {
          "desc": "factorial(1) = 1"
        }
      ],
      "solution": {
        "python": "def factorial(n):\n    result = 1\n    for i in range(1, n+1):\n        result *= i\n    return result\n\nn = 5\nprint(str(n) + \"! =\", factorial(n))"
      }
    },
    {
      "id": "fn-5",
      "icon": "\ud83d\udd0d",
      "title": "Is prime \u2014 function version",
      "difficulty": "medium",
      "topic": "Functions",
      "description": "Write a function to check if a number is prime.\n\n**A prime number:**\n- Is greater than 1\n- Has no divisors other than 1 and itself\n\n**Requirements:**\n- Define `is_prime(n)` that returns True or False\n- Test with several numbers\n\n**Output:**\n```\n7 is Prime\n10 is Not Prime\n1 is Not Prime\n```",
      "constraints": [
        "Numbers <= 1 are not prime",
        "Loop from 2 to sqrt(n) for efficiency",
        "Return boolean"
      ],
      "examples": [
        {
          "input": "is_prime(7)",
          "output": "True"
        },
        {
          "input": "is_prime(10)",
          "output": "False"
        }
      ],
      "starter": {
        "python": "def is_prime(n):\n    if n <= 1:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nfor num in [7, 10, 1, 13, 25]:\n    if is_prime(num):\n        print(num, \"is Prime\")\n    else:\n        print(num, \"is Not Prime\")\n",
        "cpp": "#include <iostream>\n#include <cmath>\nusing namespace std;\n\nbool isPrime(int n) {\n    if (n <= 1) return false;\n    for (int i = 2; i <= sqrt(n); i++)\n        if (n % i == 0) return false;\n    return true;\n}\n\nint main() {\n    int nums[] = {7, 10, 1, 13, 25};\n    for (int n : nums)\n        cout << n << (isPrime(n) ? \" is Prime\" : \" is Not Prime\") << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i <= Math.sqrt(n); i++)\n            if (n % i == 0) return false;\n        return true;\n    }\n    public static void main(String[] args) {\n        int[] nums = {7, 10, 1, 13, 25};\n        for (int n : nums)\n            System.out.println(n + (isPrime(n) ? \" is Prime\" : \" is Not Prime\"));\n    }\n}",
        "c": "#include <stdio.h>\n#include <math.h>\n\nint isPrime(int n) {\n    if (n <= 1) return 0;\n    for (int i = 2; i <= sqrt(n); i++)\n        if (n % i == 0) return 0;\n    return 1;\n}\n\nint main() {\n    int nums[] = {7, 10, 1, 13, 25};\n    for (int k = 0; k < 5; k++)\n        printf(\"%d %s\\n\", nums[k], isPrime(nums[k]) ? \"is Prime\" : \"is Not Prime\");\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "7 \u2192 Prime"
        },
        {
          "desc": "10 \u2192 Not Prime"
        },
        {
          "desc": "1 \u2192 Not Prime"
        }
      ],
      "solution": {
        "python": "def is_prime(n):\n    if n <= 1:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nfor num in [7, 10, 1]:\n    if is_prime(num):\n        print(num, \"is Prime\")\n    else:\n        print(num, \"is Not Prime\")"
      }
    },
    {
      "id": "fn-6",
      "icon": "\ud83e\uddee",
      "title": "Simple calculator function",
      "difficulty": "medium",
      "topic": "Functions",
      "description": "Build a calculator function that handles 4 operations.\n\n**Requirements:**\n- Define `calculator(a, op, b)` where op is '+', '-', '*', or '/'\n- Return the result for +, -, *, /\n- Return \"Error: Division by zero\" if dividing by 0\n- Return \"Unknown operator\" for anything else\n\n**Example Output:**\n```\n10 + 5 = 15\n10 - 5 = 5\n10 * 5 = 50\n10 / 5 = 2.0\n```",
      "constraints": [
        "Handle division by zero",
        "Return result (don't print inside function)",
        "Use if-elif-else for operator"
      ],
      "examples": [
        {
          "input": "calculator(10, '+', 5)",
          "output": "15"
        },
        {
          "input": "calculator(10, '/', 0)",
          "output": "Error: Division by zero"
        }
      ],
      "starter": {
        "python": "def calculator(a, op, b):\n    if op == \"+\":\n        return a + b\n    elif op == \"-\":\n        # your code\n        pass\n    elif op == \"*\":\n        # your code\n        pass\n    elif op == \"/\":\n        # handle div by zero!\n        pass\n    else:\n        return \"Unknown operator\"\n\nprint(\"10 + 5 =\", calculator(10, \"+\", 5))\nprint(\"10 - 5 =\", calculator(10, \"-\", 5))\nprint(\"10 * 5 =\", calculator(10, \"*\", 5))\nprint(\"10 / 5 =\", calculator(10, \"/\", 5))\n",
        "cpp": "#include <iostream>\n#include <string>\nusing namespace std;\n\ndouble calculator(double a, char op, double b) {\n    if (op == '+') return a + b;\n    else if (op == '-') return a - b;\n    else if (op == '*') return a * b;\n    else if (op == '/') {\n        if (b == 0) { cout << \"Error: Division by zero\" << endl; return 0; }\n        return a / b;\n    }\n    return 0;\n}\n\nint main() {\n    cout << \"10 + 5 = \" << calculator(10,'+',5) << endl;\n    return 0;\n}",
        "java": "public class Solution {\n    static double calculator(double a, char op, double b) {\n        if (op == '+') return a + b;\n        else if (op == '-') return a - b;\n        else if (op == '*') return a * b;\n        else if (op == '/') {\n            if (b == 0) { System.out.println(\"Error\"); return 0; }\n            return a / b;\n        }\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(\"10 + 5 = \" + calculator(10,'+',5));\n    }\n}",
        "c": "#include <stdio.h>\n\ndouble calculator(double a, char op, double b) {\n    if (op == '+') return a + b;\n    else if (op == '-') return a - b;\n    else if (op == '*') return a * b;\n    else if (op == '/') {\n        if (b == 0) { printf(\"Error: div by zero\\n\"); return 0; }\n        return a / b;\n    }\n    return 0;\n}\n\nint main() {\n    printf(\"10 + 5 = %.1f\\n\", calculator(10,'+',5));\n    return 0;\n}"
      },
      "testcases": [
        {
          "desc": "calculator(10,'+',5) = 15"
        },
        {
          "desc": "calculator(10,'/',0) = Error"
        },
        {
          "desc": "All 4 operators work"
        }
      ],
      "solution": {
        "python": "def calculator(a, op, b):\n    if op == \"+\":\n        return a + b\n    elif op == \"-\":\n        return a - b\n    elif op == \"*\":\n        return a * b\n    elif op == \"/\":\n        if b == 0:\n            return \"Error: Division by zero\"\n        return a / b\n    else:\n        return \"Unknown operator\"\n\nprint(\"10 + 5 =\", calculator(10, \"+\", 5))\nprint(\"10 - 5 =\", calculator(10, \"-\", 5))\nprint(\"10 * 5 =\", calculator(10, \"*\", 5))\nprint(\"10 / 5 =\", calculator(10, \"/\", 5))"
      }
    }
  ]
}
;