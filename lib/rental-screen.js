// Transparent monthly rental screening arithmetic. Inputs are estimates, not valuations.
export function screenRental({rent, vacancy, operating, reserve, debt, stressVacancy, repair}) {
  const values = [rent, vacancy, operating, reserve, debt, stressVacancy, repair];
  if (values.some(v => typeof v !== "number" || !Number.isFinite(v) || v < 0) ||
      vacancy > 100 || stressVacancy > 100 || stressVacancy < vacancy) return null;
  const base = rent * (1 - vacancy / 100) - operating - reserve - debt;
  const stress = rent * (1 - stressVacancy / 100) - operating - reserve - debt - repair;
  return {base, stress};
}
