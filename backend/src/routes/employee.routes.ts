import { Router } from "express";
import { employeeController } from "../controllers/employee.controller";

export const employeeRouter = Router();

employeeRouter.post("/", employeeController.create);
employeeRouter.get("/", employeeController.list);
employeeRouter.put("/:id", employeeController.update);
employeeRouter.delete("/:id", employeeController.remove);
employeeRouter.get(
  "/insights/country/:country",
  employeeController.countryInsights,
);
employeeRouter.get("/insights/job-title", employeeController.avgByJobTitle);
employeeRouter.get(
  "/insights/country-distribution",
  employeeController.countryDistribution,
);
