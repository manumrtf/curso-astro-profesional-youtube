import { Plan } from "@prisma/client";
import crypto from "crypto";

export interface QRAccessData {
  userId: string;
  membershipType: typeof Plan.BASIC | typeof Plan.PRO;
  expiresAt: number;
  nonce: string;
}

export function createSecureAccessHash(data: QRAccessData) {
  const hashingKey = import.meta.env.SECURE_HASHING_KEY;
  const { userId, membershipType, expiresAt, nonce } = data;
  const payload = `${userId}:${membershipType}:${expiresAt}:${nonce}`;
  return crypto
    .createHash("sha256")
    .update(`${payload}:${hashingKey}`)
    .digest("hex");
}
