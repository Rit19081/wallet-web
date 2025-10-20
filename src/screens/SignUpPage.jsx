import { SignUp } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'
import { COLORS } from '@/constants/colors.js'

export function SignUpPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: COLORS.background,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="card" style={{ 
        maxWidth: '480px', 
        width: '100%',
        padding: '40px',
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            background: COLORS.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: `0 20px 40px ${COLORS.primary}30`
          }}>
            <img src="/logo.png" alt="logo" style={{ height: '40px', width: '40px' }} />
          </div>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '800',
            color: COLORS.text,
            marginBottom: '8px'
          }}>
            Create Account
          </h1>
          <p style={{ color: COLORS.textLight, fontSize: '16px' }}>
            Join us to start managing your finances
          </p>
        </div>

        <SignUp 
          appearance={{
            elements: {
              formButtonPrimary: 'btn btn-primary',
              card: 'shadow-none border-0 bg-transparent',
              headerTitle: 'hidden',
              headerSubtitle: 'hidden',
              socialButtonsBlockButton: 'btn btn-secondary',
              formFieldInput: 'input',
              formFieldLabel: 'text-gray-700 font-semibold',
              footerActionLink: 'text-purple-600 hover:text-purple-700',
              identityPreviewText: 'text-gray-600',
              formResendCodeLink: 'text-purple-600 hover:text-purple-700'
            }
          }}
          afterSignUpUrl="/"
          signInUrl="/sign-in"
        />
        
        <div style={{ marginTop: '24px', color: COLORS.textLight }}>
          <span>Already have an account? </span>
          <Link 
            to="/sign-in" 
            style={{ 
              color: COLORS.primary, 
              textDecoration: 'none', 
              fontWeight: '600' 
            }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}