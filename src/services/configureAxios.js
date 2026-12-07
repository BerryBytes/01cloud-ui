import axios from "axios";

import { RESTAPI_ENDPOINT } from "../constants/general";
import { logoutSuccess } from "../pages/login/redux/actions";
import createStore from "../redux/createStore";
import toast, { clearNotifications } from "../components/toast/Toast";
import attachRetry from "./retryRequest";

attachRetry(axios);

export default () => {
  axios.defaults.baseURL = RESTAPI_ENDPOINT;
};

const { store } = createStore();

axios.interceptors.request.use(
  function (config) {
    config.headers.set("X-API-VERSION", "v2");
    if (window?.config?.REACT_APP_AUTH0_MODE?.toLowerCase() !== "legacy") {
      // axios 1.x omits null headers (axios 0.19 sent the string "null"), so
      // only send the header when a token is stored.
      const customAuth = window.localStorage.getItem("X-Custom-Auth");
      if (customAuth) {
        config.headers.set("X-CUSTOM-AUTH", customAuth);
      }
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  function (response) {
  
    return response.data &&
      typeof response.data.success !== "undefined" &&
      typeof response.data.message !== "undefined"
      ? {
          ...response,
          count: response.data.count||undefined,
          data: response.data.data,
          message: response.data.message,
         
        }
      : response;
  },
  function (error) {
    const statusCode = error.response ? error.response.status : null;
    const message = getMessage(error);
    if (statusCode === 401 && (message === "invalid session"||message==="invalid token") ) {
      toast.error(message);
      clearNotifications();
      store.dispatch(logoutSuccess());
      window.location = "/";
    }
    else if (error && error.response && error.response.data && error.response.data.success === 0) { 
      if (error.response.data.message) { 
        error.response.data.error = error.response.data.message;
      }
    }
    return Promise.reject(error);
  }
);

function getMessage(error) {
  let message = "";
  if (error && error.response && error.response.data) { 
    if (error.response.data.error)
      message = error.response.data.error;
    else if (error.response.data.success === 0)
      message = error.response.data.message;
  }
  return message;
}