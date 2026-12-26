import type { ResourceSector } from "@/lib/resources";
import legal from "./legal";
import realEstate from "./real-estate";
import hr from "./hr";
import telehealth from "./telehealth";
import accounting from "./accounting";
import coaching from "./coaching";
import insurance from "./insurance";
import sales from "./sales";
import restaurants from "./restaurants";
import ecommerce from "./ecommerce";

export const resourceSectors: ResourceSector[] = [
  legal,
  realEstate,
  hr,
  telehealth,
  accounting,
  coaching,
  insurance,
  sales,
  restaurants,
  ecommerce,
];
