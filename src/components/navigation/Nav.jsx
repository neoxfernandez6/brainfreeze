
import '../navigation/nav.css' 


export default function Nav () {
  return (
    <div className='Container'>
        <nav className="navbar">
            <div className="logo-section">
                <span>BRAINFREEZE</span>
            </div>
            <div className="nav-links">
                <a href="#">Home</a>
                <a href="#">App</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
            </div>
            <div className="auth-buttons">
                <button className="btn btn-outline">Log In</button>
                <button className="btn btn-solid">Sign Up</button>
            </div>
      </nav>
    </div>
  )
}


