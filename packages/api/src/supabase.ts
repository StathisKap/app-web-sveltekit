/**
 *
 *
 *
 */
import { createClient, SupabaseClient } from '@supabase/supabase-js';


/**
 * Supabase API Client
 *
 * This class provides a singleton instance of the Supabase client
 * that can be initialized from your web or mobile app with custom credentials.
 */
class SupabaseAPIClient {
  private static instance: SupabaseAPIClient;
  private client: SupabaseClient | null = null;

  private constructor() {}

  /**
   *
   *
   *
   */
  public static getInstance(): SupabaseAPIClient {
    if (!SupabaseAPIClient.instance) {
      SupabaseAPIClient.instance = new SupabaseAPIClient();
    }
    return SupabaseAPIClient.instance;
  }

  /**
   * Initialize the Supabase client with your credentials
   * Call this once from your app initialization code
   *
   * @param supabaseUrl - Your Supabase project URL
   * @param supabaseKey - Your Supabase service role key or anon key
   * @param options - Optional Supabase client options
   */
  public initialize(
    supabaseUrl: string,
    supabaseKey: string,
    options?: Parameters<typeof createClient>[2]
  ): void {
    if (this.client) {
      console.warn('SupabaseAPIClient is already initialized. Reinitializing...');
    }
    this.client = createClient(supabaseUrl, supabaseKey, options);
  }

  /**
   * Get the Supabase client instance
   * Throws an error if the client hasn't been initialized
   */
  public getClient(): SupabaseClient {
    if (!this.client) {
      throw new Error(
        'SupabaseAPIClient has not been initialized. Call initialize() first with your Supabase credentials.'
      );
    }
    return this.client;
  }

  /**
   * Check if the client has been initialized
   */
  public isInitialized(): boolean {
    return this.client !== null;
  }

  /**
   * Reset the client (useful for testing or switching projects)
   */
  public reset(): void {
    this.client = null;
  }
}

/**
 * Export the singleton instance
 */
export const supabaseClient = SupabaseAPIClient.getInstance();