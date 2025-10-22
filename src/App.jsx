import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HomePage } from './pages'
import './App.css'

/**
 * Main App Component
 * Sets up routing and global providers
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Add more routes here as needed */}
      </Routes>
    </Router>
  )
}

export default App
