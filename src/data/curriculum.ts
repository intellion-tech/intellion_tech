import { getTrainingProgram } from "./programs";

export const levels = [
  {
    name: "Foundation",
    focus: "Notice a pattern",
    example: "Sort pictures of classroom objects by hand. Describe the clues that help you tell a pencil from a ruler.",
  },
  {
    name: "Intermediate",
    focus: "Test an idea",
    example: "Label a small image set and train a classifier. Try new pictures with different backgrounds and record where it makes mistakes.",
  },
  {
    name: "Advanced",
    focus: "Build a working project",
    example: "Connect the classifier to a sorting arm. Design a way to flag uncertain items for a person to check and test the whole system.",
  },
];

export const additionalTrainingTopics = [
  {
    id: "fpga",
    name: "FPGA and Digital Logic",
    text: "Explore how logic gates turn inputs into outputs, how gates combine into circuits and how programmable hardware can be configured to use those circuits.",
    activity: "Imagine a light controlled by two switches. An AND gate turns it on only when both switches are on. Predict the result for each switch combination, then sketch how you could add a third switch.",
    illustrative: true,
  },
  {
    id: "vision",
    name: "Computer Vision",
    text: "Explore how computers look for patterns in images and video. Basic image processing can highlight edges, while object detection locates and labels objects in a frame.",
    activity: "Compare two frames of a moving robot car. Mark the edges in each frame, then draw a box around the car. Compare where the box moves and see what changes when part of the car is hidden.",
    illustrative: true,
  },
] as const;

export const otherTrainings = [
  {
    id: "programming",
    name: "Programming",
    text: "Learn programming fundamentals by breaking problems into steps and testing solutions with loops and conditions. Apply the same thinking to programming robots and testing AI predictions.",
    illustrative: false,
  },
  {
    id: "electronics",
    name: "Electronics",
    text: "Explore basic electronics and circuits through practical engineering activities. Trace a signal from a sensor to a motor, or measure light, distance and speed.",
    illustrative: false,
  },
  ...additionalTrainingTopics,
] as const;

