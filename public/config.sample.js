window.config = {
   REACT_APP_RESTAPI_ENDPOINT: "", // e.g. "https://gateway.xyz.com". Provide the URL of self-hosted 01Cloud API Gateway. Please do not add trailing slash at the end of the URL. 
   REACT_APP_SOCKET_IO_ENDPOINT: "", // e.g. "wss://ws-gateway.xyz.com/ws". Provide the URL of self-hosted 01Cloud API Gateway websocket. Please do not add trailing slash at the end of the URL.
   REACT_APP_GITHUB_AUTHORIZE_ENDPOINT: "https://github.com/login/oauth/authorize",
   REACT_APP_GITHUB_CLIENTID: "", // e.g. "Iv1.1234567890abcdef". Please create an OAuth App in GitHub and provide the Client ID here.
   REACT_APP_OAUTH_REDIRECT_URL: "", // e.g. "https://xyz.com/login/external/github". Provide "/login/external/github" with 01cloud ui app base url. Please provide the same URL as the Authorization callback URL when creating the OAuth App in GitHub.
   REACT_APP_GITLAB_AUTHORIZE_ENDPOINT: "https://gitlab.com/oauth/authorize",
   REACT_APP_GITLAB_CLIENTID: "", // e.g. "1234567890abcdef". Please create an OAuth App in GitLab and provide the Application ID here.
   REACT_APP_GITLAB_OAUTH_REDIRECT_URL: "", // e.g. "https://xyz.com/login/external/gitlab". Provide "/login/external/gitlab" with 01cloud ui app base url. Please provide the same URL as the Redirect URI when creating the OAuth App in GitLab.
   REACT_APP_BITBUCKET_AUTHORIZE_ENDPOINT: "https://bitbucket.org/site/oauth2/authorize",
   REACT_APP_BITBUCKET_CLIENTID: "", // e.g. "1234567890abcdef". Please create an OAuth App in Bitbucket and provide the Client ID here.
   REACT_APP_CLUSTER_MANAGER_OAUTH: "", // e.g. "https://cluster.xyz.com/signin/identifier". Please specify the OAuth provider for cluster manager authentication. You can host cluster manager using https://github.com/BerryBytes/ClusterManager or do not want to use cluster management, please leave it empty.
   REACT_APP_CLUSTER_OAUTH_REDIRECT_URL: "", // e.g. "https://xyz.com/loginsso/clustermanager". Provide "/loginsso/clustermanager" with 01cloud ui app base url.
   REACT_APP_01CLOUD_APPID: "01cloud",
   REACT_APP_01CLOUD_DOCS: "https://docs.01cloud.com",
   REACT_APP_AUTH0_MODE: "", // leave it empty
   REACT_APP_AUTH0_DOMAIN: "", // e.g. "dev-1234567890abcdef.us.auth0.com". Please create an application in Auth0 and provide the domain here.
   REACT_APP_AUTH0_CLIENT_ID: "", // e.g. "1234567890abcdef". Please create an application in Auth0 and provide the Client ID here.
   REACT_APP_AUTH0_AUDIENCE: "", // e.g. "dev-1234567890abcdef.us.auth0.com/api/v2". Please provide the same value as the Identifier when creating the API in Auth0. 
   REACT_APP_RECAPTCHA_SITEKEY: "", // e.g. "1234567890abcdef". Please create a reCAPTCHA v2 in Google reCAPTCHA admin console and provide the Site Key here.
}