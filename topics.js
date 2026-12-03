/* Topic data copied from the desktop semantic search prototype (feat/semantic-search-prototype, index.html):
   DN domains, ST standards [id, title, domain, grade, keywords], EX examples, DESC descriptions, NONMATH words. */
const DN = {
  N: 'Number & Quantity',
  RP: 'Ratios & Proportional Relationships',
  NS: 'The Number System',
  EE: 'Expressions & Equations',
  F: 'Functions',
  G: 'Geometry',
  SP: 'Statistics & Probability',
  A: 'Algebra',
};
const ST = [
  [
    '8.NS.A.1',
    'Rational vs. irrational numbers',
    'NS',
    '8th',
    ['irrational', 'rational', 'repeating decimal', 'decimal', 'real number'],
  ],
  [
    '8.NS.A.2',
    'Estimating numbers like √2 and π',
    'NS',
    '8th',
    ['estimate', 'approximate', 'square root of 2', 'pi', 'π'],
  ],
  [
    '8.EE.A.1',
    'Exponent rules, including negative exponents',
    'EE',
    '8th',
    ['exponent', 'exponents', 'power', 'powers', 'negative exponent', 'squared', 'cubed'],
  ],
  [
    '8.EE.A.2',
    'Square roots and cube roots',
    'EE',
    '8th',
    ['square root', 'cube root', 'root', 'roots', '√', 'perfect square'],
  ],
  [
    '8.EE.A.3',
    'Scientific notation',
    'EE',
    '8th',
    [
      'scientific notation',
      'scientific',
      'big numbers',
      'small numbers',
      'times 10',
      'power of 10',
    ],
  ],
  [
    '8.EE.A.4',
    'Calculating with scientific notation',
    'EE',
    '8th',
    ['scientific notation', 'scientific', 'calculate'],
  ],
  [
    '8.EE.B.5',
    'Slope as a rate',
    'EE',
    '8th',
    ['slope', 'rate', 'unit rate', 'proportional', 'speed', 'steep'],
  ],
  [
    '8.EE.B.6',
    'Slope and y = mx + b',
    'EE',
    '8th',
    [
      'y=mx+b',
      'mx+b',
      'mx + b',
      'slope',
      'intercept',
      'y-intercept',
      'line equation',
      'graphing lines',
    ],
  ],
  [
    '8.EE.C.7',
    'Solving equations with x on both sides',
    'EE',
    '8th',
    [
      'equation',
      'equations',
      'solve',
      'solving',
      'x on both sides',
      'both sides',
      'variable',
      'solve for x',
      'linear equation',
    ],
  ],
  [
    '8.EE.C.8',
    'Systems of two equations',
    'EE',
    '8th',
    ['system', 'systems', 'two equations', 'substitution', 'elimination', 'intersect'],
  ],
  [
    '8.F.A.1',
    'What a function is',
    'F',
    '8th',
    ['function', 'functions', 'input', 'output', 'relation'],
  ],
  [
    '8.F.A.2',
    'Comparing functions in tables, graphs and equations',
    'F',
    '8th',
    ['compare functions', 'function table', 'function graph', 'functions'],
  ],
  [
    '8.F.A.3',
    'Linear vs. nonlinear functions',
    'F',
    '8th',
    ['linear', 'nonlinear', 'non-linear', 'curve'],
  ],
  [
    '8.F.B.4',
    'Writing a function from a real situation',
    'F',
    '8th',
    ['word problem', 'word problems', 'model', 'rate of change', 'initial value'],
  ],
  [
    '8.F.B.5',
    'Reading graphs of real situations',
    'F',
    '8th',
    ['graph', 'graphs', 'reading graphs', 'increasing', 'decreasing', 'sketch'],
  ],
  [
    '8.G.A.1',
    'Rotations, reflections and translations',
    'G',
    '8th',
    [
      'rotation',
      'rotate',
      'reflection',
      'reflect',
      'translation',
      'translate',
      'transformation',
      'transformations',
      'flip',
      'slide',
    ],
  ],
  ['8.G.A.2', 'Congruent shapes', 'G', '8th', ['congruent', 'congruence', 'same shape']],
  [
    '8.G.A.3',
    'Moving shapes on the coordinate plane',
    'G',
    '8th',
    ['coordinate', 'coordinates', 'dilation', 'transformation'],
  ],
  ['8.G.A.4', 'Similar shapes', 'G', '8th', ['similar', 'similarity', 'dilation', 'scale factor']],
  [
    '8.G.A.5',
    'Angles in triangles and with parallel lines',
    'G',
    '8th',
    ['angle', 'angles', 'parallel', 'transversal', 'triangle sum', 'exterior angle'],
  ],
  [
    '8.G.B.6',
    'Why the Pythagorean theorem works',
    'G',
    '8th',
    ['pythagorean', 'pythagoras', 'a2+b2', 'a²+b²', 'proof', 'converse'],
  ],
  [
    '8.G.B.7',
    'Finding missing sides of right triangles',
    'G',
    '8th',
    [
      'pythagorean',
      'pythagoras',
      'right triangle',
      'hypotenuse',
      'missing side',
      'triangle',
      'triangles',
    ],
  ],
  [
    '8.G.B.8',
    'Distance between two points on a graph',
    'G',
    '8th',
    ['distance', 'two points', 'coordinate plane'],
  ],
  [
    '8.G.C.9',
    'Volume of cylinders, cones and spheres',
    'G',
    '8th',
    ['volume', 'cylinder', 'cone', 'sphere', '3d'],
  ],
  [
    '8.SP.A.1',
    'Scatter plots and patterns in data',
    'SP',
    '8th',
    ['scatter', 'scatter plot', 'data', 'correlation', 'pattern'],
  ],
  [
    '8.SP.A.2',
    'Drawing a line of best fit',
    'SP',
    '8th',
    ['best fit', 'trend line', 'line of best fit', 'regression'],
  ],
  [
    '8.SP.A.3',
    'Predicting with a line of best fit',
    'SP',
    '8th',
    ['predict', 'prediction', 'best fit'],
  ],
  ['8.SP.A.4', 'Two-way tables', 'SP', '8th', ['two-way', 'two way', 'table', 'frequency']],
  [
    '6.RP.A.3',
    'Ratio tables, percents and unit conversions',
    'RP',
    '6th',
    ['ratio', 'ratios', 'ratio table', 'convert', 'conversion', 'units'],
  ],
  [
    '6.NS.A.1',
    'Dividing fractions by fractions',
    'NS',
    '6th',
    ['fraction', 'fractions', 'divide fractions', 'dividing fractions', 'denominator'],
  ],
  ['6.EE.B.7', 'One-step equations', 'EE', '6th', ['one-step', 'one step', 'equation', 'solve']],
  [
    '6.G.A.1',
    'Area of triangles and other polygons',
    'G',
    '6th',
    ['area', 'polygon', 'triangle area', 'trapezoid'],
  ],
  [
    '6.SP.B.5',
    'Mean, median and range',
    'SP',
    '6th',
    ['mean', 'median', 'mode', 'average', 'range'],
  ],
  [
    '7.RP.A.3',
    'Percent problems: tax, tips and discounts',
    'RP',
    '7th',
    ['percent', 'percentage', 'discount', 'tax', 'tip', '%'],
  ],
  [
    '7.NS.A.1',
    'Adding and subtracting negative numbers',
    'NS',
    '7th',
    ['negative', 'negatives', 'integer', 'integers', 'minus'],
  ],
  [
    '7.EE.B.4',
    'Two-step equations and inequalities',
    'EE',
    '7th',
    ['two-step', 'two step', 'inequality', 'inequalities', 'equation'],
  ],
  [
    '7.G.B.4',
    'Circles: area and circumference',
    'G',
    '7th',
    ['circle', 'circles', 'circumference', 'radius', 'diameter'],
  ],
  [
    '7.SP.C.5',
    'What probability means',
    'SP',
    '7th',
    ['probability', 'chance', 'likely', 'dice', 'coin'],
  ],
  [
    'A-REI.B.4',
    'Solving quadratic equations',
    'A',
    '11th',
    ['quadratic', 'quadratics', 'x squared', 'x²', 'parabola'],
  ],
  [
    'A-SSE.A.2',
    'Factoring expressions',
    'A',
    '9th',
    ['factor', 'factoring', 'factorise', 'factorize'],
  ],
  [
    'N-RN.A.2',
    'Rational exponents',
    'N',
    '11th',
    ['rational exponent', 'fractional exponent', 'fraction exponent'],
  ],
  [
    'A-CED.A.1',
    'Writing equations to solve problems',
    'A',
    '9th',
    ['write an equation', 'word problem', 'model'],
  ],
  [
    'A-REI.C.6',
    'Systems of linear equations',
    'A',
    '9th',
    ['system', 'systems', 'substitution', 'elimination'],
  ],
  ['F-IF.A.2', 'Function notation', 'F', '9th', ['f(x)', 'function notation', 'evaluate']],
  [
    'F-LE.A.1',
    'Linear vs. exponential growth',
    'F',
    '9th',
    ['exponential', 'growth', 'doubling', 'decay'],
  ],
  [
    'F-IF.C.7',
    'Graphing quadratic functions',
    'F',
    '11th',
    ['parabola', 'vertex', 'quadratic graph'],
  ],
  [
    'G-SRT.C.8',
    'Right-triangle trigonometry',
    'G',
    '10th',
    ['sine', 'cosine', 'tangent', 'sin', 'cos', 'tan', 'trig', 'trigonometry'],
  ],
  [
    'G-C.A.2',
    'Angles and arcs in circles',
    'G',
    '10th',
    ['arc', 'inscribed angle', 'chord', 'tangent line'],
  ],
  ['S-ID.B.6', 'Fitting a line to data', 'SP', '9th', ['regression', 'best fit', 'residual']],
  [
    'A-REI.B.3',
    'Solving linear equations and inequalities',
    'A',
    '9th',
    ['linear equation', 'inequality', 'solve for x'],
  ],
  [
    'F-IF.B.4',
    'Reading key features of a graph',
    'F',
    '9th',
    ['intercept', 'maximum', 'minimum', 'increasing', 'key features'],
  ],
  [
    'G-CO.A.5',
    'Transformations and congruence proofs',
    'G',
    '10th',
    ['transformation', 'congruence', 'proof', 'rigid motion'],
  ],
  [
    'G-SRT.B.5',
    'Similar triangles and proofs',
    'G',
    '10th',
    ['similar triangles', 'similarity', 'proof'],
  ],
  [
    'G-GPE.B.4',
    'Proofs with coordinates',
    'G',
    '10th',
    ['coordinate proof', 'slope', 'distance formula'],
  ],
  [
    'G-GMD.A.3',
    'Volume of cylinders, pyramids, cones and spheres',
    'G',
    '10th',
    ['volume', 'pyramid', 'cone', 'sphere', 'cylinder'],
  ],
  [
    'A-APR.B.2',
    'Polynomial division and the remainder theorem',
    'A',
    '11th',
    ['polynomial', 'remainder theorem', 'synthetic division'],
  ],
  ['F-BF.B.4', 'Inverse functions', 'F', '11th', ['inverse', 'inverse function']],
  ['F-LE.A.4', 'Logarithms', 'F', '11th', ['log', 'logarithm', 'logarithms']],
  [
    'F-TF.A.2',
    'The unit circle',
    'F',
    '12th',
    ['unit circle', 'radian', 'radians', 'trig functions'],
  ],
  [
    'F-TF.A.4',
    'Symmetry and periods of sine and cosine',
    'F',
    '12th',
    ['symmetry', 'periodic', 'period', 'periodicity', 'even function', 'odd function'],
  ],
  [
    'F-TF.B.5',
    'Modeling with sine and cosine',
    'F',
    '12th',
    ['periodic', 'sine graph', 'cosine graph', 'amplitude'],
  ],
  [
    'S-CP.A.2',
    'Independent events and conditional probability',
    'SP',
    '12th',
    ['conditional probability', 'independent', 'given that'],
  ],
  [
    'S-IC.B.4',
    'Margin of error from a sample',
    'SP',
    '12th',
    ['margin of error', 'survey', 'confidence'],
  ],
  [
    'S-ID.A.4',
    'Normal distributions',
    'SP',
    '12th',
    ['normal distribution', 'bell curve', 'standard deviation', 'z-score'],
  ],
  // Rest of 6th and 7th grade (from the coherence map, plain titles)
  ['6.RP.A.1', 'What a ratio is', 'RP', '6th', ['ratio']],
  ['6.RP.A.2', 'Unit rates (how much for one)', 'RP', '6th', ['unit rate', 'per']],
  ['6.NS.B.2', 'Long division with big numbers', 'NS', '6th', ['long division', 'divide']],
  [
    '6.NS.B.3',
    'Adding, subtracting, multiplying and dividing decimals',
    'NS',
    '6th',
    ['decimal', 'decimals'],
  ],
  [
    '6.NS.B.4',
    'Greatest common factor and least common multiple',
    'NS',
    '6th',
    ['gcf', 'lcm', 'common factor', 'common multiple'],
  ],
  [
    '6.NS.C.5',
    'Positive and negative numbers in real life',
    'NS',
    '6th',
    ['negative', 'below zero'],
  ],
  [
    '6.NS.C.6',
    'Number lines and the coordinate plane',
    'NS',
    '6th',
    ['number line', 'coordinate plane'],
  ],
  ['6.NS.C.7', 'Comparing numbers and absolute value', 'NS', '6th', ['absolute value', 'compare']],
  [
    '6.NS.C.8',
    'Finding distances on the coordinate plane',
    'NS',
    '6th',
    ['distance', 'coordinate plane'],
  ],
  ['6.EE.A.1', 'Exponents (like 2³)', 'EE', '6th', ['exponent', 'power']],
  [
    '6.EE.A.2',
    'Writing and reading expressions with letters',
    'EE',
    '6th',
    ['expression', 'expressions', 'variable'],
  ],
  [
    '6.EE.A.3',
    'Rewriting expressions to make equivalent ones',
    'EE',
    '6th',
    ['equivalent', 'distributive'],
  ],
  [
    '6.EE.A.4',
    'Telling if two expressions are equal',
    'EE',
    '6th',
    ['equivalent', 'equal expressions'],
  ],
  ['6.EE.B.5', 'What it means to solve an equation', 'EE', '6th', ['solve', 'solution']],
  ['6.EE.B.6', 'Using a letter for an unknown number', 'EE', '6th', ['variable', 'unknown']],
  [
    '6.EE.B.8',
    'Inequalities (greater than, less than)',
    'EE',
    '6th',
    ['inequality', 'greater than', 'less than'],
  ],
  ['6.EE.C.9', 'Variables that depend on each other', 'EE', '6th', ['dependent', 'independent']],
  ['6.G.A.2', 'Volume of boxes with fraction sides', 'G', '6th', ['volume', 'prism', 'box']],
  ['6.G.A.3', 'Drawing shapes on the coordinate plane', 'G', '6th', ['coordinate', 'polygon']],
  ['6.G.A.4', 'Nets and surface area', 'G', '6th', ['net', 'nets', 'surface area']],
  ['6.SP.A.1', 'What makes a statistical question', 'SP', '6th', ['statistical question']],
  [
    '6.SP.A.2',
    'Describing data: center, spread and shape',
    'SP',
    '6th',
    ['center', 'spread', 'distribution'],
  ],
  [
    '6.SP.A.3',
    'Average vs. how spread out data is',
    'SP',
    '6th',
    ['average', 'spread', 'variability'],
  ],
  [
    '6.SP.B.4',
    'Dot plots, histograms and box plots',
    'SP',
    '6th',
    ['dot plot', 'histogram', 'box plot'],
  ],
  ['7.RP.A.1', 'Unit rates with fractions', 'RP', '7th', ['unit rate', 'fraction']],
  [
    '7.RP.A.2',
    'Spotting and graphing proportional relationships',
    'RP',
    '7th',
    ['proportional', 'proportion', 'constant of proportionality'],
  ],
  [
    '7.NS.A.2',
    'Multiplying and dividing negative numbers',
    'NS',
    '7th',
    ['negative', 'multiply negatives', 'divide negatives'],
  ],
  [
    '7.NS.A.3',
    'Word problems with negative numbers and fractions',
    'NS',
    '7th',
    ['word problem', 'negative', 'fraction'],
  ],
  [
    '7.EE.A.1',
    'Simplifying and expanding expressions',
    'EE',
    '7th',
    ['simplify', 'expand', 'combine like terms', 'like terms'],
  ],
  [
    '7.EE.A.2',
    'Rewriting expressions to understand a problem',
    'EE',
    '7th',
    ['rewrite', 'expression'],
  ],
  ['7.EE.B.3', 'Multi-step word problems', 'EE', '7th', ['multi-step', 'word problem']],
  ['7.G.A.1', 'Scale drawings and maps', 'G', '7th', ['scale drawing', 'map', 'scale']],
  [
    '7.G.A.2',
    'Drawing triangles from given sides and angles',
    'G',
    '7th',
    ['construct', 'triangle'],
  ],
  [
    '7.G.A.3',
    'Slicing 3D shapes (cross-sections)',
    'G',
    '7th',
    ['cross section', 'cross-section', 'slice'],
  ],
  [
    '7.G.B.5',
    'Angle pairs: complementary, supplementary, vertical',
    'G',
    '7th',
    ['complementary', 'supplementary', 'vertical angles'],
  ],
  [
    '7.G.B.6',
    'Area, volume and surface area problems',
    'G',
    '7th',
    ['area', 'volume', 'surface area'],
  ],
  ['7.SP.A.1', 'Why random samples work', 'SP', '7th', ['sample', 'random sample', 'population']],
  ['7.SP.A.2', 'Making predictions from a sample', 'SP', '7th', ['sample', 'predict']],
  ['7.SP.B.3', 'Comparing two sets of data', 'SP', '7th', ['compare data']],
  ['7.SP.B.4', 'Comparing groups with mean and spread', 'SP', '7th', ['mean', 'mad', 'spread']],
  [
    '7.SP.C.6',
    'Probability from experiments',
    'SP',
    '7th',
    ['experiment', 'experimental probability'],
  ],
  ['7.SP.C.7', 'Building probability models', 'SP', '7th', ['probability model']],
  [
    '7.SP.C.8',
    'Probability of two or more events',
    'SP',
    '7th',
    ['compound', 'tree diagram', 'two events'],
  ],
];
const EX = {
  '8.NS.A.1': 'Is 0.333… rational? What about √5?',
  '8.NS.A.2': '√2 is between 1.4 and 1.5. Which one is it closer to?',
  '8.EE.A.1': 'Simplify 3⁴ · 3⁻²',
  '8.EE.A.2': 'Solve x² = 49 and x³ = 27',
  '8.EE.A.3': 'Write 4,500,000 in scientific notation',
  '8.EE.A.4': '(3 × 10⁴) × (2 × 10³) = ?',
  '8.EE.B.5': 'A car drives 120 miles in 2 hours. What is the slope of its distance graph?',
  '8.EE.B.6': 'A line goes through (0, 2) and (1, 5). Write it as y = mx + b',
  '8.EE.C.7': 'Solve for x: 3x + 5 = 2x − 7',
  '8.EE.C.8': 'Solve together: y = 2x + 1 and y = −x + 7',
  '8.F.A.1': 'Is {(1, 2), (1, 5), (3, 4)} a function?',
  '8.F.A.2': 'Which grows faster: y = 3x, or the table (0, 1), (1, 3), (2, 5)?',
  '8.F.A.3': 'Is y = x² linear? What about y = 4x − 1?',
  '8.F.B.4': 'A gym costs $20 to join plus $10 a month. Write the cost as a function',
  '8.F.B.5': 'Sketch a graph that rises fast, then levels off',
  '8.G.A.1': 'Reflect triangle ABC across the y-axis',
  '8.G.A.2': 'Can you rotate one triangle to land exactly on the other?',
  '8.G.A.3': 'Move the point (2, 3) right 4 and down 1',
  '8.G.A.4': 'Scale a 3 × 5 rectangle by a factor of 2',
  '8.G.A.5': 'Two angles of a triangle are 50° and 60°. Find the third',
  '8.G.B.6': 'Why do sides 3, 4 and 5 always make a right triangle?',
  '8.G.B.7': 'The legs are 6 and 8. How long is the hypotenuse?',
  '8.G.B.8': 'How far apart are (1, 2) and (4, 6)?',
  '8.G.C.9': 'Find the volume of a cylinder with radius 3 and height 10',
  '8.SP.A.1': 'Plot hours studied against test scores. Do you see a pattern?',
  '8.SP.A.2': 'Draw the line that best fits these points',
  '8.SP.A.3': 'Using y = 5x + 50, predict the score for 6 hours of study',
  '8.SP.A.4': 'Do students who play sports prefer math? Read the two-way table',
  '6.RP.A.3': '3 cups of flour make 2 cakes. How much for 8 cakes?',
  '6.NS.A.1': '2/3 ÷ 1/4 = ?',
  '6.EE.B.7': 'Solve x + 9 = 15',
  '6.G.A.1': 'Find the area of a triangle with base 10 and height 6',
  '6.SP.B.5': 'Find the mean and median of 4, 7, 7, 9, 13',
  '7.RP.A.3': 'A $40 shirt is 25% off. What do you pay?',
  '7.NS.A.1': '−8 + 5 = ? and 3 − (−6) = ?',
  '7.EE.B.4': 'Solve 2x + 3 = 11, then 2x + 3 > 11',
  '7.G.B.4': 'Find the area of a circle with radius 5',
  '7.SP.C.5': 'What is the chance of rolling a 6 on one die?',
  'A-REI.B.4': 'Solve x² − 5x + 6 = 0',
  'A-SSE.A.2': 'Factor x² − 9',
  'A-REI.B.3': 'Solve 3(x \u2212 2) \u2264 12',
  'F-IF.B.4': 'Where does this graph reach its highest point, and when does it cross zero?',
  'G-CO.A.5': 'Which moves take triangle ABC onto triangle DEF?',
  'G-SRT.B.5': 'Prove the two triangles are similar, then find the missing side',
  'G-GPE.B.4': 'Use slopes to prove ABCD is a parallelogram',
  'G-GMD.A.3': 'Find the volume of a cone with radius 4 and height 9',
  'A-APR.B.2': 'What is the remainder when x\u00b3 \u2212 2x + 1 is divided by x \u2212 1?',
  'F-BF.B.4': 'Find the inverse of f(x) = 2x + 6',
  'F-LE.A.4': 'Solve 3 \u00b7 10^x = 300',
  'F-TF.A.2': 'What are sin and cos at 90\u00b0 on the unit circle?',
  'F-TF.A.4': 'Is cos(\u2212x) the same as cos(x)? What is the period of sin(2x)?',
  'F-TF.B.5': 'Write a sine function for a tide that rises and falls every 12 hours',
  'S-CP.A.2': 'Are getting heads and rolling a 6 independent events?',
  'S-IC.B.4': 'A poll of 400 people says 52% \u00b1 5%. What does the \u00b1 mean?',
  'S-ID.A.4': 'Test scores average 70 with a spread of 10. What share scored above 80?',
  'N-RN.A.2': 'Rewrite 8^(2/3) without a fraction exponent',
  'A-CED.A.1': 'A phone plan is $30 plus $5 per GB. When does the bill reach $60?',
  'A-REI.C.6': 'Solve together: 2x + y = 7 and x − y = 2',
  'F-IF.A.2': 'If f(x) = 3x − 2, what is f(4)?',
  'F-LE.A.1': 'Which grows faster: adding 5 each year, or doubling each year?',
  'F-IF.C.7': 'Graph y = x² − 4x + 3 and find its vertex',
  'G-SRT.C.8': 'A 10 ft ladder leans at 60° to the ground. How high does it reach?',
  'G-C.A.2': 'An inscribed angle cuts off an 80° arc. How big is the angle?',
  'S-ID.B.6': 'Fit a line to the data and use it to predict the next value',
  '6.RP.A.1': 'There are 3 cats for every 5 dogs. Write the ratio of cats to dogs.',
  '6.RP.A.2': '4 notebooks cost $10. How much does 1 notebook cost?',
  '6.NS.B.2': 'Divide 8,736 ÷ 24',
  '6.NS.B.3': 'Find 12.6 × 0.4 and 7.5 ÷ 0.25',
  '6.NS.B.4': 'Find the GCF and LCM of 12 and 18',
  '6.NS.C.5': 'A diver is 30 ft below sea level. Write it as a number.',
  '6.NS.C.6': 'Plot the point (−3, 4) on the coordinate plane',
  '6.NS.C.7': 'Which is greater: −7 or −2? What is |−7|?',
  '6.NS.C.8': 'How far apart are (2, 5) and (2, −3)?',
  '6.EE.A.1': 'Find the value of 2³ + 4²',
  '6.EE.A.2': 'Write "5 more than a number n" as an expression',
  '6.EE.A.3': 'Rewrite 3(x + 4) without parentheses',
  '6.EE.A.4': 'Are y + y + y and 3y the same?',
  '6.EE.B.5': 'Is x = 4 a solution of 2x + 1 = 9?',
  '6.EE.B.6': 'Sam has some marbles plus 7 more. Write an expression.',
  '6.EE.B.8': 'You must be at least 48 in tall to ride. Write it as an inequality.',
  '6.EE.C.9': 'You earn $8 per hour. Write an equation for pay p after h hours.',
  '6.G.A.2': 'Find the volume of a box that is 2½ × 3 × 4 in',
  '6.G.A.3': 'Draw the rectangle with corners (1, 1), (5, 1), (5, 3), (1, 3)',
  '6.G.A.4': 'Find the surface area of a 2 × 3 × 4 box using its net',
  '6.SP.A.1': 'Is "How tall are students in my class?" a statistical question?',
  '6.SP.A.2': 'Describe the data 2, 3, 3, 4, 10: where is the center and what stands out?',
  '6.SP.A.3': 'Two classes both average 80. Why might their scores still look different?',
  '6.SP.B.4': 'Make a box plot of 3, 5, 6, 8, 9, 12, 15',
  '7.RP.A.1': 'You walk ½ mile in ¼ hour. What is your speed in miles per hour?',
  '7.RP.A.2': 'Is the table x: 1, 2, 3 → y: 4, 8, 12 proportional?',
  '7.NS.A.2': 'Find (−6) × (−4) and (−20) ÷ 5',
  '7.NS.A.3': 'The temperature drops 3½° each hour for 4 hours. What is the change?',
  '7.EE.A.1': 'Simplify 4(x − 2) + 3x',
  '7.EE.A.2': 'Why does a + 0.05a mean the same as 1.05a?',
  '7.EE.B.3': 'A $25 shirt is 20% off, then you pay 8% tax. What do you pay?',
  '7.G.A.1': 'On a map, 1 cm = 5 km. How far is 7 cm on the map?',
  '7.G.A.2': 'Can you draw a triangle with sides 3, 4 and 9 cm?',
  '7.G.A.3': 'What shape do you get when you slice a cylinder straight across?',
  '7.G.B.5': 'Two angles are supplementary. One is 65°. Find the other.',
  '7.G.B.6': 'Find the surface area and volume of a 3 × 4 × 5 box',
  '7.SP.A.1': 'Why is asking only the soccer team a bad sample for the whole school?',
  '7.SP.A.2': '12 of 50 sampled students like jazz. About how many of 600 do?',
  '7.SP.B.3': 'Team A heights vary by 4 in, Team B by 9 in. Which is more consistent?',
  '7.SP.B.4': 'Compare the mean test scores of two classes and their spread',
  '7.SP.C.6': 'You roll a die 60 times and get 14 sixes. What is the experimental probability?',
  '7.SP.C.7': 'What is the probability of picking a red marble from 3 red and 7 blue?',
  '7.SP.C.8': 'Flip a coin and roll a die. What is P(heads and 6)?',
};
const DESC = {
  '8.NS.A.1':
    'Learn the difference between rational numbers, which can be written as a fraction, and irrational numbers, which cannot. You will see why every rational number has a decimal that ends or repeats, and turn repeating decimals back into fractions.',
  '8.NS.A.2':
    'Estimate irrational numbers like √2 and π by placing them between two decimals you know. You will use these estimates to compare numbers, put them on a number line and check if an answer makes sense.',
  '8.EE.A.1':
    'Practice the rules for multiplying, dividing and raising powers, including zero and negative exponents. You will use them to simplify expressions like 3⁴ · 3⁻² quickly and without a calculator.',
  '8.EE.A.2':
    'Use square roots and cube roots to solve equations like x² = 49 and x³ = 27. You will also learn the perfect squares and cubes by heart and see why √2 is irrational.',
  '8.EE.A.3':
    'Write very large and very small numbers using powers of 10, like 4.5 × 10⁶. You will compare numbers in this form and say how many times bigger one is than another.',
  '8.EE.A.4':
    'Add, subtract, multiply and divide numbers written in scientific notation. You will choose sensible units for real measurements, like distances in space or the size of a cell, and read calculator output.',
  '8.EE.B.5':
    'See slope as a rate of change, like speed or price per item. You will graph proportional relationships and compare two of them shown in different ways, such as a table and an equation.',
  '8.EE.B.6':
    'Learn why the slope is the same between any two points on a line, and write lines as y = mx + b. You will connect m to the steepness and b to where the line crosses the y-axis.',
  '8.EE.C.7':
    'Solve equations with the unknown on both sides, combining like terms and using the distributive property. You will also spot when an equation has one solution, no solution or infinitely many.',
  '8.EE.C.8':
    'Solve two equations at the same time by graphing, substitution or elimination. You will see what one, none or infinitely many solutions look like on a graph and use systems to solve word problems.',
  '8.F.A.1':
    'Learn that a function gives exactly one output for each input. You will check tables, graphs and mappings to decide if they show a function and read inputs and outputs from them.',
  '8.F.A.2':
    'Compare two functions shown in different ways, like a table and a graph or an equation and a story. You will decide which one grows faster or starts higher.',
  '8.F.A.3':
    'Tell linear functions, whose graphs are straight lines, from nonlinear ones. You will recognize y = mx + b as linear and see examples like area of a square that are not.',
  '8.F.B.4':
    'Build a linear function from a real situation, a table or two points. You will find the rate of change and the starting value and explain what each one means in context.',
  '8.F.B.5':
    'Describe how two quantities change by reading a graph, such as where it rises, falls or stays flat. You will also sketch a graph that matches a story.',
  '8.G.A.1':
    'Explore rotations, reflections and translations and what stays the same when a shape moves. You will see that lengths and angles do not change and parallel lines stay parallel.',
  '8.G.A.2':
    'Learn that two shapes are congruent when one can be moved onto the other with turns, flips and slides. You will describe the moves that map one shape onto another.',
  '8.G.A.3':
    'Move, flip, turn and resize shapes on the coordinate plane and track what happens to the coordinates. You will write rules like (x, y) → (x + 3, y − 2).',
  '8.G.A.4':
    'Learn that similar shapes have the same form but can be different sizes. You will describe the moves and dilations that map one onto the other and find the scale factor.',
  '8.G.A.5':
    'Find missing angles in triangles and where a line crosses two parallel lines. You will also see why the angles of a triangle always add to 180°.',
  '8.G.B.6':
    'Understand why a² + b² = c² works for every right triangle using a picture proof. You will also use the converse to test if a triangle is a right triangle.',
  '8.G.B.7':
    'Use the Pythagorean theorem to find a missing side of a right triangle. You will solve real problems in 2D and 3D, like the length of a ladder or the diagonal of a box.',
  '8.G.B.8':
    'Find the distance between two points on a graph by drawing a right triangle and using the Pythagorean theorem. You will practice with points in all four quadrants.',
  '8.G.C.9':
    'Use the formulas for the volume of cylinders, cones and spheres. You will solve real problems, like how much water fits in a tank or how much ice cream fits in a cone.',
  '8.SP.A.1':
    'Make scatter plots from two sets of data and look for patterns. You will describe clusters, outliers and whether the relationship is positive, negative, linear or not.',
  '8.SP.A.2':
    'Draw a straight line that follows the trend in a scatter plot. You will judge how well the line fits by looking at how close the points are to it.',
  '8.SP.A.3':
    'Use the equation of a line of best fit to make predictions. You will explain what the slope and the starting value mean, like centimeters grown per year.',
  '8.SP.A.4':
    'Organize data about two categories in a two-way table. You will use relative frequencies to see if the two things seem to be related.',
  '6.RP.A.3':
    'Use ratio tables, tape diagrams and double number lines to solve problems. You will find percents of a number and convert between units like inches and feet.',
  '6.NS.A.1':
    'Divide one fraction by another and understand what the answer means. You will use models and the "multiply by the reciprocal" rule to solve word problems.',
  '6.EE.B.7':
    'Solve equations that take a single step, like x + 9 = 15 or 3x = 12. You will write these equations from word problems and check your answer by substituting it back.',
  '6.G.A.1':
    'Find the area of triangles and other shapes by splitting them into rectangles and triangles. You will use these strategies to solve real problems, like the area of a garden.',
  '6.SP.B.5':
    'Summarize data with the mean, median and range. You will choose which measure describes the data best and explain how an outlier changes the results.',
  '7.RP.A.3':
    'Solve percent problems like discounts, tax, tips and percent increase. You will use proportions and equations to find the part, the whole or the percent.',
  '7.NS.A.1':
    'Add and subtract positive and negative numbers using the number line. You will see why subtracting a number is the same as adding its opposite.',
  '7.EE.B.4':
    'Solve equations and inequalities that take two steps, like 2x + 3 = 11. You will write them from word problems and graph inequality solutions on a number line.',
  '7.G.B.4':
    'Use formulas to find the area and the distance around (circumference) of a circle. You will see how the two formulas are connected and solve real problems with them.',
  '7.SP.C.5':
    'Understand probability as a number from 0 (impossible) to 1 (certain). You will describe events as unlikely, equally likely or likely and place them on that scale.',
  'A-REI.B.4':
    'Solve equations with x² by factoring, completing the square or the quadratic formula. You will choose the fastest method and see when the answers are not real numbers.',
  'A-SSE.A.2':
    'Rewrite expressions in a different form, like factoring x² − 9 into (x − 3)(x + 3). You will spot patterns like difference of squares and perfect square trinomials.',
  'N-RN.A.2':
    'Rewrite expressions with fraction exponents as roots, and the other way around. You will use exponent rules to simplify expressions like 8^(2/3).',
  'A-CED.A.1':
    'Write equations and inequalities that describe a situation, then solve them. You will work with linear, quadratic and simple exponential relationships.',
  'A-REI.C.6':
    'Solve systems of two linear equations by graphing, substitution or elimination. You will focus on pairs of equations and what their solution means in a real problem.',
  'F-IF.A.2':
    'Use function notation like f(x) to name functions and find outputs. You will evaluate f(3) and read what it means in a real situation.',
  'F-LE.A.1':
    'Tell linear growth, which adds the same amount each step, from exponential growth, which multiplies. You will compare them in tables, graphs and real examples like savings.',
  'F-IF.C.7':
    'Graph quadratic functions and find their vertex, axis of symmetry and intercepts. You will see how changing the equation moves and stretches the parabola.',
  'G-SRT.C.8':
    'Use sine, cosine and tangent to find missing sides and angles in right triangles. You will solve real problems like the height of a building from an angle.',
  'G-C.A.2':
    'Find angles and arcs in circles using central, inscribed and tangent relationships. You will use these rules to find missing angles in diagrams.',
  'S-ID.B.6':
    'Fit a line or curve to data and use it to describe the relationship and make predictions. You will look at residuals to judge how good the fit is.',
  'A-REI.B.3':
    'Solve linear equations and inequalities in one variable, including ones with fractions. You will also solve equations with letters for constants, like solving for r in a formula.',
  'F-IF.B.4':
    'Read a graph to find where a function is highest, lowest, increasing or crossing zero. You will connect these features to what is happening in a real situation.',
  'G-CO.A.5':
    'Use slides, flips and turns to show shapes are congruent and write simple proofs. You will describe a sequence of moves that maps one shape onto another.',
  'G-SRT.B.5':
    'Prove triangles are similar and use that to find missing sides and angles. You will use similarity criteria like AA, SAS and SSS.',
  'G-GPE.B.4':
    'Use coordinates, slopes and distances to prove facts about shapes. You will show, for example, that four points form a rectangle or that a triangle is isosceles.',
  'G-GMD.A.3':
    'Use volume formulas for cylinders, pyramids, cones and spheres to solve problems. You will compare shapes and solve design problems with real measurements.',
  'A-APR.B.2':
    'Divide polynomials and use the remainder theorem to find factors. You will see that if p(a) = 0, then (x − a) is a factor of p(x).',
  'F-BF.B.4':
    'Find the function that undoes another function. You will solve for the inverse, check it by composing the two and see how their graphs mirror each other.',
  'F-LE.A.4':
    'Use logarithms to solve equations where the unknown is in the exponent. You will use them in real problems like how long it takes money to double.',
  'F-TF.A.2':
    'Use the unit circle to find sine and cosine for any angle. You will see how the values repeat and where they are positive or negative.',
  'F-TF.A.4': 'Use the unit circle to explain why sine and cosine are symmetric and repeat.',
  'F-TF.B.5':
    'Use sine and cosine to model things that repeat, like tides or seasons. You will choose the amplitude, period and midline to match real data.',
  'S-CP.A.2':
    'Decide if two events affect each other and find the probability of both happening. You will use P(A and B) = P(A) · P(B) to test for independence.',
  'S-IC.B.4':
    'Use a sample survey to estimate a result and understand the margin of error. You will see how the sample size changes how precise the estimate is.',
  'S-ID.A.4':
    'Use the mean and standard deviation of a bell-shaped distribution to estimate percentages. You will use the 68-95-99.7 rule and z-scores.',
  '6.RP.A.1':
    'Learn what a ratio is and use ratio language to compare two amounts. You will describe relationships like "for every 2 cups of flour, there is 1 cup of sugar".',
  '6.RP.A.2':
    'Find unit rates, like price per item or miles per hour. You will use them to compare deals and decide which option is the better buy.',
  '6.NS.B.2':
    'Divide multi-digit numbers using long division. You will practice the steps until they are fluent and check your answers with multiplication.',
  '6.NS.B.3':
    'Add, subtract, multiply and divide decimals step by step. You will line up place values correctly and use these skills in money and measurement problems.',
  '6.NS.B.4':
    'Find the greatest common factor and least common multiple of two numbers. You will use them to simplify fractions and solve problems about grouping and timing.',
  '6.NS.C.5':
    'Use positive and negative numbers for things like temperature, elevation and money. You will explain what zero means in each situation.',
  '6.NS.C.6':
    'Place numbers on a number line and points on a coordinate plane. You will see how the signs of the coordinates tell you which quadrant a point is in.',
  '6.NS.C.7':
    'Compare and order positive and negative numbers and find absolute value. You will understand absolute value as distance from zero in real situations, like debt.',
  '6.NS.C.8':
    'Find distances between points on the coordinate plane that share an x or y value. You will solve real problems on maps and grids.',
  '6.EE.A.1':
    'Write and find the value of expressions with exponents, like 2³. You will see that an exponent means repeated multiplication.',
  '6.EE.A.2':
    'Write expressions that use letters for numbers, and read what they mean. You will use words like sum, product and quotient and evaluate expressions for given values.',
  '6.EE.A.3':
    'Use properties like the distributive property to make equivalent expressions. You will rewrite 3(2 + x) as 6 + 3x and combine like terms.',
  '6.EE.A.4':
    'Decide if two expressions are equal for every value of the letter. You will test values and use properties to show why y + y + y equals 3y.',
  '6.EE.B.5':
    'Learn that solving an equation means finding the values that make it true. You will test numbers from a set to see which ones are solutions.',
  '6.EE.B.6':
    'Use a letter to stand for an unknown number in a real problem. You will write expressions and equations to describe the situation.',
  '6.EE.B.8':
    'Write inequalities like x > 5 to describe a limit or condition. You will see that inequalities have many solutions and show them on a number line.',
  '6.EE.C.9':
    'Describe how one quantity depends on another, like distance and time. You will use tables, graphs and equations to show the relationship.',
  '6.G.A.2':
    'Find the volume of boxes whose sides are fractions, by packing them with small cubes. You will see why V = l × w × h still works.',
  '6.G.A.3':
    'Draw shapes on the coordinate plane from their corner points. You will find the length of sides that line up with the grid.',
  '6.G.A.4':
    'Unfold 3D shapes into nets made of rectangles and triangles. You will use nets to find the total surface area.',
  '6.SP.A.1':
    'Tell a statistical question, which expects many different answers, from one with a single answer. You will write your own statistical questions.',
  '6.SP.A.2':
    'Describe a set of data by its center, spread and overall shape. You will look for clusters, gaps and values that stand out.',
  '6.SP.A.3':
    'See the difference between a measure of center, which gives one typical value, and a measure of spread, which shows how much values vary.',
  '6.SP.B.4':
    'Show data with dot plots, histograms and box plots. You will choose the right display and read what each one tells you.',
  '7.RP.A.1':
    'Find unit rates when the amounts are fractions, like ½ mile in ¼ hour. You will divide fractions to find the rate for one whole unit.',
  '7.RP.A.2':
    'Decide if two amounts are proportional using tables and graphs. You will find the constant of proportionality and write equations like y = kx.',
  '7.NS.A.2':
    'Multiply and divide positive and negative numbers and learn the sign rules. You will also turn fractions into decimals that end or repeat.',
  '7.NS.A.3':
    'Solve real problems with negative numbers, fractions and decimals. You will use all four operations, like changes in temperature or bank balances.',
  '7.EE.A.1':
    'Add, subtract, factor and expand expressions with rational numbers. You will combine like terms and use the distributive property.',
  '7.EE.A.2':
    'Rewrite an expression to see a problem in a new way. You will see, for example, that a + 0.05a = 1.05a means "increase by 5%".',
  '7.EE.B.3':
    'Solve word problems that take several steps, with whole numbers, fractions and decimals. You will estimate first to check if your answer is reasonable.',
  '7.G.A.1':
    'Use scale drawings and maps to find real lengths and areas. You will also redraw a figure at a different scale.',
  '7.G.A.2':
    'Draw triangles from given sides and angles. You will find out when the conditions give one triangle, more than one or none.',
  '7.G.A.3':
    'Describe the 2D shapes you get when you slice 3D shapes like prisms and pyramids. You will compare slices made in different directions.',
  '7.G.B.5':
    'Use complementary, supplementary, vertical and adjacent angles to find missing angles. You will write and solve simple equations for them.',
  '7.G.B.6':
    'Solve real problems about area, volume and surface area of 2D and 3D shapes. You will work with triangles, quadrilaterals, polygons, cubes and prisms.',
  '7.SP.A.1':
    'Learn why a random sample can represent a whole group, and when a sample is biased. You will judge whether a survey gives fair results.',
  '7.SP.A.2':
    'Use data from a random sample to make predictions about a whole group. You will see how results vary between samples.',
  '7.SP.B.3':
    'Compare two sets of data by looking at their centers and how much they overlap. You will express the difference in terms of the spread.',
  '7.SP.B.4':
    'Compare two groups using the mean, median and measures of spread. You will draw conclusions, like which class did better on a test.',
  '7.SP.C.6':
    'Find probabilities by doing experiments, like rolling a die many times. You will compare the results with what you expected.',
  '7.SP.C.7':
    'Build probability models to predict outcomes. You will compare a model where every outcome is equally likely with one based on experiment data.',
  '7.SP.C.8':
    'Find the probability of two or more events, like flipping a coin and rolling a die. You will use lists, tables and tree diagrams.',
};
const NONMATH = [
  'chemistry',
  'chemical',
  'physics',
  'biology',
  'history',
  'geography',
  'english',
  'essay',
  'spanish',
  'french',
  'cells',
  'atom',
  'molecule',
  'periodic',
  'literature',
  'poem',
  'grammar',
  'química',
  'quimica',
  'física',
  'biologia',
  'história',
];
const QB = {
  EE: [
    ['Solve: 2x + 5 = 13', ['x = 4', 'x = 9', 'x = 6.5', 'x = 3']],
    ['Simplify: 3(x + 2) − x', ['2x + 6', '3x + 2', '2x + 2', '4x + 6']],
    ['What is 5² · 5³?', ['5⁵', '5⁶', '25⁵', '10⁵']],
  ],
  G: [
    ['A triangle has angles of 40° and 70°. What is the third?', ['70°', '80°', '90°', '110°']],
    ['The legs of a right triangle are 3 and 4. The hypotenuse is…', ['5', '6', '7', '25']],
    ['Area of a rectangle 6 by 4?', ['24', '20', '10', '48']],
  ],
  F: [
    ['If y = 2x + 1, what is y when x = 3?', ['7', '6', '5', '9']],
    ['Which is a linear function?', ['y = 3x − 2', 'y = x²', 'y = 2ˣ', 'y = 1/x']],
    ['The slope of y = −4x + 7 is…', ['−4', '7', '4', '−7']],
  ],
  SP: [
    ['Mean of 2, 4, 6, 8?', ['5', '4', '6', '20']],
    ['Probability of heads on a fair coin?', ['1/2', '1/4', '1', '2']],
    ['Median of 3, 9, 4, 7, 5?', ['5', '4', '7', '9']],
  ],
  NS: [
    ['−7 + 3 = ?', ['−4', '−10', '4', '10']],
    ['Which is irrational?', ['√2', '0.5', '3/4', '−6']],
    ['2/3 ÷ 1/3 = ?', ['2', '2/9', '1/2', '6']],
  ],
  RP: [
    ['3 pens cost $6. How much is 1 pen?', ['$2', '$3', '$18', '$0.50']],
    ['25% of 80 is…', ['20', '25', '40', '8']],
    ['A ratio of 2:3 is the same as…', ['4:6', '3:2', '2:5', '6:4']],
  ],
  A: [
    ['Factor: x² − 9', ['(x − 3)(x + 3)', '(x − 9)(x + 1)', '(x − 3)²', 'x(x − 9)']],
    ['Solve: x² = 16', ['x = ±4', 'x = 4', 'x = 8', 'x = 256']],
    ['Solve: 3x − 4 = 2x + 1', ['x = 5', 'x = −3', 'x = 1', 'x = 3']],
  ],
};

