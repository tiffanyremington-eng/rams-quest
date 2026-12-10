const QUESTIONS = [
  {
    "id": "1",
    "topic": "Domain & range",
    "prompt": "A plumber charges $80 plus $45 per hour and works a maximum of 8 hours in one day. What is the range of the daily cost y?",
    "choices": [
      "0 ≤ x ≤ 8",
      "80 ≤ y ≤ 440",
      "0 ≤ x ≤ 10",
      "45 ≤ y ≤ 685"
    ],
    "answer": [
      1
    ],
    "explain": "The cost is y = 80 + 45x. At 0 hours it is $80; at 8 hours it is $440."
  },
  {
    "id": "2",
    "topic": "Linear equations",
    "prompt": "Which equation matches this linear table?",
    "choices": [
      "y = 2x + 5",
      "y = 3x + 1",
      "y = −2x + 3",
      "y = (1/3)x + 1"
    ],
    "answer": [
      2
    ],
    "explain": "The slope is (−1 − 3)/(2 − 0) = −2, and y = 3 when x = 0.",
    "table": [
      [
        "x",
        "y"
      ],
      [
        "−2",
        "7"
      ],
      [
        "0",
        "3"
      ],
      [
        "2",
        "−1"
      ],
      [
        "5",
        "−7"
      ]
    ]
  },
  {
    "id": "3",
    "topic": "Direct variation",
    "prompt": "When x = 2, y = 10, and y varies directly with x. What is y when x = 5?",
    "choices": [
      "5",
      "10",
      "25",
      "50"
    ],
    "answer": [
      2
    ],
    "explain": "Use y = kx. Since 10 = 2k, k = 5, so y = 5(5) = 25."
  },
  {
    "id": "4",
    "topic": "Inequalities",
    "prompt": "Which inequality is represented by the graph?",
    "choices": [
      "y < x + 2",
      "y < −x + 2",
      "y ≤ −x + 2",
      "y > −x + 2"
    ],
    "answer": [
      1
    ],
    "explain": "The boundary has slope −1 and y-intercept 2. The dashed line is not included, and the region below it is shaded.",
    "graph": "inequality"
  },
  {
    "id": "5",
    "topic": "Rate of change",
    "prompt": "What is the average rate of change in this table?",
    "choices": [
      "−4",
      "−2",
      "0",
      "2"
    ],
    "answer": [
      3
    ],
    "explain": "Divide the change in output by the change in input: (4 − (−8))/(4 − (−2)) = 12/6 = 2.",
    "table": [
      [
        "x",
        "f(x)"
      ],
      [
        "−2",
        "−8"
      ],
      [
        "0",
        "−4"
      ],
      [
        "2",
        "0"
      ],
      [
        "4",
        "4"
      ]
    ]
  },
  {
    "id": "6",
    "topic": "Graphing lines",
    "prompt": "Graph y = −3/8x + 1. Plot two different points on the line.",
    "choices": [
      "(0, 1) and (8, −2)",
      "(0, −3) and (8, 1)",
      "(0, 1) and (3, −7)",
      "(0, 1) and (8, 4)"
    ],
    "answer": [
      0
    ],
    "explain": "Start at (0, 1). Move right 8 and down 3 to (8, −2), then draw the line.",
    "graph": "blank",
    "note": "Click two grid intersections, or enter their coordinates. The line connects your points."
  },
  {
    "id": "7a",
    "topic": "Solving equations",
    "prompt": "Using the distribution method, what is the first step in solving 5(x + 3) = 2x + 3?",
    "choices": [
      "Distribute 5",
      "Subtract 3 from both sides",
      "Subtract 2x from both sides"
    ],
    "answer": [
      0
    ],
    "explain": "Distribute 5 to both terms inside the parentheses. Subtracting terms first can also be valid, but this prompt asks for the distribution method."
  },
  {
    "id": "7b",
    "topic": "Solving equations",
    "prompt": "Which equation is equivalent to 5(x + 3) = 2x + 3?",
    "choices": [
      "5x + 3 = 2x + 3",
      "5x + 8 = 2x + 3",
      "5x + 15 = 2x + 3"
    ],
    "answer": [
      2
    ],
    "explain": "The distributive property gives 5·x + 5·3 = 5x + 15."
  },
  {
    "id": "7c",
    "topic": "Solving equations",
    "prompt": "Solve 5(x + 3) = 2x + 3. What is x?",
    "choices": [
      "−6",
      "−4",
      "4",
      "6"
    ],
    "answer": [
      1
    ],
    "explain": "5x + 15 = 2x + 3 → 3x = −12 → x = −4."
  },
  {
    "id": "8",
    "topic": "Systems",
    "prompt": "Ted buys 4 shirts and 2 ties for $95. Stephen buys 3 shirts and 3 ties for $84. Which system models shirt cost s and tie cost t?",
    "choices": [
      "4s + 2t = 84; 3s + 3t = 95",
      "4s + 2t = 95; 3s + 3t = 84",
      "4s + 3t = 84; 3s + 2t = 95",
      "4s + 3t = 95; 3s + 2t = 84"
    ],
    "answer": [
      1
    ],
    "explain": "Each purchase becomes an equation: 4s + 2t = 95 and 3s + 3t = 84."
  },
  {
    "id": "9",
    "topic": "Inequalities",
    "prompt": "Convert 2x − 5y < 15 to slope-intercept form.",
    "choices": [
      "y < 2/5x − 3",
      "y > 2/5x − 3",
      "y < 5/3x + 3",
      "y < 3/7x + 2"
    ],
    "answer": [
      1
    ],
    "explain": "Subtract 2x, then divide by −5. Dividing by a negative reverses the inequality."
  },
  {
    "id": "10",
    "topic": "Domain & range",
    "prompt": "Identify the domain and range of the graphed segment.",
    "choices": [
      "Domain: −5 ≤ x ≤ 3; range: −3 ≤ y ≤ 5",
      "Domain: −3 ≤ x ≤ 5; range: −5 ≤ y ≤ 3",
      "Domain: −5 < x < 3; range: −3 < y < 5",
      "Domain: −5 ≤ x ≤ 5; range: −5 ≤ y ≤ 5"
    ],
    "answer": [
      0
    ],
    "explain": "The filled endpoints are (−5, −3) and (3, 5). Domain uses x-values; range uses y-values. Both endpoints are included.",
    "graph": "segment"
  },
  {
    "id": "11",
    "topic": "Domain & range",
    "prompt": "What are the domain and range of this function?",
    "choices": [
      "Domain: −7 ≤ x < 9; range: −1 < y ≤ 1",
      "Domain: −7 < x ≤ 9; range: −1 ≤ y < 1",
      "Domain: −1 < x ≤ 1; range: −7 ≤ y < 9",
      "Domain: −1 ≤ x < 1; range: −7 < y ≤ 9"
    ],
    "answer": [
      2
    ],
    "explain": "The open endpoint (−1, 9) is excluded; the filled endpoint (1, −7) is included.",
    "graph": "steep"
  },
  {
    "id": "12a",
    "topic": "Exponential models",
    "prompt": "A family’s $14,000 health premium increases by 10% each year. Is this exponential growth or decay?",
    "choices": [
      "Growth",
      "Decay"
    ],
    "answer": [
      0
    ],
    "explain": "An increase of a fixed percentage each year is exponential growth."
  },
  {
    "id": "12b",
    "topic": "Exponential models",
    "prompt": "For the $14,000 premium growing by 10% per year, what are a and b in y = a · bˣ?",
    "choices": [
      "a = 14,000; b = 0.10",
      "a = 14,000; b = 1.10",
      "a = 1.10; b = 14,000",
      "a = 14,000; b = 0.90"
    ],
    "answer": [
      1
    ],
    "explain": "a is the initial value, 14,000. The growth multiplier is 1 + 0.10 = 1.10."
  },
  {
    "id": "12c",
    "topic": "Exponential models",
    "prompt": "Which equation models a $14,000 premium increasing by 10% per year?",
    "choices": [
      "y = 14,000(0.10)ˣ",
      "y = 14,000 + 1.10x",
      "y = 14,000(1.10)ˣ",
      "y = 14,000(0.90)ˣ"
    ],
    "answer": [
      2
    ],
    "explain": "Use initial value × (1 + growth rate) raised to the number of years."
  },
  {
    "id": "12d",
    "topic": "Exponential models",
    "prompt": "What will the $14,000 premium be after 9 years of 10% annual increases? Round to the nearest dollar.",
    "choices": [
      "$12,011",
      "$33,011",
      "$56,999",
      "$132,563"
    ],
    "answer": [
      1
    ],
    "explain": "14,000(1.10)⁹ = 33,011.267674, which rounds to $33,011."
  },
  {
    "id": "13",
    "topic": "Exponential models",
    "prompt": "A company has 500 employees and grows by 2% each year. Which function models employees y after x years?",
    "choices": [
      "y = 500(2)ˣ",
      "y = 500(0.98)ˣ",
      "y = 500 + 2x",
      "y = 500(1.02)ˣ"
    ],
    "answer": [
      3
    ],
    "explain": "The starting value is 500 and the annual multiplier is 1 + 0.02 = 1.02."
  },
  {
    "id": "14",
    "topic": "Radicals",
    "prompt": "Which expression is equivalent to 4√147?",
    "choices": [
      "196√3",
      "12√7",
      "3√7",
      "28√3"
    ],
    "answer": [
      3
    ],
    "explain": "147 = 49 · 3, so 4√147 = 4 · 7√3 = 28√3."
  },
  {
    "id": "15",
    "topic": "Exponent rules",
    "prompt": "Simplify (18a⁻⁴h¹⁰) / (6a⁻⁶h¹²). Use only positive exponents.",
    "choices": [
      "3a¹⁰h²",
      "3 / (a²h²)",
      "3a² / h²",
      "3 / (a¹⁰h²)"
    ],
    "answer": [
      2
    ],
    "explain": "Divide coefficients: 18/6 = 3. Subtract exponents: a⁻⁴⁻⁽⁻⁶⁾ = a² and h¹⁰⁻¹² = h⁻² = 1/h². Assume a and h are nonzero."
  },
  {
    "id": "16",
    "topic": "Exponent rules",
    "prompt": "Simplify (4x¹⁰y⁻³) / (12x⁻²y).",
    "choices": [
      "−8x¹⁰ / y⁴",
      "x¹² / (3y⁴)",
      "x⁻⁵y⁻³ / 3",
      "y³ / (3x⁵)"
    ],
    "answer": [
      1
    ],
    "explain": "4/12 = 1/3, x¹⁰⁻⁽⁻²⁾ = x¹², and y⁻³⁻¹ = y⁻⁴. Assume x and y are nonzero."
  },
  {
    "id": "17",
    "topic": "Exponent rules",
    "prompt": "Apply the power rule: (5x³y²)³.",
    "choices": [
      "15x⁹y⁶",
      "15x⁶y⁵",
      "125x⁶y⁵",
      "125x⁹y⁶"
    ],
    "answer": [
      3
    ],
    "explain": "Cube the coefficient: 5³ = 125. Multiply each exponent by 3: x⁹y⁶."
  },
  {
    "id": "18a",
    "topic": "Functions",
    "prompt": "Select ALL ordered pairs shown by the mapping diagram.",
    "choices": [
      "(3, 2)",
      "(10, 4)",
      "(8, 11)",
      "(4, 6)",
      "(2, 3)",
      "(6, 4)"
    ],
    "answer": [
      1,
      2,
      4,
      5
    ],
    "explain": "Read each arrow from input to output: (2, 3), (6, 4), (8, 11), and (10, 4).",
    "graph": "mapping",
    "multi": true
  },
  {
    "id": "18b",
    "topic": "Functions",
    "prompt": "Is the relation in this mapping diagram a function?",
    "choices": [
      "Function",
      "Not a function"
    ],
    "answer": [
      0
    ],
    "explain": "Every input has exactly one output. Two different inputs may share the same output.",
    "graph": "mapping"
  },
  {
    "id": "19",
    "topic": "Functions",
    "prompt": "Which set of ordered pairs represents a function?",
    "choices": [
      "(1,1), (2,5), (2,8), (3,15)",
      "(−1,2), (0,0), (1,2), (2,4)",
      "(1,−2), (2,3), (1,4), (3,−5)",
      "(−1,−1), (−1,1), (−1,3), (−1,4)"
    ],
    "answer": [
      1
    ],
    "explain": "In the second set, each x-value has exactly one output. Each other set repeats an x-value with different outputs."
  }
];
