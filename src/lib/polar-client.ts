import { Polar } from "@polar-sh/sdk";

export const polarClient = new Polar({
  accessToken: import.meta.env.POLAR_ACCESS_TOKEN,
  server: "sandbox",
});

export const POLAR_PRODUCTS = {
  basic: "b3811952-6848-4a69-92d2-bf14acc30ecc",
  pro: "aa164fa1-8a63-4520-b821-645959a13baa",
};

export type PlanType = keyof typeof POLAR_PRODUCTS;
