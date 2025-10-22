/**
 *
 *
 *
 */
import { supabaseClient } from '../supabase';

/**
 * Generic fetcher utility for making authenticated requests
 * Automatically uses the initialized Supabase client's auth token if available
 *
 * @param url - The URL to fetch
 * @param customToken - Optional custom bearer token (overrides Supabase token)
 */
export async function fetcher(url: string, customToken?: string) {
  const headers = new Headers();

  if (customToken) {
    headers.set('Authorization', `Bearer ${customToken}`);
  } else if (supabaseClient.isInitialized()) {
    const client = supabaseClient.getClient();
    const { data: { session } } = await client.auth.getSession();
    if (session?.access_token) {
      headers.set('Authorization', `Bearer ${session.access_token}`);
    }
  }

  const response = await fetch(url, { headers });
  const data = await response.json();
  return data;
}
