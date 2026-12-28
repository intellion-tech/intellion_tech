export const stages = [
  {
    name: "Discover",
    question: "Can a robot see?",
    description: "Students explore artificial intelligence, robotics and emerging technologies.",
    visual: "An illuminated technology core inside a blue cube",
    action: "Open the core",
    undo: "Close the core",
    result: "Inside the shell, a processor handles signals from the robot’s sensors.",
  },
  {
    name: "Understand",
    question: "How does it decide?",
    description: "Students learn the fundamental concepts behind intelligent systems and machines.",
    visual: "A neural network with three layers of connected nodes",
    action: "Trace a signal",
    undo: "Reset the network",
    result: "An input passes through a hidden layer and contributes to the output.",
  },
  {
    name: "Experiment",
    question: "How close is the wall?",
    description: "Students work with sensors, electronic components, programming and robotics equipment.",
    visual: "An exploded microcontroller with a chip above a circuit board",
    action: "Connect the chip",
    undo: "Lift the chip",
    result: "With the chip in place, the board can process a distance reading.",
  },
  {
    name: "Build",
    question: "Can I make it move?",
    description: "Students combine their knowledge to create practical working projects.",
    visual: "A small educational robot with motorized wheels",
    action: "See the parts",
    undo: "Assemble the robot",
    result: "The head, control board and wheels fit together on the chassis.",
  },
  {
    name: "Innovate",
    question: "Can it find a clear path?",
    description: "Students apply creativity and problem-solving to develop their own solutions.",
    visual: "A four-wheel rover with a swivelling distance sensor",
    action: "Scan for obstacles",
    undo: "Reset the sensor",
    result: "The rover turns its sensor to check for space before changing course.",
  },
] as const;

// Heights of the stops, in a 1000 × 100 coordinate system shared by the
// connecting curve and the orthographic scene. Each stop has a 200-unit lane.
export const stops = [82, 24, 72, 14, 55];
