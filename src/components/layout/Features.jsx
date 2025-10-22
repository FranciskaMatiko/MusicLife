import { Card, Container } from '../ui'

/**
 * Features Section Component
 * Displays platform features in a grid layout
 */
const Features = () => {
  const features = [
    {
      title: "Interactive Lessons",
      description: "Learn music theory, notes, and scales with structured, engaging lessons",
      icon: "🎵",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Virtual Instruments",
      description: "Practice on virtual piano, guitar, and more right in your browser",
      icon: "🎹",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed progress reports and badges",
      icon: "📊",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      title: "Quizzes & Tests",
      description: "Test your knowledge with interactive quizzes and get instant feedback",
      icon: "✅",
      color: "from-violet-500 to-violet-600"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Why Choose MusicLife?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Everything you need to become a skilled musician, all in one place
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              padding="md"
              className="text-center"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Features
