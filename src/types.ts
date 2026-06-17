export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: string;
  deadline: string;
  category: string; // e.g., Web Development, AI & ML
  languages: string[];
  type: "Remote" | "Hybrid" | "On-site" | "Part-Time" | "Full-Time";
  isPaid: boolean;
  logo: string;
  postedDate: string; // e.g., "2026-06-01"
  lastUpdatedDate: string; // e.g., "2026-06-15"
  branch: string; // e.g., Engineering, Science, Arts
  industry: string; // e.g., Technology, Finance
}
