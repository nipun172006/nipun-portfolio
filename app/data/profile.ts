export type ProfileData = {
  fullName: string;
  professionalFocus: string;
  professionalEmail: string | null;
  linkedInUrl: string | null;
  githubUrl: string;
  institutionName: string | null;
  degreeAwardingUniversity: string | null;
  degreeTitle: string | null;
  expectedGraduationYear: string | null;
  institutionCompletionYear: string | null;
  currentCity: string | null;
  resumePath: string | null;
  internshipAvailability: string | null;
  profilePhotoPath: string | null;
  profileIllustrationPath: string | null;
};

/**
 * Single source of truth for personal details.
 * Null values stay hidden from the public site until Nipun confirms them.
 * Optional values stay hidden unless a verified public asset is available.
 */
export const profile: ProfileData = {
  fullName: "Nipun Patel Thumu",
  professionalFocus: "Backend & Applied AI Engineering Student",
  professionalEmail: "nipunthumu17@gmail.com",
  linkedInUrl: "https://in.linkedin.com/in/nipun-thumu17",
  githubUrl: "https://github.com/nipun172006",
  institutionName: "Scaler School of Technology",
  degreeAwardingUniversity: "BITS Pilani",
  degreeTitle: "B.Sc. in CSE",
  expectedGraduationYear: "2027",
  institutionCompletionYear: "2028",
  currentCity: "Hyderabad and Bengaluru, India",
  resumePath: "/resume.pdf",
  internshipAvailability: "Available for software engineering internships year-round",
  profilePhotoPath: "/profile.jpg",
  profileIllustrationPath: "/nipun-character-v1.webp",
};
