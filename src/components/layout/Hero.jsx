import PropTypes from 'prop-types'
import { Button, Container } from '../ui'

/**
 * Hero Section Component
 * Main landing section with headline, description, and CTAs
 */
const Hero = ({ onStartLearning, onWatchDemo }) => {
  const musicEmojis = ['🎵', '🎶', '🎸', '🎹', '🥁', '🎺', '🎻']

  return (
    <section className="py-20">
      <Container>
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#111AF2] via-[#9333EA] to-[#111AF2] bg-clip-text text-transparent animate-gradient">
            Master Music,<br />Your Way
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Learn musical notes, theory, and instruments through interactive lessons, 
            quizzes, and virtual practice tools. Start your musical journey today! 🎶
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              size="lg"
              onClick={onStartLearning}
            >
              Start Learning Free
            </Button>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={onWatchDemo}
            >
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Decorative Music Notes */}
        <div className="mt-16 text-6xl text-center opacity-20 space-x-4">
          {musicEmojis.map((emoji, index) => (
            <span key={index} className="inline-block animate-pulse" style={{ animationDelay: `${index * 0.2}s` }}>
              {emoji}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}

Hero.propTypes = {
  onStartLearning: PropTypes.func,
  onWatchDemo: PropTypes.func,
}

export default Hero
