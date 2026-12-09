export type Seniority = 'Junior' | 'Mid' | 'Senior';
export type CandidateStatus = 'available' | 'hired' | 'under_review';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;

  telephone: string | null;
  age: number | null;
  wageExpectation: string | null;
  wageActual: string | null;
  lastCompany: string | null;
  seniority: Seniority | null;
  gender: string | null;
  pcd: boolean | null;

  country: string | null;
  state: string | null;
  city: string | null;
  neighbourhood: string | null;
  status: CandidateStatus | null;

  begin: string | null;
  alocation: string | null;
  travel: boolean | null;
  availabilityOfChange: boolean | null;

  education: string | null;
  skills: string[];
  languages: string[];

  socials: string | null;
  weblink: string | null;
  cv: string | null;
  createdBy: string;

  restricted: boolean | null;
  observation_blacklist: string | null;
}