/* Lesson names, descriptions and session goals copied from the lesson-by-lesson branch (index.html). */
const NAMED = {
  '6.SP.B.5': [
    'Count and Report Data Observations',
    'Sample Size and Comparing Data Sets',
    'Data Attributes and Types',
    'Units of Measurement and Data Interpretation',
    'Data Summaries and Distribution Patterns',
    'Interpret and Compare Data Distributions',
    'Choosing Center and Spread by Distribution Shape',
    'Choosing Statistical Measures and Comparing Data Sets',
    'Review Data Summaries, Distribution Shapes, and Measures',
  ],
  'F-TF.A.4': [
    'Unit Circle Symmetry: Even Cosine and Odd Sine',
    'Periods of Sine, Cosine, and Tangent',
    'Simplifying Trigonometric Expressions with Symmetry and Periodicity',
  ],
  '8.G.C.9': [
    'Volumes of Cylinders, Cones, and Spheres',
    'Real-World Volume and Comparing Shapes',
    'Review: Volumes of Cylinders, Cones, and Spheres',
  ],
  // Prototype placeholders written in the student_title style: 6.G.A.1 is not in the curriculum export yet; replace with the real titles.
  '6.G.A.1': [
    'Area of Right Triangles',
    'Area of Any Triangle',
    'Area of Parallelograms and Trapezoids',
    'Composing and Decomposing Polygons',
    'Real-World Area Problems',
    'Review: Area of Triangles and Other Polygons',
  ],
};
const NAMED_DESC = {
  '6.SP.B.5': [
    'Learn how to count and report the total number of observations in numerical lists, frequency tables, and visual displays such as dot plots.',
    'See how sample size affects the interpretation of statistical data and how the number of observations helps you compare data sets fairly.',
    'See how data attributes show what is measured, how data are collected, and how numerical data differ from categorical data.',
    'Identify measurement units and understand how those choices affect the interpretation of a data distribution\u2019s center, variability, and shape.',
    'Calculate the mean, median, IQR, and MAD, and identify clusters, gaps, and outliers in dot-plot distributions.',
    'Interpret measures of center and variability in real-world contexts, describe striking deviations from overall patterns, and compare distributions using numerical summaries and box plots.',
    'See how a data distribution\u2019s shape helps you choose the mean and MAD or the median and IQR to represent its center and spread.',
    'Learn how context and box plots guide the choice of measures of center and variability, and how those measures help compare two or more data distributions.',
    'Review how sample size, units, and distribution shape inform choices between the mean and median and between MAD and IQR, and how to justify statistical conclusions in context.',
  ],
  'F-TF.A.4': [
    'See how symmetry across the axes and origin on the unit circle shows that cosine is even and sine is odd.',
    'Understand how full and half revolutions on the unit circle show that sine and cosine have a period of 2\u03c0, while tangent has a period of \u03c0.',
    'Use even/odd symmetry and periodic identities to evaluate and simplify trigonometric expressions with negative angles and large rotations.',
  ],
  '8.G.C.9': [
    'Understand and apply volume formulas for cylinders, cones, and spheres, and explain why a cone and cylinder with the same radius and height have a 1:3 volume relationship.',
    'Connect volume formulas to real-world questions about capacity, packing, and filling, and see how changing dimensions affects the volumes of cylinders, cones, and spheres.',
    'Review volume formulas for cylinders, cones, and spheres, including cone-cylinder relationships, scaling effects, and multi-step real-world problems about capacity and comparison.',
  ],
  '6.G.A.1': [
    // prototype placeholders, as above
    'See how a right triangle is half of a rectangle and use that to find its area from its base and height.',
    'Decompose and rearrange triangles into rectangles and parallelograms to find the area of any triangle from its base and height.',
    'Find the areas of parallelograms and trapezoids by cutting them into rectangles and triangles and rearranging the pieces.',
    'Break polygons into triangles and rectangles, or surround them with a rectangle and subtract, to find their total area.',
    'Solve real-world problems about floors, gardens, and designs by finding the areas of triangles, quadrilaterals, and other polygons.',
    'Review area formulas for triangles, parallelograms, and trapezoids, and how composing and decomposing shapes helps you find the area of any polygon.',
  ],
};
// Session goals shown in the lesson popup. Prototype placeholders written from each lesson's description; replace with the real session goals.
const NAMED_GOALS = {
  '6.SP.B.5': [
    [
      'Count the observations in lists, frequency tables and dot plots.',
      'Report how many observations a data set has.',
      'Explain why the number of observations matters.',
    ],
    [
      'Describe how sample size changes what data can tell you.',
      'Compare data sets of different sizes fairly.',
      'Spot conclusions that rely on too few observations.',
    ],
    [
      'Name the attribute a data set measures.',
      'Describe how the data were collected.',
      'Tell numerical data apart from categorical data.',
    ],
    [
      'Identify the units used in a data set.',
      'Explain how units affect center, variability and shape.',
      'Convert units when comparing distributions.',
    ],
    [
      'Calculate the mean, median, IQR and MAD.',
      'Find clusters, gaps and outliers in dot plots.',
      'Use summaries to describe a distribution.',
    ],
    [
      'Interpret center and variability in real-world contexts.',
      'Describe striking deviations from the overall pattern.',
      'Compare distributions with summaries and box plots.',
    ],
    [
      'Describe the shape of a distribution.',
      'Choose mean and MAD or median and IQR based on shape.',
      'Justify your choice of center and spread.',
    ],
    [
      'Use context and box plots to pick measures of center and variability.',
      'Compare two or more distributions with those measures.',
      'Explain what the comparison shows.',
    ],
    [
      'Review how sample size, units and shape guide your choice of measures.',
      'Choose between mean and median, and MAD and IQR.',
      'Justify statistical conclusions in context.',
    ],
  ],
  'F-TF.A.4': [
    [
      'Use the unit circle to show cosine is even and sine is odd.',
      'Relate symmetry across the axes and origin to sine and cosine.',
      'Evaluate sine and cosine of negative angles.',
    ],
    [
      'Show that sine and cosine have a period of 2\u03c0.',
      'Show that tangent has a period of \u03c0.',
      'Connect full and half turns on the unit circle to periodicity.',
    ],
    [
      'Use even/odd symmetry to simplify trigonometric expressions.',
      'Use periodic identities for large rotations.',
      'Evaluate expressions with negative angles and large rotations.',
    ],
  ],
  '8.G.C.9': [
    [
      'Apply the volume formulas for cylinders, cones and spheres.',
      'Explain the 1:3 relationship between a cone and a cylinder.',
      'Solve problems with missing dimensions.',
    ],
    [
      'Connect volume to capacity, packing and filling problems.',
      'Predict how changing dimensions changes volume.',
      'Solve real-world volume problems step by step.',
    ],
    [
      'Review the volume formulas for cylinders, cones and spheres.',
      'Use cone-cylinder relationships and scaling effects.',
      'Solve multi-step capacity and comparison problems.',
    ],
  ],
  '6.G.A.1': [
    // prototype placeholders
    [
      'Explain why a right triangle is half of a rectangle.',
      'Find the area of a right triangle from its base and height.',
      'Check an answer by drawing the matching rectangle.',
    ],
    [
      'Pick a base and its matching height in any triangle.',
      'Rearrange a triangle into a parallelogram to see its area.',
      'Find the area of any triangle with A = 1/2 bh.',
    ],
    [
      'Turn a parallelogram into a rectangle to find its area.',
      'Split a trapezoid into triangles and a rectangle.',
      'Find the areas of parallelograms and trapezoids.',
    ],
    [
      'Break a polygon into triangles and rectangles.',
      'Surround a shape with a rectangle and subtract the extra parts.',
      'Find the total area of an irregular polygon.',
    ],
    [
      'Turn a real situation into an area problem.',
      'Choose which shapes to break a floor plan into.',
      'Solve multi-step area problems with units.',
    ],
    [
      'Review the area formulas for triangles and quadrilaterals.',
      'Choose between composing and decomposing a shape.',
      'Solve mixed area problems like a real test.',
    ],
  ],
};
const GEN_GOALS = [
  'Explain the key idea in your own words.',
  'Work through examples step by step.',
  'Check your answers and avoid common mistakes.',
];
