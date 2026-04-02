import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Profile () {
  const [user, setUser] = useState( null )
  const navigate = useNavigate()

  useEffect( () => {
    const userId = localStorage.getItem( 'userId' )
    if ( !userId ) {
      navigate( '/' )
      return
    }
    axios.get( `http://localhost:8080/user/${userId}` )
      .then( res => setUser( res.data ) )
      .catch( () => alert( 'Failed to load profile' ) )
  }, [] )

  const handleLogout = () => {
    localStorage.clear()
    navigate( '/' )
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Profile</h2>
      <nav>
        <a href="/home">Home</a> |
        <a href="/profile"> Profile</a> |
        <button onClick={handleLogout}>Logout</button>
      </nav>
      {user ? (
        <div>
          <p><strong>ID:</strong>       {user.id}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong>    {user.email}</p>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  )
}

export default Profile
