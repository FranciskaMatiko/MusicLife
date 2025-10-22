import { Link } from 'react-router-dom'
import musiclifeLogo from '/musiclifeLogo.jpg'
import { Container } from '../ui'

/**
 * Footer Component
 * Site footer with links and branding
 */
const Footer = () => {
  const footerSections = [
    {
      title: 'Learn',
      links: [
        { label: 'Lessons', href: '#lessons' },
        { label: 'Instruments', href: '#instruments' },
        { label: 'Theory', href: '#theory' },
        { label: 'Quizzes', href: '#quizzes' },
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Contact', href: '#contact' },
        { label: 'Careers', href: '#careers' },
        { label: 'Blog', href: '#blog' },
      ]
    },
    {
      title: 'Connect',
      links: [
        { label: 'Twitter', href: 'https://twitter.com' },
        { label: 'Instagram', href: 'https://instagram.com' },
        { label: 'Facebook', href: 'https://facebook.com' },
        { label: 'YouTube', href: 'https://youtube.com' },
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white py-12">
      <Container>
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center space-x-3 mb-4 group">
              <img 
                src={musiclifeLogo} 
                alt="MusicLife" 
                className="h-10 w-10 rounded-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-xl font-bold">MusicLife</span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Your gateway to mastering music through interactive learning
            </p>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold mb-4 text-lg">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} MusicLife. All rights reserved. Made with ❤️ for music lovers</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
