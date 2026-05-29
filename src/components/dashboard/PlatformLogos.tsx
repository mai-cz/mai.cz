import type { SimpleIcon } from "simple-icons";
import {
  siShopify,
  siWoocommerce,
  siGoogleanalytics,
  siGoogledrive,
  siHubspot,
  siMeta,
  siInstagram,
  siYoutube,
  siGoogleads,
  siMailchimp,
  siWordpress,
} from "simple-icons";

interface BrandLogoProps {
  icon: SimpleIcon;
  size?: number;
  className?: string;
}

export const BrandLogo = ({ icon, size = 20, className = "" }: BrandLogoProps) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill={`#${icon.hex}`}
    className={className}
  >
    <path d={icon.path} />
  </svg>
);

// Shoptet — Czech platform, not in simple-icons → custom SVG
export const ShoptetLogo = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
    <rect width="40" height="40" rx="8" fill="#2563eb" />
    <text x="20" y="28" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="22" fill="white">S</text>
  </svg>
);

// Convenience exports
export const ShopifyLogo = ({ size }: { size?: number }) => <BrandLogo icon={siShopify} size={size} />;
export const WooCommerceLogo = ({ size }: { size?: number }) => <BrandLogo icon={siWoocommerce} size={size} />;
export const GoogleAnalyticsLogo = ({ size }: { size?: number }) => <BrandLogo icon={siGoogleanalytics} size={size} />;
// Google Drive — custom tricolor SVG (simple-icons is monochrome)
export const GoogleDriveLogo = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg" width={size} height={size}>
    <path fill="#4285F4" d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"/>
    <path fill="#34A853" d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z"/>
    <path fill="#EA4335" d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.5l5.85 11.5z"/>
    <path fill="#0F9D58" d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"/>
    <path fill="#4285F4" d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"/>
    <path fill="#FBBC05" d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"/>
  </svg>
);
export const HubSpotLogo = ({ size }: { size?: number }) => <BrandLogo icon={siHubspot} size={size} />;
export const MetaLogo = ({ size }: { size?: number }) => <BrandLogo icon={siMeta} size={size} />;
export const InstagramLogo = ({ size }: { size?: number }) => <BrandLogo icon={siInstagram} size={size} />;
export const YoutubeLogo = ({ size }: { size?: number }) => <BrandLogo icon={siYoutube} size={size} />;
export const GoogleAdsLogo = ({ size }: { size?: number }) => <BrandLogo icon={siGoogleads} size={size} />;
export const MailchimpLogo = ({ size }: { size?: number }) => <BrandLogo icon={siMailchimp} size={size} />;
export const WordPressLogo = ({ size }: { size?: number }) => <BrandLogo icon={siWordpress} size={size} />;
