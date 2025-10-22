import { Navigation, Hero, Features, Stats, CTA, Footer } from '../components/layout'

/**
 * Home Page Component
 * Main landing page that composes all sections
 */
const HomePage = () => {
  // Handler functions for user actions
  const handleLogin = () => {
    console.log('Login clicked')
    // TODO: Implement login functionality
  }

  const handleGetStarted = () => {
    console.log('Get Started clicked')
    // TODO: Implement get started functionality
  }

  const handleStartLearning = () => {
    console.log('Start Learning clicked')
    // TODO: Implement start learning functionality
  }

  const handleWatchDemo = () => {
    console.log('Watch Demo clicked')
    // TODO: Implement demo functionality
  }

  const handleSignUp = () => {
    console.log('Sign Up clicked')
    // TODO: Implement sign up functionality
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Navigation 
        onLoginClick={handleLogin}
        onGetStartedClick={handleGetStarted}
      />
      <Hero 
        onStartLearning={handleStartLearning}
        onWatchDemo={handleWatchDemo}
      />
      <Features />
      <Stats />
      <CTA onSignUpClick={handleSignUp} />
      <Footer />
    </div>
  )
}

export default HomePage
