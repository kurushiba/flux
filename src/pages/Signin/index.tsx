import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { authRepository } from '../../modules/auth/auth.repository';
import { useAtom } from 'jotai';
import { currentUserAtom } from '../../modules/auth/current-user.state';
import { toast } from 'sonner';

export default function Signin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useAtom(currentUserAtom);

  const signin = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { user, token } = await authRepository.signin(email, password);
      setCurrentUser(user);
      localStorage.setItem('token', token);
    } catch (error) {
      console.error(error);
      toast.error('ログインに失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  if (currentUser) return <Navigate to="/" />;

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-logo">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="2" width="7" height="7" rx="2" fill="#6366f1" />
            <rect x="11" y="2" width="7" height="7" rx="2" fill="#22d3ee" />
            <rect x="2" y="11" width="7" height="7" rx="2" fill="#22d3ee" />
            <rect x="11" y="11" width="7" height="7" rx="2" fill="#6366f1" />
          </svg>
          Flux
        </div>

        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Sign in to your account</p>

        <form className="auth-form" onSubmit={signin}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="form-input"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="form-input"
              type="password"
              placeholder="Your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            className="btn-primary auth-submit"
            type="submit"
            disabled={!email || !password || isLoading}
          >
            Sign in
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account?
          <Link to="/signup" className="auth-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
