import type { RoadmapStage } from "../types";

/**
 * Builds the standard Grade 6 → Career Growth progression while letting each
 * career supply the details that actually differ. Keeps the dataset DRY
 * without flattening real differences between paths.
 */
export function roadmap(opts: {
  spark: string;
  foundation: string;
  build: string;
  stream: string;
  boards: string;
  exams: string;
  college: string;
  intern: string;
  firstJob: string;
  growth: string;
}): RoadmapStage[] {
  return [
    { stage: "Grade 6–7", title: "Spark curiosity", detail: opts.spark },
    { stage: "Grade 8", title: "Build foundations", detail: opts.foundation },
    { stage: "Grade 9–10", title: "Start doing", detail: opts.build },
    { stage: "After Class 10", title: "Choose your stream", detail: opts.stream },
    { stage: "Class 11–12", title: "Go deep", detail: opts.boards },
    { stage: "Entrance Exams", title: "Earn your seat", detail: opts.exams },
    { stage: "College", title: "Specialise", detail: opts.college },
    { stage: "Internships", title: "Get real experience", detail: opts.intern },
    { stage: "First Job", title: "Enter the field", detail: opts.firstJob },
    { stage: "Career Growth", title: "Rise & lead", detail: opts.growth },
  ];
}
