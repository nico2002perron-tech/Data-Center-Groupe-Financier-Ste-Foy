import AuthForm from '@/components/auth/AuthForm';

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4" style={{
            background: 'linear-gradient(135deg, #F0F7FC 0%, #FFFFFF 100%)'
        }}>
            <AuthForm />
        </div>
    );
}
