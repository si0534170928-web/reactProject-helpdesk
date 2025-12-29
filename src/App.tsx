
import './App.css'
import MainLayout from './components/Layout/mainLayout';
import { Routes, Route } from 'react-router-dom';
import MessageAndError from './components/massage&error';
import ProtectRoutes from './components/protectRoutes';
import BrandedLoader from './components/BrandedLoader';
import RouteLoader from './components/RouteLoader';
import { useEffect, useState, Suspense, lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { verifyToken, initializeAuth } from './store/AuthSlice';
import type { RootState, AppDispatch } from './store/store';

// Lazy load components for code splitting
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const NotFound = lazy(() => import('./pages/404'));
const TicketDetails = lazy(() => import('./pages/TicketDetails'));
const NewTicket = lazy(() => import('./pages/NewTicket'));
const TicketsPage = lazy(() => import('./pages/TicketsPage'));
const FAQ = lazy(() => import('./pages/FAQ'));

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { isInitialized, loading } = useSelector((state: RootState) => state.auth);
  const [showLoader, setShowLoader] = useState(true);
  const [authCheckComplete, setAuthCheckComplete] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && !isInitialized) {
      dispatch(verifyToken());
    } else if (!token) {
      // No token, mark auth check as complete immediately
      setAuthCheckComplete(true);
      dispatch(initializeAuth()); // Initialize auth state even without token
    }
  }, [dispatch, isInitialized]);

  useEffect(() => {
    if (isInitialized && !loading) {
      setAuthCheckComplete(true);
      // Show branded loader for a moment
      const timer = setTimeout(() => {
        setShowLoader(false);
      }, 1500); // Reduced to 1.5 seconds
      return () => clearTimeout(timer);
    }
  }, [isInitialized, loading]);

  // Simple fallback timeout - prevent infinite loading
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      if (!authCheckComplete) {
        console.warn('Auth timeout - forcing completion');
        setAuthCheckComplete(true);
        setShowLoader(false);
      }
    }, 6000); // 6 seconds max loading time
    
    return () => clearTimeout(fallbackTimer);
  }, []); // Run only once

  // Show branded loader during auth initialization
  if (!authCheckComplete || showLoader) {
    return (
      <>
        <BrandedLoader 
          isVisible={true} 
          onLoadingComplete={() => setShowLoader(false)}
        />
        <MessageAndError />
      </>
    );
  }

  return (
    <>
      <MessageAndError />
      <Suspense fallback={<RouteLoader message="Loading page..." />}>
        <Routes>
          <Route path="/" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register/>} />
          <Route path="/faq" element={<MainLayout><FAQ /></MainLayout>} />
          <Route element={<ProtectRoutes />}>    
            <Route path="/tickets" element={<MainLayout><TicketsPage /></MainLayout>} />
            <Route path='/tickets/:id' element={<MainLayout><TicketDetails /></MainLayout>} />
            <Route path='/tickets/new' element={<MainLayout><NewTicket/></MainLayout>} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App