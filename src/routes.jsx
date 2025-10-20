import { createBrowserRouter, Navigate } from 'react-router-dom'
import { SignedIn, SignedOut } from '@clerk/clerk-react'
import { SignInPage } from './screens/SignInPage.jsx'
import { SignUpPage } from './screens/SignUpPage.jsx'
import { HomePage } from './screens/HomePage.jsx'
import { CreatePage } from './screens/CreatePage.jsx'

const Protected = ({ children }) => (
  <>
    <SignedIn>{children}</SignedIn>
    <SignedOut>
      <Navigate to="/sign-in" replace />
    </SignedOut>
  </>
)

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: (
        <Protected>
          <HomePage />
        </Protected>
      ),
    },
    { path: '/create', element: (<Protected><CreatePage /></Protected>) },
    { path: '/sign-in', element: <SignInPage /> },
    { path: '/sign-up', element: <SignUpPage /> },
  ],
  {
    future: {
      v7_startTransition: true,
    },
  }
)


