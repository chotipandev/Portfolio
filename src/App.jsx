import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='header'>
        <h1>
          Portfolio
        </h1>
        <nav>
          <li>About</li>
          <li>Profile</li>
          <li>Experience</li>
          <li>Contact</li>
        </nav>
        <button>Resume</button>
      </div>
      <div className='doc'>
        <h3>Hi My name is</h3>
        <h1>Chotipan Seepan.</h1>
        <h1 id='a1'>This is my portfolio web.</h1>
        <p>
          I am a Computer Science student, interested in becoming a Web Developer, and currently learning to become a Front-End Developer. 
          I have a basic understanding of HTML and CSS, and I am currently studying JavaScript and the React framework at a beginner level. 
          Thank you for visiting my website, and I am pleased to meet you!
        </p>
      </div>
    </>
  )
}

export default App
