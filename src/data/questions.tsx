import React from 'react';

export type QuestionType = 'multiple_choice' | 'true_false' | 'short_answer';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  text: string;
  explanation: string;
  svgIllustration?: React.FC;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  options: string[];
  correctAnswer: string;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true_false';
  statements: { id: string; text: string; isTrue: boolean; explanation: string }[];
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: 'short_answer';
  correctAnswer: string;
}

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | ShortAnswerQuestion;

const TriangleMidpointsSVG = () => (
  <svg viewBox="0 0 200 150" className="w-full h-48 max-w-md mx-auto stroke-current text-slate-800 dark:text-slate-200 mb-4" fill="none" strokeWidth="2">
    <polygon points="20,130 20,30 160,130" />
    <polyline points="20,115 35,115 35,130" />
    <line x1="20" y1="80" x2="90" y2="130" strokeDasharray="5,5" className="text-indigo-500" stroke="currentColor" />
    <circle cx="20" cy="80" r="3" fill="currentColor" />
    <circle cx="90" cy="130" r="3" fill="currentColor" />
    <text x="5" y="140" className="text-sm fill-current stroke-none">A</text>
    <text x="5" y="25" className="text-sm fill-current stroke-none">B</text>
    <text x="165" y="140" className="text-sm fill-current stroke-none">C</text>
    <text x="5" y="85" className="text-sm fill-current stroke-none">M</text>
    <text x="85" y="145" className="text-sm fill-current stroke-none">N</text>
  </svg>
);

const TrapezoidMidpointsSVG = () => (
  <svg viewBox="0 0 200 120" className="w-full h-48 max-w-md mx-auto stroke-current text-slate-800 dark:text-slate-200 mb-4" fill="none" strokeWidth="2">
    <polygon points="60,20 140,20 180,100 20,100" />
    <line x1="40" y1="60" x2="160" y2="60" strokeDasharray="5,5" className="text-indigo-500" stroke="currentColor" />
    <circle cx="40" cy="60" r="3" fill="currentColor" />
    <circle cx="160" cy="60" r="3" fill="currentColor" />
    <text x="50" y="15" className="text-sm fill-current stroke-none">A</text>
    <text x="145" y="15" className="text-sm fill-current stroke-none">B</text>
    <text x="185" y="105" className="text-sm fill-current stroke-none">C</text>
    <text x="5" y="105" className="text-sm fill-current stroke-none">D</text>
    <text x="25" y="55" className="text-sm fill-current stroke-none">E</text>
    <text x="165" y="55" className="text-sm fill-current stroke-none">F</text>
  </svg>
);

