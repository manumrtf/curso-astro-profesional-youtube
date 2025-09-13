import { POLAR_PRODUCTS } from "@/lib/polar-client";
import { db } from "@/lib/prisma";
import { Plan } from "@prisma/client";
import { Resend } from "resend";
import PostSubscription from "@/components/mails/post-subscription";
import { createInvoicePDF } from "./create-invoice-pdf";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export async function postSubscription({
  customerId,
  productId,
  customerEmail,
  planName,
}: {
  customerId: string;
  productId: string;
  customerEmail: string;
  planName: "basic" | "pro";
}) {
  const productPlansAssoc = {
    [POLAR_PRODUCTS.basic]: Plan.BASIC,
    [POLAR_PRODUCTS.pro]: Plan.PRO,
  };
  const plan = productPlansAssoc[productId];
  await db.user.update({
    where: { id: customerId },
    data: { plan },
  });
  const invoinceNumber = crypto.randomUUID();
  const pdfBytes = await createInvoicePDF({
    customerEmail,
    currency: "EUR",
    amount: planName === "basic" ? 25 : 40,
    customerName: customerEmail,
    membershipType: planName,
    invoiceNumber: invoinceNumber,
    date: new Date(),
    companyName: "FitZone Gym",
  });

  const { data, error } = await resend.emails.send({
    from: "Astro Pro <onboarding@resend.dev>",
    to: [customerEmail],
    subject: "Welcome to FitZone Gym",
    react: <PostSubscription userName={customerEmail} planName={planName} />,
    attachments: [
      {
        filename: `invoice-${invoinceNumber}.pdf`,
        content: Buffer.from(pdfBytes),
      },
    ],
  });

  if (error) {
    return console.error({ error });
  }

  console.log({ data });
}

postSubscription({
  customerEmail: "manumrtf@gmail.com",
  customerId: "0rQ1Ixih4ME37t0ym2IRgpu1NzzXF7Y7",
  planName: "pro",
  productId: POLAR_PRODUCTS.pro,
});
