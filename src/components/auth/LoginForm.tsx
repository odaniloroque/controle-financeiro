'use client'

import { useState } from 'react'
import { signIn, signUp } from '@/lib/auth/actions'

export default function LoginForm() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)
    const [isSignUp, setIsSignUp] = useState(false)

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)
        setError(null)
        setSuccess(null)

        const formData = new FormData(e.currentTarget)

        try {
            const result = isSignUp ? await signUp(formData) : await signIn(formData)

            if ('error' in result) {
                setError(getErrorMessage(result.error || 'Erro desconhecido'))
            } else if ('success' in result) {
                setSuccess(result.success || '')
            }
        } catch (err) {
            setError('Erro ao processar requisição')
        } finally {
            setIsLoading(false)
        }
    }

    function getErrorMessage(error: string): string {
        if (error.toLowerCase().includes('invalid login') || error.toLowerCase().includes('invalid credentials')) {
            return 'E-mail ou senha incorretos.'
        }
        if (error.toLowerCase().includes('email not confirmed')) {
            return 'Por favor, confirme seu e-mail antes de fazer login.'
        }
        if (error.toLowerCase().includes('user not found')) {
            return 'Usuário não encontrado.'
        }
        return error
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-bg-primary transition-colors">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-bitcoin-orange/10 via-bitcoin-light/10 to-orange-500/10 animate-gradient"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(247,147,26,0.1)_0%,transparent_50%)] animate-pulse"></div>

            <div className="w-full max-w-md relative z-10">
                {/* Card */}
                <div className="bg-bg-surface/70 backdrop-blur-xl border border-border-color rounded-2xl p-8 shadow-2xl bitcoin-glow transition-colors">
                    {/* Icon */}
                    <div className="text-center mb-8">
                        <div className="text-6xl mb-4 animate-bounce">💰</div>
                        <h1 className="text-3xl font-heading font-bold bg-gradient-to-r from-bitcoin-orange to-bitcoin-light bg-clip-text text-transparent mb-2">
                            Controle Financeiro
                        </h1>
                        <p className="text-text-secondary text-sm">
                            Gerencie suas finanças com inteligência
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                                E-mail
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="w-full px-4 py-3 bg-input-bg border border-input-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-bitcoin-orange focus:border-transparent transition"
                                placeholder="seu@email.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-2">
                                Senha
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                minLength={6}
                                className="w-full px-4 py-3 bg-input-bg border border-input-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-bitcoin-orange focus:border-transparent transition"
                                placeholder="••••••••"
                            />
                        </div>

                        {/* Error/Success Messages */}
                        {error && (
                            <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="text-green-400 text-sm bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                                {success}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-bitcoin-orange to-bitcoin-dark text-white font-medium py-3 px-4 rounded-lg hover:from-bitcoin-dark hover:to-bitcoin-orange focus:outline-none focus:ring-2 focus:ring-bitcoin-orange focus:ring-offset-2 focus:ring-offset-bg-primary transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-bitcoin-orange/50 bitcoin-glow"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                    {isSignUp ? 'Criando conta...' : 'Entrando...'}
                                </span>
                            ) : (
                                isSignUp ? 'Criar Conta' : 'Entrar'
                            )}
                        </button>

                        {/* Toggle Sign Up */}
                        <div className="text-center">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsSignUp(!isSignUp)
                                    setError(null)
                                    setSuccess(null)
                                }}
                                className="text-sm text-text-secondary hover:text-bitcoin-orange transition"
                            >
                                {isSignUp ? 'Já tem uma conta? Entrar' : 'Não tem conta? Criar agora'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-center text-text-secondary text-sm mt-8">
                    © 2026 Controle Financeiro. Seus dados são seguros.
                </p>
            </div>
        </div>
    )
}
