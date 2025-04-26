import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';
import Navbar from '../components/Navbar';

function HomeFeed() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created_at');

  useEffect(() => {
    fetchPosts();
  }, [sortBy]);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order(sortBy, { ascending: false });

    if (error) {
      console.error('Error fetching posts:', error);
    } else {
      setPosts(data);
    }
  }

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
      overflowX: 'hidden'
    }}>
      <Navbar />

      <div style={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px'
      }}>
        <h1 style={{
          color: 'white',
          fontSize: '2.5rem',
          marginBottom: '30px',
          textAlign: 'center',
          textShadow: '2px 2px 6px rgba(0, 0, 0, 0.7)'
        }}>
          Explore Recent Posts
        </h1>

        {/* Search and Sort Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '20px',
          gap: '10px'
        }}>
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '8px',
              flexGrow: 1,
              minWidth: '200px'
            }}
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ padding: '8px' }}
          >
            <option value="created_at">Newest</option>
            <option value="upvotes">Most Upvoted</option>
          </select>
        </div>

        {/* Posts List */}
        {posts.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'white' }}>No posts yet!</p>
        ) : (
          posts
            .filter(post => post.title.toLowerCase().includes(searchTerm.toLowerCase()))
            .map((post) => (
              <div
                key={post.id}
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                  borderRadius: '12px',
                  padding: '20px',
                  marginBottom: '20px',
                  width: '100%',
                  maxWidth: '600px',
                  textAlign: 'left',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.6)',
                  color: 'white'
                }}
              >
                <Link to={`/post/${post.id}`} style={{ textDecoration: 'none', color: 'white' }}>
                  <h2 style={{ marginBottom: '10px' }}>{post.title}</h2>
                </Link>
                <p style={{ marginBottom: '5px' }}>
                  Created at: {new Date(post.created_at).toLocaleString()}
                </p>
                <p>Upvotes: {post.upvotes}</p>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

export default HomeFeed;
