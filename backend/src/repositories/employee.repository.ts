import { randomUUID } from "crypto";
import { fn, col, Op, WhereOptions } from "sequelize";
import { EmployeeInput } from "../models/employee.model";
import { EmployeeEntity } from "../models/employee.entity";

export const employeeRepository = {
  create: (data: EmployeeInput) =>
    EmployeeEntity.create({
      id: randomUUID(),
      ...data,
      dateOfJoining: new Date(data.dateOfJoining),
    }),
  list: async ({
    page,
    pageSize,
    search,
  }: {
    page: number;
    pageSize: number;
    search?: string;
  }) => {
    const offset = (page - 1) * pageSize;
    const keyword = search?.trim();
    const where: WhereOptions | undefined = keyword
      ? {
          [Op.or]: [
            { fullName: { [Op.like]: `%${keyword}%` } },
            { email: { [Op.like]: `%${keyword}%` } },
            { jobTitle: { [Op.like]: `%${keyword}%` } },
            { country: { [Op.like]: `%${keyword}%` } },
            { department: { [Op.like]: `%${keyword}%` } },
          ],
        }
      : undefined;

    return EmployeeEntity.findAndCountAll({
      where,
      order: [["updatedAt", "DESC"]],
      limit: pageSize,
      offset,
    });
  },
  getById: (id: string) => EmployeeEntity.findByPk(id),
  async update(id: string, data: EmployeeInput) {
    await EmployeeEntity.update(
      { ...data, dateOfJoining: new Date(data.dateOfJoining) },
      { where: { id } },
    );
    return EmployeeEntity.findByPk(id);
  },
  remove: (id: string) => EmployeeEntity.destroy({ where: { id } }),
  salariesByCountry: (country: string) =>
    EmployeeEntity.findAll({
      where: { country },
      attributes: ["salary", "jobTitle"],
      raw: true,
    }),
  async avgByJobTitleCountry(country: string, jobTitle: string) {
    const row = (await EmployeeEntity.findOne({
      where: { country, jobTitle },
      attributes: [
        [fn("AVG", col("salary")), "avgSalary"],
        [fn("COUNT", col("id")), "count"],
      ],
      raw: true,
    })) as unknown as { avgSalary?: string; count?: string } | null;
    return {
      _avg: { salary: Number(row?.avgSalary || 0) },
      _count: { _all: Number(row?.count || 0) },
    };
  },
  async countByCountry() {
    const rows = (await EmployeeEntity.findAll({
      attributes: [
        "country",
        [fn("COUNT", col("id")), "count"],
        [fn("AVG", col("salary")), "avgSalary"],
      ],
      group: ["country"],
      order: [[fn("COUNT", col("id")), "DESC"]],
      raw: true,
    })) as unknown as Array<{
      country: string;
      count: string;
      avgSalary: string;
    }>;
    return rows.map((row) => ({
      country: row.country,
      _count: { _all: Number(row.count) },
      _avg: { salary: Number(row.avgSalary) },
    }));
  },
};
