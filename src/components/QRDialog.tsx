import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import QRCode from "react-qr-code";
import { Plan } from "@prisma/client";

import { actions } from "astro:actions";
import { useState } from "react";
interface QRDialogProps {
  userId: string;
  membershipType: typeof Plan.BASIC | typeof Plan.PRO;
  expiresAt: number;
  nonce: string;
}

export function QRDialog({
  userId,
  membershipType,
  expiresAt,
  nonce,
}: QRDialogProps) {
  const [hash, setHash] = useState<string | null>(null);
  async function generateQRHash() {
    const { data, error } = await actions.createSecureAccessHash({
      userId,
      membershipType,
      expiresAt,
      nonce,
    });
    const hash = data;

    if (!hash) {
      console.error("Error al generar el hash");
      return;
    }
    await actions.notifyNewAccess({
      userId,
    });

    setHash(hash);
  }

  const QRData = JSON.stringify({
    userId,
    membershipType,
    expiresAt,
    nonce,
    hash,
  });

  return (
    <Dialog>
      <DialogTrigger onClick={generateQRHash}>Generar QR</DialogTrigger>
      <DialogContent className="flex justify-center items-center">
        {hash && <QRCode value={QRData} />}
      </DialogContent>
    </Dialog>
  );
}
