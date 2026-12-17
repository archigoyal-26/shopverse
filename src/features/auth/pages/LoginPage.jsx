import { Link } from 'react-router-dom';
import AuthCard from '../components/AuthCard';
import LoginForm from '../components/LoginForm';

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to access your cart, orders and profile"
      footer={<>New here? <Link to="/register" className="font-semibold text-brand-700 hover:underline">Create an account</Link></>}
    >
      <LoginForm />
    </AuthCard>
  );
}
