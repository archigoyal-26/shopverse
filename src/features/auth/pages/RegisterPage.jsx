import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import RegisterForm from '../components/RegisterForm';

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="Demo registration - stored locally in your browser"
      footer={<>Already registered? <Link to="/login" className="font-semibold text-brand-700 hover:underline">Log in</Link></>}
    >
      <RegisterForm />
    </AuthCard>
  );
}
