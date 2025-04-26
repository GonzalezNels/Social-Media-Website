import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabase';
import CommentSection from './CommentSection';

function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetchPost();
  }, []);

  async function fetchPost() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching post:', error);
    } else {
      setPost(data);
    }
  }

  async function handleUpvote() {
    const { data, error } = await supabase
      .from('posts')
      .update({ upvotes: post.upvotes + 1 })
      .eq('id', post.id)
      .select()
      .single();

    if (error) {
      console.error('Error upvoting:', error);
    } else {
      setPost(data);
    }
  }

  async function handleEdit() {
    const newTitle = prompt('Enter new title:', post.title);
    const newContent = prompt('Enter new content:', post.content);

    if (newTitle !== null && newContent !== null) {
      const { data, error } = await supabase
        .from('posts')
        .update({ title: newTitle, content: newContent })
        .eq('id', post.id)
        .select()
        .single();

      if (error) {
        console.error('Error editing post:', error);
      } else {
        setPost(data);
      }
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm('Are you sure you want to delete this post?');

    if (confirmed) {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', post.id);

      if (error) {
        console.error('Error deleting post:', error);
      } else {
        window.location.href = '/'; // Redirect to home after deleting
      }
    }
  }

  if (!post) return <div>Loading post...</div>;

  return (
    <div>
      <h1>{post.title}</h1>
      {post.image_url && (
        <img
          src={post.image_url}
          alt="Post visual"
          style={{ maxWidth: '400px', marginBottom: '10px' }}
        />
      )}
      <p>{post.content}</p>
      <p>
        Upvotes: {post.upvotes}
        <button onClick={handleUpvote} style={{ marginLeft: '10px' }}>Upvote</button>
      </p>
      <p>Created at: {new Date(post.created_at).toLocaleString()}</p>

      {/* Buttons for Edit and Delete */}
      <div style={{ marginTop: '20px' }}>
        <button onClick={handleEdit} style={{ marginRight: '10px' }}>Edit Post</button>
        <button onClick={handleDelete} style={{ backgroundColor: 'red', color: 'white' }}>Delete Post</button>
      </div>

      {/* Comment Section */}
      <CommentSection postId={post.id} />
    </div>
  );
}

export default PostPage;
