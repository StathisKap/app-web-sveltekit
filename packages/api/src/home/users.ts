/**
 *
 *
 *
 */
import * as T from '../types';
import * as supabase from '../supabase';


/**
 *
 *
 *
 */
export async function getUsers() {
  const client = supabase.supabaseClient.getClient();
  const { data, error } = await client.functions.invoke('get-users');
  if (error) {
    throw error;
  }
  return data.data as T.User[];
}