export interface BazosListing {
  external_id: string;
  url: string;
  title: string;
  description: string | null;
  price: number | null;
  location: string | null;
  zip_code: string | null;
  contact_name: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  images: string[];
  view_count: number;
  raw_data?: Record<string, unknown>;
}

export interface ListingUrl {
  url: string;
  external_id: string;
}

export interface ScrapeResult {
  listings: BazosListing[];
  pages_scraped: number;
  listings_found: number;
  errors: string[];
}

export interface ScrapingHistoryEntry {
  platform: string;
  category: string;
  scrape_mode: string;
  run_started_at: Date;
  run_completed_at: Date | null;
  status: 'running' | 'success' | 'partial_success' | 'failed';
  listings_found: number;
  listings_new: number;
  listings_updated: number;
  listings_deleted: number;
  pages_scraped: number;
  error_message: string | null;
  metadata: Record<string, unknown>;
}
