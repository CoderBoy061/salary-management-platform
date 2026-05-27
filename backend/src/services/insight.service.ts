export type SalaryRow = { salary: number };

export const computeCountryInsights = (rows: SalaryRow[]) => {
  if (!rows.length) {
    return { minSalary: 0, maxSalary: 0, avgSalary: 0, medianSalary: 0 };
  }

  const values = rows.map((x) => x.salary).sort((a, b) => a - b);
  const total = values.reduce((sum, n) => sum + n, 0);
  const mid = Math.floor(values.length / 2);
  const medianSalary =
    values.length % 2 === 0 ? (values[mid - 1] + values[mid]) / 2 : values[mid];

  return {
    minSalary: values[0],
    maxSalary: values[values.length - 1],
    avgSalary: Number((total / values.length).toFixed(2)),
    medianSalary: Number(medianSalary.toFixed(2)),
  };
};
