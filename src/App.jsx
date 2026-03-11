import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AddTask from './pages/AddTask';
import TaskList from './pages/TaskList';
import TaskSummary from './pages/TaskSummary';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow w-full px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<AddTask />} />
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/summary" element={<TaskSummary />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-center items-center">
            <p className="text-sm text-gray-500">
              TaskFlow Pro &copy; {new Date().getFullYear()} - Productivity Reimagined
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
