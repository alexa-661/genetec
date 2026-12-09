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

export const insertEventByDate = (events: EventRecord[], newEvent: EventRecord): EventRecord[] | null =>
{
   let lower = 0;
   let higher = events.length;
   const eventTime = newEvent.date.getTime();

   while (lower < higher)
   {
      const middle = Math.floor((lower + higher) / 2);
      if (events[middle].date.getTime() <= eventTime)
      {
         lower = middle + 1;
      }
      else
      {
         higher = middle;
      }
   }

   //do not allow duplicate events
   const normalizedTitle = newEvent.title.trim().toLocaleLowerCase();
   const normalizedDescription = newEvent.description.trim().toLocaleLowerCase();
   for (let index = lower - 1; index >= 0 && events[index].date.getTime() === eventTime; index--)
   {
      if (
         events[index].title.trim().toLocaleLowerCase() === normalizedTitle &&
         events[index].description.trim().toLocaleLowerCase() === normalizedDescription
      )
      {
         return null;
      }
   }

   return [...events.slice(0, lower), newEvent, ...events.slice(lower)];
}