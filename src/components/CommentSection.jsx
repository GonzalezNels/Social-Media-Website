import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    fetchComments();
  }, []);

  async function fetchComments() {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching comments:', error);
    } else {
      setComments(data);
    }
  }

  async function handleAddComment(e) {
    e.preventDefault();

    if (!newComment.trim()) {
      return;
    }

    const { error } = await supabase.from('comments').insert([
      { post_id: postId, content: newComment }
    ]);

    if (error) {
      console.error('Error adding comment:', error);
    } else {
      setNewComment('');
      fetchComments(); // Refresh comments
    }
  }

  return (
    <div style={{ marginTop: '40px' }}>
      <h3>Comments</h3>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first!</p>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} style={{ padding: '5px 0' }}>
            {comment.content}
          </div>
        ))
      )}

      <form onSubmit={handleAddComment} style={{ marginTop: '10px' }}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          style={{ width: '300px', marginRight: '10px' }}
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default CommentSection;
