import { Internship } from "./types";

export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: "1",
    title: "Python Developer Intern",
    company: "TechNova",
    location: "Remote",
    duration: "3 Months",
    stipend: "₹15,000/month",
    deadline: "2026-07-01",
    category: "AI & Machine Learning",
    languages: ["Python", "SQL"],
    type: "Remote",
    isPaid: true,
    logo: "TN",
    postedDate: "2026-06-01",
    lastUpdatedDate: "2026-06-15",
    branch: "Engineering",
    industry: "Technology"
  },
  {
    id: "2",
    title: "Marketing Strategy Intern",
    company: "BrandCraft",
    location: "Mumbai",
    duration: "6 Months",
    stipend: "₹12,000/month",
    deadline: "2026-07-15",
    category: "Marketing",
    languages: ["English"],
    type: "Hybrid",
    isPaid: true,
    logo: "BC",
    postedDate: "2026-06-10",
    lastUpdatedDate: "2026-06-16",
    branch: "Business",
    industry: "Marketing"
  },
  {
    id: "3",
    title: "Clinical Research Intern",
    company: "HealthCore",
    location: "Delhi",
    duration: "4 Months",
    stipend: "₹10,000/month",
    deadline: "2026-07-20",
    category: "Healthcare",
    languages: ["Biology"],
    type: "On-site",
    isPaid: true,
    logo: "HC",
    postedDate: "2026-06-14",
    lastUpdatedDate: "2026-06-17",
    branch: "Healthcare",
    industry: "Healthcare"
  }
];
