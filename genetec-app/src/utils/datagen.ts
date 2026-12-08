import { faker } from "@faker-js/faker";
import type { EventRecord } from "../types/global";

const REF_DATE = new Date("2026-12-06T12:00:00.000Z");

export const generateMockData = (count: number): EventRecord[] =>
{
   faker.seed(42); //keep data consistent across runs

   return Array.from({ length: count }, () => 
      ({
         id: faker.string.uuid(),
         title: faker.lorem.sentence(),
         date: faker.date.recent({
            days: 2000,
            refDate: REF_DATE
         }),
         description: faker.lorem.paragraph(),
      }));
};