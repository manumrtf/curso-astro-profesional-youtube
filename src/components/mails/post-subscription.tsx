import * as React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Button,
  Hr,
  Row,
  Column,
  Tailwind,
} from "@react-email/components";

const GymWelcomeEmail = (props: {
  userName: string;
  planName: "basic" | "pro";
}) => {
  const { userName, planName } = props;
  return (
    <Html lang="en" dir="ltr">
      <Tailwind>
        <Head />
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white rounded-[8px] shadow-lg max-w-[600px] mx-auto text-black">
            {/* Header */}
            <Section className="bg-gradient-to-r from-red-600 to-red-700 text-white text-center py-[40px] rounded-t-[8px]">
              <Heading className="text-[32px] font-bold m-0 mb-[8px] text-black">
                Welcome to FitZone Gym! 💪
              </Heading>
              <Text className="text-[18px] m-0 opacity-90 text-black">
                Your fitness journey starts now
              </Text>
            </Section>

            {/* Main Content */}
            <Section className="px-[40px] py-[32px]">
              <Text className="text-[18px] mb-[24px] leading-relaxed">
                Hi {userName},
              </Text>

              <Text className="text-[16px] mb-[24px] leading-relaxed">
                Congratulations! 🎉 Your gym membership has been successfully
                activated. We're thrilled to have you join our fitness community
                and can't wait to help you achieve your health and wellness
                goals.
              </Text>

              {/* Plan Details */}
              <Section className="bg-gray-50 rounded-[8px] p-[24px] mb-[32px]">
                <Heading className="text-[20px] font-bold text-gray-800 mb-[16px] m-0">
                  Your Membership Details
                </Heading>
                <Row>
                  <Column>
                    <Text className="text-[14px] text-gray-600 mb-[4px] m-0 font-semibold">
                      Plan:
                    </Text>
                    <Text className="text-[16px] text-gray-800 mb-[12px] m-0">
                      {planName}
                    </Text>
                  </Column>
                </Row>
                <Row>
                  <Column>
                    <Text className="text-[14px] text-gray-600 mb-[4px] m-0 font-semibold">
                      Price:
                    </Text>
                    <Text className="text-[16px] text-gray-800 mb-[12px] m-0">
                      {planName === "basic" ? "€25" : "€40"} / monthly
                    </Text>
                  </Column>
                </Row>
                <Row>
                  <Column>
                    <Text className="text-[14px] text-gray-600 mb-[4px] m-0 font-semibold">
                      Start Date:
                    </Text>
                    <Text className="text-[16px] text-gray-800 m-0">
                      Today, {new Date().toLocaleDateString()}
                    </Text>
                  </Column>
                </Row>
              </Section>

              <Text className="text-[16px] text-gray-700 mb-[24px] leading-relaxed">
                We're excited to be part of your fitness journey and look
                forward to seeing you at the gym soon!
              </Text>

              <Text className="text-[16px] text-gray-700 leading-relaxed">
                Stay strong,
                <br />
                <strong>The FitZone Team</strong>
              </Text>
            </Section>

            <Hr className="border-gray-200 my-[32px]" />

            {/* Footer */}
            <Section className="px-[40px] pb-[40px]">
              <Text className="text-[12px] text-gray-500 text-center leading-relaxed m-0">
                FitZone Gym | Calle del Fitness 123, 18600 Motril, Granada,
                Spain
              </Text>
              <Text className="text-[12px] text-gray-500 text-center leading-relaxed m-0 mt-[8px]">
                <a
                  href="https://fitzone.com/unsubscribe"
                  className="text-gray-500 underline"
                >
                  Unsubscribe
                </a>{" "}
                |
                <a
                  href="https://fitzone.com/privacy"
                  className="text-gray-500 underline ml-[8px]"
                >
                  Privacy Policy
                </a>
              </Text>
              <Text className="text-[12px] text-gray-500 text-center leading-relaxed m-0 mt-[8px]">
                © 2025 FitZone Gym. All rights reserved.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default GymWelcomeEmail;
