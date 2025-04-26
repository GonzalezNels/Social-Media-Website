import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';
import Navbar from '../components/Navbar';

function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  async function fetchPost() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) console.error(error);
    else setPost(data);
  }

  async function fetchComments() {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', id)
      .order('created_at', { ascending: true });

    if (error) console.error(error);
    else setComments(data);
  }

  async function handleUpvote() {
    const { error } = await supabase
      .from('posts')
      .update({ upvotes: post.upvotes + 1 })
      .eq('id', id);

    if (!error) {
      setPost({ ...post, upvotes: post.upvotes + 1 });
    }
  }

  async function handleDelete() {
    const confirmDelete = window.confirm('Are you sure you want to delete this post?');
    if (confirmDelete) {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

      if (!error) navigate('/');
    }
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    if (comment.trim() === '') return;

    const { error } = await supabase
      .from('comments')
      .insert({ post_id: id, content: comment });

    if (!error) {
      setComment('');
      fetchComments();
    }
  }

  if (!post) return <div>Loading...</div>;

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      paddingTop: '80px',
    }}>
      <Navbar />

      <div style={{
        maxWidth: '700px',
        margin: '0 auto',
        padding: '30px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        borderRadius: '10px',
        textAlign: 'center',
        color: 'white',
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: '20px',
          textShadow: '2px 2px 8px rgba(0,0,0,0.8)'
        }}>
          {post.title}
        </h1>

        {post.image_url && (
          <img
            src={post.image_url}
            alt="Post"
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }}
          />
        )}

        <p style={{ marginBottom: '10px' }}>{post.content}</p>

        <p><strong>Upvotes:</strong> {post.upvotes}</p>

        {/* Upvote Button */}
        <div style={{ marginTop: '10px' }}>
          <button
            onClick={handleUpvote}
            style={{
              padding: '8px 16px',
              backgroundColor: '#00b894',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '1rem',
              marginBottom: '20px',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#019170'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#00b894'}
          >
            Upvote
          </button>
        </div>

        <p><strong>Created at:</strong> {new Date(post.created_at).toLocaleString()}</p>

        {/* Edit & Delete Buttons */}
        <div style={{ marginTop: '20px' }}>
          <button
            onClick={() => navigate(`/edit/${id}`)}
            style={{
              backgroundColor: '#00b894',
              color: 'white',
              padding: '10px 20px',
              marginRight: '10px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#019170'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#00b894'}
          >
            Edit Post
          </button>

          <button
            onClick={handleDelete}
            style={{
              backgroundColor: '#e74c3c',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#c0392b'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#e74c3c'}
          >
            Delete Post
          </button>
        </div>

        {/* Comments Section */}
        <div style={{ marginTop: '40px', textAlign: 'left' }}>
          <h2>Comments</h2>

          {comments.length === 0 ? (
            <p>No comments yet. Be the first!</p>
          ) : (
            comments.map((c) => (
              <div key={c.id} style={{ marginBottom: '10px' }}>
                {c.content}
              </div>
            ))
          )}

          <form onSubmit={handleCommentSubmit} style={{ marginTop: '20px' }}>
            <input
              type="text"
              placeholder="Write a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{
                width: '80%',
                padding: '10px',
                borderRadius: '5px',
                border: '1px solid #ccc',
                marginRight: '10px'
              }}
            />
            <button
              type="submit"
              style={{
                padding: '10px 15px',
                backgroundColor: '#00b894',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'background-color 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#019170'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#00b894'}
            >
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default PostPage;
