import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Authentication pages
import LoginPage from './pages/authentication_pages/login_page';
import VerifyEmail from './pages/authentication_pages/verify_email';
import RegistrationPage from './pages/authentication_pages/registration_page'; 
import WaitingVerification from './pages/authentication_pages/waiting_verification_email';
import CompleteFitnessProfile from './pages/authentication_pages/complete_fitness_page'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>

        // Authentication pages
        <Route
          path = "login/"
          element = {<LoginPage/>}
        />

        <Route
          path = "/verify-email"
          element = {<VerifyEmail/>}
        />

        <Route
          path = "/register"
          element = {<RegistrationPage/>}
        />

        <Route
          path = "/waiting-verification"
          element = {<WaitingVerification/>}
        />

        <Route
          path = "/complete-fitness-profile"
          element = {<CompleteFitnessProfile/>}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
