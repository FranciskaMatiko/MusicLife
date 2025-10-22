import { Container } from '../ui'

/**
 * Stats Section Component
 * Displays platform statistics in a gradient background
 */
const Stats = () => {
  const stats = [
    { value: '500+', label: 'Lessons' },
    { value: '10K+', label: 'Students' },
    { value: '50+', label: 'Instruments' },
    { value: '4.9★', label: 'Rating' },
  ]

  return (
    <section className="bg-gradient-to-r from-[#111AF2] to-[#9333EA] py-16">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <div key={index} className="transform hover:scale-110 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-purple-100 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Stats
