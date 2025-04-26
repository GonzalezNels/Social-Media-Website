import { useState } from 'react';
import { supabase } from '../supabase';

function CreatePostForm({ onPostCreated }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title) {
      alert('Title is required!');
      return;
    }

    const { data, error } = await supabase.from('posts').insert([
      { title: title, content: content, image_url: imageUrl }
    ]);

    if (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post.');
    } else {
      alert('Post created successfully!');
      setTitle('');
      setContent('');
      setImageUrl('');
      onPostCreated(); // Tell the parent (HomeFeed) to refresh posts
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h2>Create a New Post</h2>
      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        style={{ display: 'block', marginBottom: '10px', width: '300px' }}
      />
      <textarea
        placeholder="Post Content (optional)"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ display: 'block', marginBottom: '10px', width: '300px', height: '100px' }}
      ></textarea>
      <input
        type="text"
        placeholder="Image URL (optional)"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        style={{ display: 'block', marginBottom: '10px', width: '300px' }}
      />
      <button type="submit">Create Post</button>
    </form>
  );
}

export default CreatePostForm;
