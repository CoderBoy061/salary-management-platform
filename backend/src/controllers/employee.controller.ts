import { Request, Response } from "express";
import { employeeSchema } from "../models/employee.model";
import { employeeService } from "../services/employee.service";

export const employeeController = {
  async create(req: Request, res: Response) {
    const parsed = employeeSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ error: parsed.error.flatten() });
    const created = await employeeService.create(parsed.data);
    return res.status(201).json(created);
  },
  async list(req: Request, res: Response) {
    const page = Math.max(1, Number(req.query.page || 1));
    const pageSize = Math.min(
      100,
      Math.max(1, Number(req.query.pageSize || 10)),
    );
    const search = String(req.query.search || "");
    const result = await employeeService.list({ page, pageSize, search });
    return res.json({
      data: result.rows,
      total: result.count,
      page,
      pageSize,
    });
  },
  async update(req: Request, res: Response) {
    const parsed = employeeSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ error: parsed.error.flatten() });
    const updated = await employeeService.update(
      String(req.params.id),
      parsed.data,
    );
    return res.json(updated);
  },
  async remove(req: Request, res: Response) {
    await employeeService.remove(String(req.params.id));
    return res.status(204).send();
  },
  async countryInsights(req: Request, res: Response) {
    const result = await employeeService.countryInsights(
      String(req.params.country),
    );
    return res.json(result);
  },
  async avgByJobTitle(req: Request, res: Response) {
    const { country, jobTitle } = req.query as {
      country: string;
      jobTitle: string;
    };
    if (!country || !jobTitle) {
      return res
        .status(400)
        .json({ error: "country and jobTitle are required query params" });
    }
    const result = await employeeService.avgSalaryByJobTitle(country, jobTitle);
    return res.json(result);
  },
  async countryDistribution(_req: Request, res: Response) {
    const result = await employeeService.countryDistribution();
    return res.json(result);
  },
};
