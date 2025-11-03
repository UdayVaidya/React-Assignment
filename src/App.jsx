import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EmployeeList from './pages/EmployeeList'
import EmployeeCard from './components/EmployeeCard'
import EmployeeForm from './components/EmployeeForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Employee Directory App</h1>
      <EmployeeList />
    </>
  )
}

export default App
