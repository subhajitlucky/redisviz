import { Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Home from '@/pages/Home';
import Architecture from '@/pages/Architecture';
import DataStructures from '@/pages/DataStructures';
import CommandExecution from '@/pages/CommandExecution';
import MemoryManagement from '@/pages/MemoryManagement';
import Persistence from '@/pages/Persistence';
import Replication from '@/pages/Replication';
import Sentinel from '@/pages/Sentinel';
import Cluster from '@/pages/Cluster';
import Performance from '@/pages/Performance';
import UseCases from '@/pages/UseCases';

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <main className="container mx-auto max-w-7xl px-6 md:px-8 py-12 md:py-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/data-structures" element={<DataStructures />} />
          <Route path="/execution" element={<CommandExecution />} />
          <Route path="/memory" element={<MemoryManagement />} />
          <Route path="/persistence" element={<Persistence />} />
          <Route path="/replication" element={<Replication />} />
          <Route path="/sentinel" element={<Sentinel />} />
          <Route path="/cluster" element={<Cluster />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/use-cases" element={<UseCases />} />
        </Routes>
      </main>
      <footer className="py-12 border-t border-border/40">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Redis Visualizer. Built for educational purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
