import { defineAction, ActionError } from "astro:actions";
import { z } from "astro:schema";
import { POLAR_PRODUCTS, type PlanType } from "@/lib/polar-client";
import { polarClient } from "@/lib/polar-client";
import { createSecureAccessHash } from "@/utils/create-secure-access-hash";
import Pusher from "pusher";
export const server = {
  createCheckout: defineAction({
    input: z.object({
      plan: z.enum(["basic", "pro"]),
      userId: z.string(),
      successUrl: z.string().url(),
    }),
    handler: async (input) => {
      const { plan, userId, successUrl } = input;
      const productId = POLAR_PRODUCTS[plan as PlanType];
      try {
        const checkout = await polarClient.checkouts.create({
          products: [productId],
          externalCustomerId: userId,
          successUrl,
        });
        return checkout;
      } catch (error) {
        console.error(error);
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Error al crear el checkout",
        });
      }
    },
  }),
  createSecureAccessHash: defineAction({
    input: z.object({
      userId: z.string(),
      membershipType: z.enum(["BASIC", "PRO"]),
      expiresAt: z.number(),
      nonce: z.string(),
    }),
    handler: async (input) => {
      const { userId, membershipType, expiresAt, nonce } = input;
      const hash = createSecureAccessHash({
        userId,
        membershipType,
        expiresAt,
        nonce,
      });
      return hash;
    },
  }),
  notifyNewAccess: defineAction({
    input: z.object({
      userId: z.string(),
    }),
    handler: async (input) => {
      const { userId } = input;

      const pusher = new Pusher({
        appId: "2049997",
        key: import.meta.env.PUSHER_KEY,
        secret: import.meta.env.PUSHER_SECRET,
        cluster: "eu",
        useTLS: true,
      });
      pusher.trigger("gym-access", "new-access", {
        userId,
        accessTime: new Date().toISOString(),
      });
    },
  }),
};
