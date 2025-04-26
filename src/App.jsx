import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeFeed from './components/HomeFeed';
import PostPage from './components/PostPage';
import CreatePostPage from './components/CreatePostPage';
import EditPostPage from './components/EditPostPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeFeed />} />
        <Route path="/post/:id" element={<PostPage />} />
        <Route path="/create" element={<CreatePostPage />} /> {/* 🌟 */}
        <Route path="/edit/:id" element={<EditPostPage />} />
      </Routes>
    </Router>
  );
}

export default App;