export const curriculum = {
  ai: {
    title: getTrainingProgram("ai").title,
    lines: ["Artificial", "Intelligence"],
    label: "Core program",
    intro: "How does a machine learn to recognise a sound? Students turn everyday examples into data, train a model and investigate the predictions it gets wrong.",
    summary: "Artificial intelligence helps software recognise patterns in data. Students compare systems that follow written rules with machine learning models that learn from examples. They explore uses such as speech recognition and ask how bias and privacy affect responsible AI use.",
    objectives: [
      "Explain how an intelligent system turns an input into a prediction.",
      "Separate training examples from new examples used to test a model.",
      "Recognise when a prediction needs human review.",
    ],
    topics: [
      { name: "Rules and intelligent systems", concept: "A rule can flag a message containing a particular word. A spam filter can also learn patterns from messages people have labelled.", activity: "Write a rule for filtering fictional messages, then find one useful message that the rule would hide." },
      { name: "Features and pattern recognition", concept: "A feature is a measurable clue. The length and volume of a sound can help distinguish a clap from a whistle.", activity: "Plot two features of sample sounds and circle groups of similar recordings." },
      { name: "Machine learning and testing", concept: "A classifier uses labelled examples to predict a category for an unfamiliar input.", activity: "Train a sound classifier on sample clips. Test it with unseen clips and count the errors for each sound." },
      { name: "Responsible AI in daily life", concept: "Voice controls can work unevenly when the training examples cover too few environments. Audio can also contain private information.", activity: "Compare results in quiet and noisy conditions. Decide when a device should ask for confirmation and what data it can discard." },
    ],
    projects: [
      { name: "Sound detective", text: "Classify claps, bells and whistles using non-speech clips. Show which two sounds the model confuses most often." },
      { name: "Recycling assistant", text: "Suggest a sorting bin from a photo of an object. Add a review step for unclear images and check suggestions against local recycling rules." },
    ],
    skills: ["Data literacy", "Pattern recognition", "Model evaluation", "Ethical reasoning"],
  },
  robotics: {
    title: getTrainingProgram("robotics").title,
    lines: ["Robotics"],
    label: "Core program",
    intro: "What makes a robot stop at the edge of a desk? Students connect sensors, code and moving parts to build machines that respond to the world around them.",
    summary: "A robot senses its surroundings, follows a program and acts. Students wire electronic components, read sensors and control actuators such as motors. They program repeated actions, then tackle engineering challenges like stopping a rover before it reaches an obstacle.",
    objectives: [
      "Trace a signal from a sensor through the controller to an actuator.",
      "Write a loop that changes motor behaviour in response to a reading.",
      "Test a design against a target and explain the changes it needs.",
    ],
    topics: [
      { name: "Parts of a robot", concept: "A chassis holds the electronics and moving parts. The controller runs the instructions that connect them.", activity: "Sketch a rover and label its power source, controller, sensor and drive system." },
      { name: "Sensors and actuators", concept: "A distance sensor measures a gap. An actuator turns a control signal into a physical action.", activity: "Compare sensor readings with ruler measurements. Mark where the readings become unreliable." },
      { name: "Motors and movement", concept: "Changing the relative speeds of two drive wheels lets a rover steer.", activity: "Program a straight run, then slow one wheel. Measure how far the rover turns." },
      { name: "Programming and automation", concept: "A control loop reads a sensor, checks a condition and updates the motors repeatedly.", activity: "Program a stop distance. Run several trials and adjust the threshold to account for how far the rover rolls." },
    ],
    projects: [
      { name: "Obstacle-aware rover", text: "Build a rover that pauses, checks its path and turns around a barrier. Compare two routes through the same course." },
      { name: "Sorting arm", text: "Use a sensor to detect a block and a servo to push it into a tray. Adjust the timing to handle blocks of different sizes." },
    ],
    skills: ["Mechanical design", "Sensor calibration", "Control logic", "Iterative testing"],
  },
  electronics: {
    title: "Coding and Electronics",
    lines: ["Coding and", "Electronics"],
    label: "Supporting learning areas",
    intro: "A few lines of code can turn a light reading into a working night light. Students combine programming, electronics and measurement to connect their ideas to real devices.",
    objectives: [
      "Break a problem into a sequence of instructions and test each step.",
      "Connect inputs and outputs in a simple microcontroller circuit.",
      "Use measurements to choose a setting and explain why it works.",
    ],
    topics: [
      { name: "Sequences and loops", concept: "Instructions run in order. A loop repeats a group of steps until its stopping condition is met.", activity: "Write instructions for a maze, replace repeated moves with a loop and trace each turn on paper." },
      { name: "Variables and decisions", concept: "A variable stores a reading. A condition lets a program choose what to do with it.", activity: "Predict the output of a light switch for readings below, above and exactly at its threshold." },
      { name: "Circuits and microcontrollers", concept: "A microcontroller can read a sensor input and switch an output such as an indicator light.", activity: "Connect a light sensor in a circuit simulator. Read its value and control an indicator with a short program." },
      { name: "Measurement and debugging", concept: "Repeated measurements reveal variation. A test log helps separate a code error from a noisy sensor.", activity: "Graph readings at different light levels and adjust the program so the indicator stays steady near the threshold." },
    ],
    projects: [
      { name: "Automatic night light", text: "Switch a light on at dusk and off again when it gets brighter. Try separate on and off thresholds to prevent flickering." },
      { name: "Reaction timer", text: "Turn on an LED after a random delay. Measure the time until a button press, then compare the median of several trials." },
    ],
    skills: ["Computational thinking", "Circuit design", "Measurement", "Debugging"],
  },
};

export type Subject = keyof typeof curriculum;

// Fictional measurements for the interactive classroom examples.
export const fruitSamples = [
  { grams: 40, name: "Plum" }, { grams: 60, name: "Plum" }, { grams: 90, name: "Plum" },
  { grams: 125, name: "Apple" }, { grams: 160, name: "Apple" }, { grams: 190, name: "Apple" },
];
export const stopDistance = 20;
