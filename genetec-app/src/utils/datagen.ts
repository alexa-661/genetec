import { faker } from "@faker-js/faker";
import type { EventRecord } from "../types/global";

export const generateMockData = (count: number): EventRecord[] =>
{
   faker.seed(42); //keep data consistent across runs

   return Array.from({ length: count }, () => 
      ({
         id: faker.string.uuid(),
         title: faker.lorem.sentence(),
         date: faker.date.future(),
         description: faker.lorem.paragraph(),
      }));
};