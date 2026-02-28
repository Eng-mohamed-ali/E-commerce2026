import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/howiiworks';
import Footer from './components/Footer';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';

// Layout component
const Layout = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Outlet />
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

// Home page
const HomePage = () => {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
    </>
  );
};

// Create router with errorElement
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />, // This catches any route errors
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'features',
        element: <Features />,
      },
      {
        path: 'how-it-works',
        element: <HowItWorks />,
      },
      {
        path: 'pricing',
        element: (
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing</h2>
              <p className="text-gray-600">Coming soon...</p>
            </div>
          </div>
        ),
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'signup',
        element: <SignUp />,
      },
    ],
  },
]);

function App() {
  return null;
}

export default App;