import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login () {
  const [form, setForm] = useState( {
    username: '',
    password: ''
  } )
  const navigate = useNavigate()

  const handleChange = ( e ) => {
    setForm( { ...form, [e.target.name]: e.target.value } )
  }

  const handleLogin = async () => {
    try {
      const res = await axios.post( 'http://localhost:8080/login', form )
      localStorage.setItem( 'userId', res.data.id )
      localStorage.setItem( 'username', res.data.username )
      navigate( '/home' )
    } catch ( err ) {
      alert( 'Invalid credentials!' )
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Login</h2>
      <input
        name="username"
        placeholder="Username"
        onChange={handleChange}
      /><br /><br />
      <input
        name="password"
        placeholder="Password"
        type="password"
        onChange={handleChange}
      /><br /><br />
      <button onClick={handleLogin}>Login</button>
      <p>No account? <a href="/register">Register</a></p>
    </div>
  )
}

export default Login
