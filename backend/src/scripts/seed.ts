import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { sequelize } from "../config/sequelize";
import { EmployeeEntity } from "../models/employee.entity";

const countries = ["India", "USA", "Germany", "UK", "Canada"];
const titles = [
  "Software Engineer",
  "Product Manager",
  "HR Manager",
  "QA Engineer",
  "Data Analyst",
];
const departments = ["Engineering", "Product", "HR", "Quality", "Analytics"];
const currencies: Record<string, string> = {
  India: "INR",
  USA: "USD",
  Germany: "EUR",
  UK: "GBP",
  Canada: "CAD",
};

const readLines = (fileName: string): string[] =>
  fs
    .readFileSync(path.join(__dirname, fileName), "utf-8")
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);

const firstNames = readLines("first_names.txt");
const lastNames = readLines("last_names.txt");

const rand = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const makeEmployees = (count: number) => {
  const rows = new Array(count);
  for (let i = 0; i < count; i += 1) {
    const fullName = `${rand(firstNames)} ${rand(lastNames)}`;
    const country = rand(countries);
    rows[i] = {
      id: randomUUID(),
      fullName,
      email: `${fullName.toLowerCase().replace(/\s+/g, ".")}.${i}@example.com`,
      jobTitle: rand(titles),
      country,
      salary: Number((30000 + Math.random() * 120000).toFixed(2)),
      currency: currencies[country],
      department: rand(departments),
      dateOfJoining: new Date(
        Date.now() - Math.floor(Math.random() * 10 * 365 * 24 * 60 * 60 * 1000),
      ),
    };
  }
  return rows;
};

async function seed() {
  const total = 10000;
  await sequelize.authenticate();
  await sequelize.sync();

  await EmployeeEntity.destroy({ where: {}, truncate: true });

  const batchSize = 1000;
  const rows = makeEmployees(total);

  for (let i = 0; i < rows.length; i += batchSize) {
    await EmployeeEntity.bulkCreate(rows.slice(i, i + batchSize));
  }

  console.log(`Seeded ${total} employees`);
  await sequelize.close();
}

seed().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exit(1);
});
