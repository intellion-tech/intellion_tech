import type { ProgramId, TrainingProgram } from "@/types/programs";

export const trainingPrograms: readonly TrainingProgram[] = [
  {
    id: "ai",
    number: "01",
    title: "Artificial Intelligence",
    category: "Core program",
    description:
      "Students explore how intelligent systems use information, rules and models to recognize patterns and support decisions. Practical investigation is paired with discussion about where AI helps and where human judgement remains essential.",
    learningAreas: [
      "Understanding artificial intelligence",
      "Introduction to intelligent systems",
      "Real-world AI applications",
      "Responsible use of technology",
      "Practical learning activities",
    ],
    activity:
      "Compare rule-based and trained classification examples, evaluate their outputs and discuss fairness, privacy and responsible technology choices.",
    href: "/programs/ai",
    linkLabel: "Explore Artificial Intelligence",
    visualDescription:
      "A three-dimensional neural network with connected layers representing the flow of information through an intelligent system.",
  },
  {
    id: "robotics",
    number: "02",
    title: "Robotics",
    category: "Core program",
    description:
      "Students turn mechanical components, electronics and code into working robots. They learn how a robot senses its environment, processes instructions and creates movement through iterative building and testing.",
    learningAreas: [
      "Robot construction",
      "Sensors and actuators",
      "Motors and movement",
      "Automation fundamentals",
      "Practical robotics projects",
    ],
    activity:
      "Build a small rover, connect a distance sensor, program an obstacle response and refine its movement through repeated testing.",
    href: "/programs/robotics",
    linkLabel: "Explore Robotics",
    visualDescription:
      "A three-dimensional mechanical educational robot with articulated arms, illuminated controls and a ceramic and metal body.",
  },
  {
    id: "programming",
    number: "03",
    title: "Programming",
    category: "Supporting learning area",
    description:
      "Programming connects ideas to working technology. Students learn to break complex challenges into manageable steps, express solutions through code and use evidence from testing to improve their approach.",
    learningAreas: [
      "Computational thinking",
      "Programming fundamentals",
      "Logical reasoning",
      "Problem-solving",
    ],
    activity:
      "Break a maze challenge into smaller steps, create a solution using sequences, loops and conditions, then debug unexpected behavior.",
    href: "/programs/stem",
    linkLabel: "Explore Coding and STEM",
    visualDescription:
      "Three-dimensional code brackets and a division symbol representing structured thinking and programming fundamentals.",
  },
  {
    id: "electronics",
    number: "04",
    title: "Electronics and STEM",
    category: "Supporting learning area",
    description:
      "Electronics and STEM learning reveal the systems inside student projects. Learners investigate how components work together, make connections between scientific ideas and engineering decisions, and test their assumptions.",
    learningAreas: [
      "Basic circuits",
      "Microcontrollers",
      "Electronic components",
      "Engineering experimentation",
    ],
    activity:
      "Assemble a simple microcontroller circuit, connect a sensor or actuator and document how changes to the circuit affect its behavior.",
    href: "/programs/stem",
    linkLabel: "Explore Coding and STEM",
    visualDescription:
      "A three-dimensional microcontroller board with a central processor, metal pins and illuminated circuit pathways.",
  },
] as const;

export function getTrainingProgram(id: ProgramId) {
  return trainingPrograms.find((program) => program.id === id) ?? trainingPrograms[0];
}
