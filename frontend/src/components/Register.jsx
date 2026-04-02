import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Register () {
  const [form, setForm] = useState( {
    username: '',
    password: '',
    email: ''
  } )
  const navigate = useNavigate()

  const handleChange = ( e ) => {
    setForm( { ...form, [e.target.name]: e.target.value } )
  }

  const handleSubmit = async () => {
    try {
      await axios.post( 'http://localhost:8080/register', form )
      alert( 'Registered successfully!' )
      navigate( '/' )
    } catch ( err ) {
      alert( 'Registration failed!' )
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Register</h2>
      <input
        name="username"
        placeholder="Username"
        onChange={handleChange}
      /><br /><br />
      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
      /><br /><br />
      <input
        name="password"
        placeholder="Password"
        type="password"
        onChange={handleChange}
      /><br /><br />
      <button onClick={handleSubmit}>Register</button>
      <p>Already have an account? <a href="/">Login</a></p>
    </div>
  )
}

export default Register
