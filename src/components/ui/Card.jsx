import PropTypes from 'prop-types'

/**
 * Reusable Card Component
 * For feature cards, content blocks, etc.
 */
const Card = ({ 
  children, 
  className = '',
  hover = true,
  padding = 'lg',
  ...props 
}) => {
  const baseStyles = 'bg-white rounded-2xl shadow-lg border border-gray-100'
  const hoverStyles = hover ? 'hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2' : ''
  
  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  }
  
  return (
    <div 
      className={`${baseStyles} ${hoverStyles} ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hover: PropTypes.bool,
  padding: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
}

export default Card
