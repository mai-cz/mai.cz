import { createClient, SupabaseClient } from 'jsr:@supabase/supabase-js@2';
import { BazosListing } from './types.ts';

export class DatabaseSync {
  private supabase: SupabaseClient;

  constructor(supabaseUrl: string, supabaseKey: string) {
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  async syncListings(
    scrapedListings: BazosListing[],
    platform: string = 'bazos',
    category: string = 'pc'
  ): Promise<{
    new: number;
    updated: number;
    errors: string[];
  }> {
    const result = {
      new: 0,
      updated: 0,
      errors: [],
    };

    for (const listing of scrapedListings) {
      try {
        const { data: existing, error: fetchError } = await this.supabase
          .from('bazos_listings')
          .select('id, external_id')
          .eq('platform', platform)
          .eq('external_id', listing.external_id)
          .single();

        if (fetchError && fetchError.code !== 'PGRST116') {
          throw fetchError;
        }

        if (existing) {
          const { error: updateError } = await this.supabase
            .from('bazos_listings')
            .update({
              last_seen_at: new Date().toISOString(),
              url: listing.url, // Aktualizuj i URL (pro případ opravy)
              title: listing.title,
              description: listing.description,
              price: listing.price,
              location: listing.location,
              zip_code: listing.zip_code,
              contact_name: listing.contact_name,
              contact_phone: listing.contact_phone,
              contact_email: listing.contact_email,
              images: listing.images,
              view_count: listing.view_count,
              raw_data: listing.raw_data,
            })
            .eq('id', existing.id);

          if (updateError) {
            throw updateError;
          }

          result.updated++;
        } else {
          const { error: insertError } = await this.supabase
            .from('bazos_listings')
            .insert({
              platform,
              category,
              external_id: listing.external_id,
              url: listing.url,
              title: listing.title,
              description: listing.description,
              price: listing.price,
              location: listing.location,
              zip_code: listing.zip_code,
              contact_name: listing.contact_name,
              contact_phone: listing.contact_phone,
              contact_email: listing.contact_email,
              images: listing.images,
              view_count: listing.view_count,
              status: 'active',
              raw_data: listing.raw_data,
            });

          if (insertError) {
            throw insertError;
          }

          result.new++;
        }
      } catch (error) {
        console.error(`Error syncing listing ${listing.external_id}:`, error);
        result.errors.push(`Failed to sync ${listing.external_id}: ${error.message}`);
      }
    }

    return result;
  }

  async createHistoryEntry(entry: {
    platform: string;
    category: string;
    scrape_mode: string;
    status: string;
    listings_found: number;
    listings_new: number;
    listings_updated: number;
    pages_scraped: number;
    error_message?: string;
    metadata?: Record<string, unknown>;
  }): Promise<string | null> {
    try {
      const { data, error } = await this.supabase
        .from('scraping_history')
        .insert({
          ...entry,
          run_completed_at: new Date().toISOString(),
        })
        .select('id')
        .single();

      if (error) {
        throw error;
      }

      return data.id;
    } catch (error) {
      console.error('Error creating history entry:', error);
      return null;
    }
  }
}
