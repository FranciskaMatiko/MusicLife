import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import musiclifeLogo from '/musiclifeLogo.jpg'
import { Button, Container } from '../ui'

/**
 * Navigation Component
 * Responsive header with logo, menu items, and CTA buttons
 */
const Navigation = ({ onLoginClick, onGetStartedClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Lessons', href: '#lessons' },
    { label: 'Instruments', href: '#instruments' },
    { label: 'About', href: '#about' },
  ]

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 w-full">
      <Container>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img 
              src={musiclifeLogo} 
              alt="MusicLife" 
              className="h-12 w-12 rounded-full object-cover shadow-md group-hover:scale-110 transition-transform duration-300"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-[#111AF2] to-[#9333EA] bg-clip-text text-transparent">
              MusicLife
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a 
                key={item.label}
                href={item.href} 
                className="text-gray-700 hover:text-[#111AF2] transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
            <Button 
              variant="outline" 
              size="sm"
              onClick={onLoginClick}
            >
              Login
            </Button>
            <Button 
              variant="primary" 
              size="sm"
              onClick={onGetStartedClick}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t">
            {menuItems.map((item) => (
              <a 
                key={item.label}
                href={item.href} 
                className="block text-gray-700 hover:text-[#111AF2] py-2 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button 
              variant="outline" 
              size="md" 
              fullWidth
              onClick={() => {
                setIsMenuOpen(false)
                onLoginClick?.()
              }}
            >
              Login
            </Button>
            <Button 
              variant="primary" 
              size="md" 
              fullWidth
              onClick={() => {
                setIsMenuOpen(false)
                onGetStartedClick?.()
              }}
            >
              Get Started
            </Button>
          </div>
        )}
      </Container>
    </nav>
  )
}

Navigation.propTypes = {
  onLoginClick: PropTypes.func,
  onGetStartedClick: PropTypes.func,
}

export default Navigation
