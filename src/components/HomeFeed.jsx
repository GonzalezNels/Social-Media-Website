import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabase';
import CreatePostForm from './CreatePostForm';

function HomeFeed() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // 🔥 for searching
  const [sortBy, setSortBy] = useState('created_at'); // 🔥 for sorting

  useEffect(() => {
    fetchPosts();
  }, [sortBy]); // 🔥 re-fetch if sorting changes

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
    <div style={{ padding: '20px' }}>
      <h1>Passion Forum Home</h1>

      {/* Create New Post */}
      <CreatePostForm onPostCreated={fetchPosts} />

      {/* Search + Sort Controls */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ marginRight: '10px', padding: '5px', width: '200px' }}
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: '5px' }}
        >
          <option value="created_at">Newest</option>
          <option value="upvotes">Most Upvoted</option>
        </select>
      </div>

      {/* Posts List */}
      {posts.length === 0 ? (
        <p>No posts yet!</p>
      ) : (
        posts
          .filter(post =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((post) => (
            <div
              key={post.id}
              style={{
                border: '1px solid black',
                padding: '10px',
                marginBottom: '10px',
              }}
            >
              <Link
                to={`/post/${post.id}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <h2>{post.title}</h2>
              </Link>
              <p>Created at: {new Date(post.created_at).toLocaleString()}</p>
              <p>Upvotes: {post.upvotes}</p>
            </div>
          ))
      )}
    </div>
  );
}

export default HomeFeed;
