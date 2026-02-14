'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Key, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

type AuthMode = 'login' | 'register' | 'activate';

export default function AuthForm() {
    const router = useRouter();
    const [mode, setMode] = useState<AuthMode>('login');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [activationKey, setActivationKey] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const res = await signIn('credentials', {
            email,
            password,
            redirect: false,
        });

        if (res?.error) {
            setError(res.error);
            setLoading(false);
        } else {
            router.push('/dashboard');
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ firstName, lastName, email, password }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Error registering');

            setSuccess('Compte créé avec succès ! Attendez votre clé d\'activation.');
            setMode('activate');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleActivate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const res = await fetch('/api/auth/activate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, activationKey }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Error activating');

            setSuccess('Compte activé ! Vous pouvez maintenant vous connecter.');
            setMode('login');
            setPassword(''); // Clear password for security
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            {/* Header Tabs */}
            <div className="flex border-b border-slate-100">
                <button
                    onClick={() => setMode('login')}
                    className={clsx(
                        "flex-1 py-4 text-sm font-medium transition-colors",
                        mode === 'login' ? "text-[#0A2A4A] border-b-2 border-[#0A2A4A] bg-slate-50" : "text-slate-400 hover:text-slate-600"
                    )}
                >
                    Connexion
                </button>
                <button
                    onClick={() => setMode('register')}
                    className={clsx(
                        "flex-1 py-4 text-sm font-medium transition-colors",
                        mode === 'register' ? "text-[#0A2A4A] border-b-2 border-[#0A2A4A] bg-slate-50" : "text-slate-400 hover:text-slate-600"
                    )}
                >
                    Inscription
                </button>
                <button
                    onClick={() => setMode('activate')}
                    className={clsx(
                        "flex-1 py-4 text-sm font-medium transition-colors",
                        mode === 'activate' ? "text-[#0A2A4A] border-b-2 border-[#0A2A4A] bg-slate-50" : "text-slate-400 hover:text-slate-600"
                    )}
                >
                    Activer
                </button>
            </div>

            <div className="p-8">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold text-[#0A2A4A] mb-2">Portail Conseillers</h2>
                    <p className="text-slate-500 text-sm">Groupe Financier Ste-Foy</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-lg flex items-start gap-3">
                        <AlertCircle size={20} className="shrink-0" />
                        <p>{error}</p>
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 bg-green-50 text-green-600 text-sm rounded-lg flex items-start gap-3">
                        <CheckCircle size={20} className="shrink-0" />
                        <p>{success}</p>
                    </div>
                )}

                <form onSubmit={mode === 'login' ? handleLogin : mode === 'register' ? handleRegister : handleActivate} className="space-y-5">

                    {mode === 'register' && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Prénom"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2A4A]/20 focus:border-[#0A2A4A] transition-all text-sm"
                                    required
                                />
                            </div>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Nom"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2A4A]/20 focus:border-[#0A2A4A] transition-all text-sm"
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="email"
                            placeholder="Courriel professionnel (@ia.ca)"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2A4A]/20 focus:border-[#0A2A4A] transition-all text-sm"
                            required
                        />
                    </div>

                    {(mode === 'login' || mode === 'register') && (
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="password"
                                placeholder={mode === 'register' ? "Mot de passe (min 8 car.)" : "Mot de passe"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2A4A]/20 focus:border-[#0A2A4A] transition-all text-sm"
                                required
                            />
                        </div>
                    )}

                    {mode === 'activate' && (
                        <div className="relative">
                            <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Clé d'activation (ex: GFSF-1234)"
                                value={activationKey}
                                onChange={(e) => setActivationKey(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A2A4A]/20 focus:border-[#0A2A4A] transition-all text-sm"
                                required
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-[#0A2A4A] hover:bg-[#0D3A66] text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Chargement...' : mode === 'login' ? 'Se connecter' : mode === 'register' ? 'S\'inscrire' : 'Activer le compte'}
                        {!loading && <ArrowRight size={18} />}
                    </button>

                    {mode === 'login' && (
                        <div className="text-center">
                            <a href="#" className="text-sm text-[#0D6DB5] hover:underline">Mot de passe oublié ?</a>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}
