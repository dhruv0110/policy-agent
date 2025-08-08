import type { AppProps } from 'next/app';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { setAuthToken } from '../lib/api';
import Navbar from 'components/Navbar';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }: AppProps) {
      const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setAuthToken(token);
  }, []);

  return (
   <div key={router.asPath}>
      <Navbar />
      <Component {...pageProps} />
      <ToastContainer />
    </div>
  );
}