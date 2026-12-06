import './App.scss';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';

function PlaceholderPage({ title }) {
  return (
    <main style={{ marginLeft: '200px', paddingTop: '80px' }}>
      <h1>{title}</h1>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<PlaceholderPage title="About" />} />
        <Route path="contact" element={<PlaceholderPage title="Contact" />} />
      </Route>
    </Routes>
  );
}