import { AuthCard, AuthLink } from "../components/auth-card";
import { LoginForm } from "./login-form";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Login"
      description="Enter your email and password to access."
      footer={
        <>
          {`Don't have an account? `}
          <AuthLink href="/auth/register" label="Register" />
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
