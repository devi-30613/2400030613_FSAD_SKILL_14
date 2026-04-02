import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Home () {
  const navigate = useNavigate()
  const username = localStorage.getItem( 'username' )

  useEffect( () => {
    if ( !localStorage.getItem( 'userId' ) ) {
      navigate( '/' )
    }
  }, [] )

  const handleLogout = () => {
    localStorage.clear()
    navigate( '/' )
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Welcome, {username}! 👋</h2>
      <nav>
        <a href="/home">Home</a> |
        <a href="/profile"> Profile</a> |
        <button onClick={handleLogout}>Logout</button>
      </nav>
      <p>You are logged in successfully!</p>
    </div>
  )
}

export default Home
