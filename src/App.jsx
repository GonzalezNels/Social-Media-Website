import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeFeed from './components/HomeFeed';
import PostPage from './components/PostPage'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeFeed />} />
        <Route path="/post/:id" element={<PostPage />} />
      </Routes>
    </Router>
  );
}

export default App;
