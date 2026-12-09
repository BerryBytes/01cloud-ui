import React, { useEffect, useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useAuth0 } from '@auth0/auth0-react';
import { loginAuth0 } from './redux/actions';
import { useHistory } from 'react-router-dom';
import BackdropLoader from '../../components/loader/BackdropLoader';

function Auth0Login() {
  const {
    isLoading: auth0Loading,
    error,
    isAuthenticated,
    loginWithRedirect,
    getAccessTokenSilently, ...rest
  } = useAuth0();

  const [hasDispatched, setHasDispatched] = useState(false);
  const history = useHistory();
  const dispatch = useDispatch();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const delayCallback = (callback: () => void, delay: number) => {
    setTimeout(callback, delay);
  };
  const dispactchLogin = async () => {
    if (hasDispatched) return; // Prevent multiple dispatches
    try {
      const token = await getAccessTokenSilently();
      localStorage.setItem('X-Custom-Auth', token ?? '');
      dispatch(loginAuth0(history, ()=>{
        delayCallback(rest.logout, 3000)
      }));
      setHasDispatched(true);
    } catch (error) {
      console.error('Error during token retrieval or dispatch:', error);
    }
  };

  useEffect(() => {
    if (!isAuthenticated && !auth0Loading && !hasDispatched) {
  loginWithRedirect();
    }
  }, [isAuthenticated, auth0Loading, hasDispatched]);

  useEffect(() => {
    if (isAuthenticated && !hasDispatched) {
      dispactchLogin();
    }
  }, [isAuthenticated, hasDispatched]);

  return (
    <div>
     <BackdropLoader />
    </div>
  );
}

export default Auth0Login;