export const questions: Question[] = [
  {
    id: 'q1',
    type: 'multiple_choice',
    text: 'Cho hàm số $y = 5x - 4$. Khi $x = 1$ thì giá trị của $y$ tương ứng là:',
    options: ['1', '5', '-4', '9'],
    correctAnswer: '1',
    explanation: 'Thay $x = 1$ vào hàm số ta được $y = 5(1) - 4 = 1$.'
  },
  {
    id: 'q2',
    type: 'multiple_choice',
    text: 'Hệ số góc của đường thẳng $y = -x + 8$ là:',
    options: ['1', '-1', '8', '0'],
    correctAnswer: '-1',
    explanation: 'Hệ số góc của đường thẳng $y = ax + b$ là $a$. Ở đây $a = -1$.'
  },
  {
    id: 'q3',
    type: 'multiple_choice',
    text: 'Cho $\\triangle ABC$ vuông tại $A$, có $AB = 6\\text{ cm}, AC = 8\\text{ cm}$. Gọi $M, N$ lần lượt là trung điểm của $AB$ và $AC$. Độ dài đoạn thẳng $MN$ là:',
    options: ['5 cm', '7 cm', '10 cm', '14 cm'],
    correctAnswer: '5 cm',
    explanation: 'Theo định lý Pythagore, $BC = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. Vì $M, N$ là trung điểm của $AB, AC$ nên $MN$ là đường trung bình của $\\triangle ABC$, do đó $MN = \\frac{BC}{2} = 5\\text{ cm}$.',
    svgIllustration: TriangleMidpointsSVG
  },
  {
    id: 'q4',
    type: 'multiple_choice',
    text: 'Hàm số nào sau đây có đồ thị đi qua gốc tọa độ $O(0;0)$?',
    options: ['$y = 2x + 1$', '$y = -3x$', '$y = x - 2$', '$y = 5$'],
    correctAnswer: '$y = -3x$',
    explanation: 'Đồ thị hàm số đi qua gốc tọa độ khi $x = 0$ thì $y = 0$. Chỉ có hàm số $y = -3x$ thỏa mãn điều kiện này.'
  },
  {
    id: 'q5',
    type: 'true_false',
    text: 'Cho đường thẳng $(d): y = x + 3$. Xét tính đúng hay sai của các khẳng định sau:',
    explanation: 'Hệ số góc của $(d)$ là $1$. Thay $x = -3$ vào $(d)$ ta được $y = 0$ nên $(d)$ đi qua $A(-3; 0)$. $(d)$ song song với $y = x - 7$ vì có cùng hệ số góc $a = 1$. Hàm số $y = x + 3$ đồng biến vì $a = 1 > 0$.',
    statements: [
      { id: 's1', text: 'Hệ số góc của $(d)$ là $3$.', isTrue: false, explanation: 'Hệ số góc là $1$, không phải $3$.' },
      { id: 's2', text: 'Đồ thị hàm số đi qua điểm $A(-3; 0)$.', isTrue: true, explanation: 'Thay $x = -3$ vào $y = x + 3$ ta được $y = 0$.' },
      { id: 's3', text: 'Đường thẳng $(d)$ song song với đường thẳng $y = x - 7$.', isTrue: true, explanation: 'Hai đường thẳng có cùng hệ số góc $a = 1$ và tung độ gốc khác nhau.' },
      { id: 's4', text: 'Hàm số $y = x + 3$ là hàm số nghịch biến.', isTrue: false, explanation: 'Hàm số đồng biến vì hệ số góc $a = 1 > 0$.' }
    ]
  },
  {
    id: 'q6',
    type: 'true_false',
    text: 'Cho hình thang $ABCD$ ($AB // CD$), gọi $E, F$ lần lượt là trung điểm của $AD$ và $BC$. Biết $AB = 6\\text{ cm}, CD = 14\\text{ cm}$.',
    explanation: 'Đoạn thẳng nối trung điểm hai cạnh bên của hình thang là đường trung bình của hình thang. Đường trung bình song song với hai đáy và bằng nửa tổng hai đáy: $EF = \\frac{6 + 14}{2} = 10\\text{ cm}$.',
    svgIllustration: TrapezoidMidpointsSVG,
    statements: [
      { id: 's1', text: '$EF$ là đường trung bình của hình thang $ABCD$.', isTrue: true, explanation: 'Theo định nghĩa đường trung bình của hình thang.' },
      { id: 's2', text: '$EF$ song song với $AB$ và $CD$.', isTrue: true, explanation: 'Tính chất đường trung bình của hình thang.' },
      { id: 's3', text: 'Độ dài $EF = 8\\text{ cm}$.', isTrue: false, explanation: '$EF = \\frac{6 + 14}{2} = 10\\text{ cm}$, không phải $8\\text{ cm}$.' },
      { id: 's4', text: '$EF = \\frac{AB + CD}{2}$.', isTrue: true, explanation: 'Đây là công thức tính độ dài đường trung bình của hình thang.' }
    ]
  },
  {
    id: 'q7',
    type: 'short_answer',
    text: 'Tìm tung độ giao điểm của đường thẳng $y = -2x + 4$ với trục tung.',
    correctAnswer: '4',
    explanation: 'Giao điểm với trục tung có hoành độ $x = 0$. Thay $x = 0$ vào hàm số ta được $y = 4$.'
  },
  {
    id: 'q8',
    type: 'short_answer',
    text: 'Một tòa nhà cao $24\\text{ m}$ đổ bóng trên mặt đất dài $16\\text{ m}$. Cùng thời điểm đó, một người thợ cắm một cái sào thẳng đứng có bóng dài $1,2\\text{ m}$. Tính chiều cao của cái sào đó.',
    correctAnswer: '1.8',
    explanation: 'Cùng một thời điểm, tỉ số giữa chiều cao và chiều dài bóng của các vật thẳng đứng là bằng nhau. Gọi chiều cao cái sào là $h$, ta có $\\frac{24}{16} = \\frac{h}{1.2} \\Rightarrow h = \\frac{24 \\times 1.2}{16} = 1.8\\text{ m}$.'
  }
];
