
import api from './api';
import { API_BASE_URL } from '../constants/api';

class GoogleAuthService {
  constructor() {
   
    this.clientId= import.meta.env.VITE_GOOGLE_CLIENT_ID;
    this.clientSecret = import.meta.env.VITE_GOOGLE_CLIENT_SECRET;
    this.redirectUri = window.location.origin + '/auth/google/callback';
    this.scope = 'openid profile email';
  }

  // Generate Google OAuth URL
  getGoogleAuthUrl() {
    const params = new URLSearchParams({
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      response_type: 'code',
      scope: this.scope,
      access_type: 'offline',
      prompt: 'consent'
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  }

  // Exchange authorization code for ID token
  async exchangeCodeForToken(authorizationCode) {
    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
         client_id: this.clientId,
        client_secret: this.clientSecret,  // Move to env in production
        code: authorizationCode,
        grant_type: 'authorization_code',
        redirect_uri: this.redirectUri,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Failed to exchange code for token: ${error.error_description || error.error}`);
    }

    return response.json();
  }

  // Send ID token to your backend
  async authenticateWithBackend(idToken) {
    const response = await fetch(`${API_BASE_URL}/auth/google`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idToken }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Backend authentication failed');
    }

    return response.json();
  }

  // Complete Google OAuth flow
  async handleGoogleCallback(authorizationCode) {
    try {
      // Step 1: Exchange code for tokens
      const tokenData = await this.exchangeCodeForToken(authorizationCode);
      
      // Step 2: Authenticate with backend using ID token
      const loginResponse = await this.authenticateWithBackend(tokenData.id_token);
      
      return loginResponse;
    } catch (error) {
      throw new Error(`Google authentication failed: ${error.message}`);
    }
  }
}

export default new GoogleAuthService();