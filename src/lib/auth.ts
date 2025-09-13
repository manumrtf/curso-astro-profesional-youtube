import { betterAuth } from "better-auth";
import { db } from "./prisma";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { Plan, Role } from "@prisma/client";
import { sendEmailVerification } from "@/utils/send-email-verification";
import {
  polar,
  checkout,
  portal,
  usage,
  webhooks,
} from "@polar-sh/better-auth";
import { polarClient, POLAR_PRODUCTS } from "./polar-client";
import { postSubscription } from "@/utils/post-subscription";

export const auth = betterAuth({
  plugins: [
    polar({
      client: polarClient,
      createCustomerOnSignUp: true,
      use: [
        checkout({
          products: [
            {
              productId: POLAR_PRODUCTS.basic,
              slug: "basic",
            },
            {
              productId: POLAR_PRODUCTS.pro,
              slug: "pro",
            },
          ],
        }),
        webhooks({
          secret: import.meta.env.POLAR_WEBHOOK_SECRET,
          onSubscriptionCreated: async (event) => {
            postSubscription({
              customerEmail: event.data.customer.email,
              customerId: event.data.customer.id,
              planName: event.data.product.name as "basic" | "pro",
              productId: event.data.product.id,
            });
          },
          onSubscriptionUpdated: async (event) => {
            postSubscription({
              customerEmail: event.data.customer.email,
              customerId: event.data.customer.id,
              planName: event.data.product.name as "basic" | "pro",
              productId: event.data.product.id,
            });
          },
          onSubscriptionCanceled: async (event) => {
            const { customerId } = event.data;
            await db.user.update({
              where: { id: customerId },
              data: { plan: Plan.FREE },
            });
          },
        }),
      ],
    }),
  ],
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  emailVerification: {
    async sendVerificationEmail({ user, url }) {
      sendEmailVerification(user.email, url);
    },
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    expiresIn: 3600,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        enum: [Role.USER, Role.ADMIN],
        required: false,
      },
      plan: {
        type: "string",
        enum: [Plan.BASIC, Plan.PRO],
        required: false,
      },
    },
  },
  //...
});
