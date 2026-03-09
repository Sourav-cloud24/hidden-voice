import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Button,
} from "@react-email/components";

interface VerificationEmailProps {
  name?: string;
  verificationCode: string;
}

export default function VerificationEmail({
  name = "User",
  verificationCode,
}: VerificationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your verification code is {verificationCode}</Preview>

      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Verify Your Account</Heading>

          <Text style={text}>Hi {name},</Text>

          <Text style={text}>
            Thank you for signing up. Please use the verification code below to
            complete your registration.
          </Text>

          <Section style={otpContainer}>
            <Text style={otpText}>{verificationCode}</Text>
          </Section>

          <Text style={text}>
            This code will expire in <strong>10 minutes</strong>.
          </Text>

          <Text style={footer}>
            If you did not request this, please ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Ubuntu, sans-serif",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "40px auto",
  padding: "30px",
  borderRadius: "8px",
  maxWidth: "480px",
};

const heading = {
  fontSize: "24px",
  fontWeight: "600",
  marginBottom: "20px",
};

const text = {
  fontSize: "16px",
  lineHeight: "24px",
  marginBottom: "16px",
};

const otpContainer = {
  backgroundColor: "#f1f5f9",
  padding: "20px",
  textAlign: "center" as const,
  borderRadius: "8px",
  margin: "20px 0",
};

const otpText = {
  fontSize: "32px",
  fontWeight: "700",
  letterSpacing: "4px",
};

const footer = {
  fontSize: "14px",
  color: "#6b7280",
  marginTop: "20px",
};