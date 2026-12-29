import { tool } from "langchain";
import { z } from "zod";
import { findJobs, assessJob } from "./jobs.js";

// Tool = namma normal JS function + description + input validation schema.
export const searchJobsTool = tool(
  ({ location, primary }) => JSON.stringify(findJobs(location, primary)),
  {
    name: "search_jobs",
    description: "Search fictional job listings by city and primary skill.",
    schema: z.object({
      location: z.string().min(1),
      primary: z.string().min(1),
    }),
  }
);

export const assessJobTool = tool(
  ({ id }) => JSON.stringify(assessJob(id)),
  {
    name: "assess_job",
    description: "Check a known fictional job ID against the sample candidate profile.",
    schema: z.object({ id: z.string().min(1) }),
  }
);
