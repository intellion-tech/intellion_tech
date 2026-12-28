export const exhibits = [
  {
    id: "car",
    title: "Autonomous Robot Car",
    short: "Robot car",
    concept: "Obstacle detection",
    description: "The car times the echo of a sound pulse to estimate distance. When a barrier is too close, the controller stops the motors, scans to either side and steers towards a clearer path.",
    parts: [
      ["Ultrasonic sensor", "One transducer sends a sound pulse and the other listens for its echo. The round trip takes longer when an object is farther away."],
      ["Microcontroller", "Runs the program. It compares the measured distance with a stopping threshold and decides whether to drive, stop or turn."],
      ["Motor driver", "Switches power to the motors in response to low-power control signals. It can reverse the direction of rotation."],
      ["Wheels", "The tyres grip the surface. Turning the wheels at different speeds on the left and right steers the car."],
      ["Motors", "Geared motors turn electrical energy into rotation. The gears trade speed for the torque needed to drive the wheels."],
      ["Battery assembly", "Stores energy for the motors and electronics. The controller needs a steady supply even as the motors start."],
    ],
    lesson: "Distance and feedback",
    challenge: "Measure the echo time, multiply by the speed of sound and divide by two. Compare the result with a ruler, then adjust the stopping threshold so the rover has room to brake.",
  },
  {
    id: "arm",
    title: "Programmable Robotic Arm",
    short: "Robotic arm",
    concept: "Motion control",
    description: "A program sets target angles for each servo. The base turns, the shoulder and elbow position the tool, and the gripper closes. Each movement changes where the next one begins.",
    parts: [
      ["Mechanical joints", "The shoulder and elbow connect rigid links. Different combinations of angles let the arm reach different points."],
      ["Gripper", "Two fingers open and close to hold an object. Their spacing must match the object’s width."],
      ["Servo motors", "Each servo uses position feedback to move towards a commanded angle and hold it under load."],
      ["Rotating base", "Turns the whole arm around a vertical axis so the same reach can cover different positions on the work surface."],
      ["Microcontroller", "Stores the motion sequence and sends control pulses to the servos. Small changes between targets make the movement smoother."],
    ],
    lesson: "Angles and leverage",
    challenge: "Sketch a target position, estimate two joint angles and test the reach. Move the target farther away and consider why the shoulder needs more torque to lift the same object.",
  },
  {
    id: "traffic",
    title: "Smart Traffic Light System",
    short: "Traffic lights",
    concept: "Timing and automation",
    description: "An Arduino cycles through a sequence of signal states. One road gets a green light while the other stays red. An amber phase and an all-red interval separate the turns.",
    parts: [
      ["Traffic signal LEDs", "Red, amber and green LEDs display the current state for each direction. The opposite road stays red during the changeover."],
      ["Electronic connections", "Wires carry control signals from the board to the LEDs. In a physical circuit, current-limiting resistors protect the LEDs."],
      ["Arduino board", "The board runs a loop that checks elapsed time and selects the next group of outputs. Each state has its own duration."],
      ["Road intersection model", "Two crossing roads make the program visible. Follow both directions through a complete cycle to check that they never receive green together."],
    ],
    lesson: "Logic and timing",
    challenge: "Draw a table of signal states and their durations. Change the time allocated to each road and test that the two directions never show green together in this classroom model.",
  },
] as const;

export type ExhibitId = typeof exhibits[number]["id"];

export type VerifiedProject = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

// Add only verified projects with approved imagery and publication permission.
export const verifiedProjects: readonly VerifiedProject[] = [];
