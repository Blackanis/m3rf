import { Question, AcademicYear } from "../types";

export const getYearQuestions = (
  allQuestions: Question[],
  academicYear: AcademicYear | undefined
): Question[] => {
  if (!academicYear) return [];

  if (academicYear === "Residanat") {
    return allQuestions;
  }

  return allQuestions.filter((q) => {
    if (q.academicYear === academicYear) return true;
    if (q.is_residanat_origin) {
      const activeNum = academicYear.replace("Year ", "").trim();
      const targetNum = (q.target_undergrad_year || "")
        .replace(/Year |ème Année|ème/g, "").trim();
      return targetNum === activeNum || q.target_undergrad_year === academicYear;
    }
    return false;
  });
};