
export type Problem = {
  id: number;
  latex: string;
  hints: string[];
  acceptedAnswers: string[];
  type: "integral" | "differential_equation";
  difficulty: "medium" | "hard" | "expert";
};

export const problems: Problem[] = [
  {
    id: 1,
    latex: "\\int x^2 \\cos(x) dx",
    hints: [
      "Use integration by parts twice.",
      "First, let u = x^2 and dv = cos(x)dx.",
      "The result involves x^2 sin(x) + 2x cos(x) - 2 sin(x)."
    ],
    acceptedAnswers: [
      "x^2sin(x) + 2xcos(x) - 2sin(x) + C",
      "x^2 sin(x) + 2x cos(x) - 2 sin(x) + C",
      "x^2sin(x)+2xcos(x)-2sin(x)+C",
      "(x^2)sin(x) + 2xcos(x) - 2sin(x) + C"
    ],
    type: "integral",
    difficulty: "medium"
  },
  {
    id: 2,
    latex: "\\frac{dy}{dx} = y \\tan(x), \\quad y(0)=1",
    hints: [
      "This is a separable differential equation.",
      "Integrate dy/y = tan(x) dx.",
      "Recall integral of tan(x) is -ln|cos(x)|."
    ],
    acceptedAnswers: [
      "y = sec(x)",
      "y = 1/cos(x)",
      "y = (cos(x))^-1",
      "sec(x)"
    ],
    type: "differential_equation",
    difficulty: "medium"
  },
  {
    id: 3,
    latex: "\\int \\frac{1}{1+x^2} dx",
    hints: [
      "This is a standard integral form.",
      "It relates to an inverse trigonometric function.",
      "Think about the derivative of arctan(x)."
    ],
    acceptedAnswers: [
      "arctan(x) + C",
      "tan^{-1}(x) + C",
      "atan(x) + C"
    ],
    type: "integral",
    difficulty: "medium"
  },
  {
    id: 4,
    latex: "y'' - 4y = 0",
    hints: [
      "Find the characteristic equation.",
      "Solve r^2 - 4 = 0.",
      "Combine the exponential solutions."
    ],
    acceptedAnswers: [
      "y = c_1 e^{2x} + c_2 e^{-2x}",
      "y = Ae^{2x} + Be^{-2x}",
      "c1 e^(2x) + c2 e^(-2x)",
      "Ae^(2x) + Be^(-2x)"
    ],
    type: "differential_equation",
    difficulty: "medium"
  },
  {
    id: 5,
    latex: "\\int_0^\\infty e^{-x^2} dx",
    hints: [
      "This is the Gaussian integral.",
      "Consider the square of the integral in polar coordinates.",
      "The result involves the square root of pi."
    ],
    acceptedAnswers: [
      "sqrt(pi)/2",
      "√π/2",
      "pi^(1/2)/2",
      "0.5sqrt(pi)"
    ],
    type: "integral",
    difficulty: "hard"
  },
  {
    id: 6,
    latex: "x \\frac{dy}{dx} + y = x^3",
    hints: [
      "Use an integrating factor.",
      "Notice the left side is the derivative of (xy).",
      "Divide by x after integrating."
    ],
    acceptedAnswers: [
      "y = x^3/4 + C/x",
      "y = 1/4 x^3 + C/x",
      "x^3/4 + C x^{-1}"
    ],
    type: "differential_equation",
    difficulty: "hard"
  },
  {
    id: 7,
    latex: "\\int \\ln(x) dx",
    hints: [
      "Use integration by parts.",
      "Let u = ln(x) and dv = dx.",
      "Don't forget the arbitrary constant C."
    ],
    acceptedAnswers: [
      "x ln(x) - x + C",
      "x*ln(x) - x + C",
      "x(ln(x) - 1) + C"
    ],
    type: "integral",
    difficulty: "medium"
  },
  {
    id: 8,
    latex: "y' + 2xy = 0",
    hints: [
      "Separable equation.",
      "Integrate dy/y = -2x dx.",
      "Result involves a Gaussian function."
    ],
    acceptedAnswers: [
      "y = C e^{-x^2}",
      "y = A e^{-x^2}",
      "Ce^(-x^2)"
    ],
    type: "differential_equation",
    difficulty: "medium"
  },
  {
    id: 9,
    latex: "\\int \\frac{dx}{\\sqrt{1-x^2}}",
    hints: [
      "This is a standard derivative form.",
      "It is an inverse trigonometric function.",
      "Think sine."
    ],
    acceptedAnswers: [
      "arcsin(x) + C",
      "sin^{-1}(x) + C",
      "asin(x) + C"
    ],
    type: "integral",
    difficulty: "medium"
  },
  {
    id: 10,
    latex: "\\lim_{x \\to 0} \\frac{\\sin(x)}{x}",
    hints: [
      "Fundamental limit.",
      "Can use L'Hopital's rule.",
      "Or geometric argument."
    ],
    acceptedAnswers: [
      "1",
      "one"
    ],
    type: "integral",
    difficulty: "medium"
  }
];
