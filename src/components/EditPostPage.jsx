import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import Navbar from '../components/Navbar';

function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    fetchPost();
  }, []);

  async function fetchPost() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) console.error(error);
    else {
      setPost(data);
      setTitle(data.title);
      setContent(data.content);
      setImageUrl(data.image_url || '');
    }
  }

  async function updatePost() {
    const { error } = await supabase
      .from('posts')
      .update({ title, content, image_url: imageUrl })
      .eq('id', id);

    if (error) console.error(error);
    else navigate(`/post/${id}`);
  }

  if (!post) return <div>Loading...</div>;

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: `url(https://images.unsplash.com/photo-1506744038136-46273834b3fb)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <Navbar />

      {/* Center Content Box */}
      <div style={{
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
      }}>
        <div style={{
          width: '100%',
          maxWidth: '600px',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          padding: '30px',
          borderRadius: '10px',
          textAlign: 'center',
          color: 'white',
          boxShadow: '0 0 20px rgba(0,0,0,0.6)'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '20px',
            textShadow: '2px 2px 8px rgba(0,0,0,0.8)'
          }}>
            Edit Your Post
          </h1>

          <input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: '100%',
              marginBottom: '15px',
              padding: '10px',
              fontSize: '1rem',
              borderRadius: '5px',
              border: '1px solid #ccc',
            }}
          />

          <textarea
            placeholder="Post Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              width: '100%',
              marginBottom: '15px',
              padding: '10px',
              fontSize: '1rem',
              height: '150px',
              borderRadius: '5px',
              border: '1px solid #ccc',
            }}
          />

          <input
            type="text"
            placeholder="Image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            style={{
              width: '100%',
              marginBottom: '20px',
              padding: '10px',
              fontSize: '1rem',
              borderRadius: '5px',
              border: '1px solid #ccc',
            }}
          />

          <button
            onClick={updatePost}
            style={{
              backgroundColor: '#00b894',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#019170'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#00b894'}
          >
            Update Post
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditPostPage;
