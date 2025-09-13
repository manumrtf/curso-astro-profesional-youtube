import { Resend } from "resend";
import EmailVerification from "@/components/mails/email-verification";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export async function sendEmailVerification(email: string, url: string) {
  const { data, error } = await resend.emails.send({
    from: "Astro Pro <onboarding@resend.dev>",
    to: [email],
    subject: "Verify your email",
    react: <EmailVerification userEmail={email} verificationUrl={url} />,
  });

  if (error) {
    return console.error({ error });
  }

  console.log({ data });
}
