export type ProgramId = "ai" | "robotics" | "programming" | "electronics";

export type TrainingProgram = {
  id: ProgramId;
  number: string;
  title: string;
  category: "Core program" | "Supporting learning area";
  description: string;
  learningAreas: readonly string[];
  activity: string;
  href: string;
  linkLabel: string;
  visualDescription: string;
};

export type ProgramPreview = Pick<TrainingProgram, "id" | "title" | "category" | "number" | "visualDescription">;
