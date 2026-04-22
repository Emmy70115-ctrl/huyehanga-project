import React from 'react'
import HOME from './components/HOME'
import REGISTER from './components/REGISTER'
import REPORT from './components/REPORT'
import EDIT from './components/EDIT'
import SORT from './components/SORT'

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <div>
      <Router>
        {/* Navbar */}
        <nav className='bg-blue-500 p-4'>
          <div className="container mx-auto flex justify-between items-center">
            <ul className="flex space-x-4 text-white font-medium">
              <li>
                <Link to="/" className='hover:text-yellow-300'>Home</Link>
              </li>
              <li>
                <Link to="/register" className='hover:text-yellow-300'>Register</Link>
              </li>
              <li>
                <Link to="/report" className='hover:text-yellow-300'>Report</Link>
              </li>
              <li>
                <Link to="/sort" className='hover:text-yellow-300'>Sorted</Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HOME />} />
          <Route path="/register" element={<REGISTER />} />
          <Route path="/report" element={<REPORT />} />
          <Route path="/EDIT/:id" element={<EDIT />} />
          <Route path="/sort" element={<SORT />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App