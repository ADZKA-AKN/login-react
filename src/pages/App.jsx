import Button from '../components/button'
import Input from '../components/input'
import '../styles/App.css'
import { useState } from 'react'

function App() {
  const [form, setForm] = useState(
    {email: "",
      name: "",
      value: "",
      password: ""
    }
  )


  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value}) 
  }
  const handleClick = (e) => {
    e.preventDefault()
    console.log(form)
    alert("Login berhasil")
  }
  return (
    <div className="min-h-screen from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Login</h1>
        <form className="space-y-4">
          <Input 
            label="Email" 
            type="email" 
            name="email"
            onChange={handleChange} 
            value={form.email}
            placeholder="Enter your email" 
          />
          <Input 
            label="Password" 
            type="password" 
            name="password"
            onChange={handleChange} 
            value={form.password}
            placeholder="Enter your password" 
          />
          <Button type="submit" onClick={handleClick}>Login</Button>
        </form>
      </div>
    </div>
  )
}
export default App
