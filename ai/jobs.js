// Learning purpose-ku fictional listings; real vacancies illa.
export const jobs = [
  { id: "J101", title: "Senior React Developer", company: "Demo Studio",
    location: "Chennai", primary: "React", skills: ["React", "TypeScript", "Node.js"] },
  { id: "J102", title: "Full Stack Developer", company: "Sample Labs",
    location: "Bangalore", primary: "React", skills: ["React", "Node.js", "AWS"] },
  { id: "J103", title: "Backend Developer", company: "Example Systems",
    location: "Chennai", primary: "Java", skills: ["Java", "Spring Boot"] },
  { id: "J104", title: "React Developer", company: "Practice Works",
    location: "Mumbai", primary: "React", skills: ["React", "Python"] },
];

const candidate = {
  skills: ["React", "TypeScript", "Node.js", "AWS"],
  locations: ["Chennai", "Bangalore"],
};

export function findJobs(location, primary) {
  return jobs.filter((job) =>
    job.location.toLowerCase() === location.toLowerCase() &&
    job.primary.toLowerCase() === primary.toLowerCase()
  );
}

export function assessJob(id) {
  const job = jobs.find((item) => item.id === id);
  if (!job) return { id, eligible: false, reason: "Unknown job ID" };

  const matched = job.skills.filter((skill) => candidate.skills.includes(skill));
  return {
    id,
    eligible: job.primary === "React" && candidate.locations.includes(job.location),
    matchedSkills: matched,
    missingSkills: job.skills.filter((skill) => !matched.includes(skill)),
    score: Math.round((matched.length / job.skills.length) * 100),
    job,
  };
}

// Final action-ku munnadi business rules code-la verify pannrom.
export function reviewShortlist(ids) {
  if (!ids.length || new Set(ids).size !== ids.length) {
    return { passed: false, reason: "Need non-empty unique IDs." };
  }
  const assessments = ids.map(assessJob);
  const rejected = assessments.filter((item) => !item.eligible);
  return rejected.length
    ? { passed: false, reason: "Remove ineligible job IDs.", rejected }
    : { passed: true, approved: assessments };
}
