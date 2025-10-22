import PropTypes from 'prop-types'
import { Button, Container } from '../ui'

/**
 * Call-to-Action Section Component
 * Encourages users to sign up
 */
const CTA = ({ onSignUpClick }) => {
  return (
    <section className="py-20">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Ready to Start Your Musical Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of students learning music the modern way
          </p>
          <Button 
            variant="primary" 
            size="lg"
            onClick={onSignUpClick}
            className="text-xl"
          >
            Sign Up Now - It&apos;s Free! 🎉
          </Button>
        </div>
      </Container>
    </section>
  )
}

CTA.propTypes = {
  onSignUpClick: PropTypes.func,
}

export default CTA
