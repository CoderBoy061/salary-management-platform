import { employeeRepository } from "../repositories/employee.repository";
import { computeCountryInsights } from "./insight.service";
import { EmployeeInput } from "../models/employee.model";

export const employeeService = {
  create: (payload: EmployeeInput) => employeeRepository.create(payload),
  list: (params: { page: number; pageSize: number; search?: string }) =>
    employeeRepository.list(params),
  getById: (id: string) => employeeRepository.getById(id),
  update: (id: string, payload: EmployeeInput) =>
    employeeRepository.update(id, payload),
  remove: (id: string) => employeeRepository.remove(id),
  async countryInsights(country: string) {
    const rows = await employeeRepository.salariesByCountry(country);
    const stats = computeCountryInsights(rows);
    return { ...stats, employeeCount: rows.length };
  },
  async avgSalaryByJobTitle(country: string, jobTitle: string) {
    const result = await employeeRepository.avgByJobTitleCountry(
      country,
      jobTitle,
    );
    return {
      avgSalary: Number((result._avg.salary ?? 0).toFixed(2)),
      count: result._count._all,
    };
  },
  async countryDistribution() {
    const rows = await employeeRepository.countByCountry();
    return rows.map(
      (x: {
        country: string;
        _count: { _all: number };
        _avg: { salary: number };
      }) => ({
        country: x.country,
        count: x._count._all,
        avgSalary: Number((x._avg.salary ?? 0).toFixed(2)),
      }),
    );
  },
};
