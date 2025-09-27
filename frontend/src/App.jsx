import React from 'react'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to E-Commerce Microservices</h1>
        <p>Frontend Service - Phase 1</p>
        <div className="services-status">
          <h2>Services Status:</h2>
          <ul>
            <li>Frontend: ✅ Running on port 3000</li>
            <li>User Service: 🔄 Starting...</li>
            <li>Product Service: 🔄 Starting...</li>
            <li>Order Service: 🔄 Starting...</li>
            <li>API Gateway: 🔄 Starting...</li>
          </ul>
        </div>
      </header>
    </div>
  )
}

export default App
