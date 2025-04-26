import Navbar from './Navbar';
import CreatePostForm from './CreatePostForm';

function CreatePostPage() {
  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundImage: 'url(https://images.unsplash.com/photo-1506744038136-46273834b3fb)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      overflowX: 'hidden',
    }}>
      <Navbar />

      {/* Wrapper that forces center */}
      <div style={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}>
        <h1 style={{
          color: 'white',
          fontSize: '2.5rem',
          marginBottom: '20px',
          textAlign: 'center',
          textShadow: '2px 2px 6px rgba(0, 0, 0, 0.7)'
        }}>
          Where did you travel to?
        </h1>

        {/* Form card */}
        <div style={{
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          padding: '30px',
          borderRadius: '15px',
          width: '100%',
          maxWidth: '400px',
          boxShadow: '0px 4px 20px rgba(0,0,0,0.6)'
        }}>
          <CreatePostForm />
        </div>
      </div>
    </div>
  );
}

export default CreatePostPage;
