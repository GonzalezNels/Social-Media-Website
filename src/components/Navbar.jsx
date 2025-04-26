import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#00b894',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1px 15px',  // ✅ Smaller padding now
      color: 'white',
      fontWeight: 'bold',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
    }}>
      <div style={{ fontSize: '1.2rem' }}>
        Nomad - The Site for Travel Gurus!
      </div>

      <div style={{
        display: 'flex',
        gap: '15px',   // ✅ Nice space between Home and Create New Post
      }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1rem' }}>
          Home
        </Link>
        <Link to="/create" style={{ color: 'white', textDecoration: 'none', fontSize: '1rem' }}>
          Create New Post
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
