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
export const GoogleDriveLogo = ({ size }: { size?: number }) => <BrandLogo icon={siGoogledrive} size={size} />;
export const HubSpotLogo = ({ size }: { size?: number }) => <BrandLogo icon={siHubspot} size={size} />;
export const MetaLogo = ({ size }: { size?: number }) => <BrandLogo icon={siMeta} size={size} />;
export const InstagramLogo = ({ size }: { size?: number }) => <BrandLogo icon={siInstagram} size={size} />;
export const YoutubeLogo = ({ size }: { size?: number }) => <BrandLogo icon={siYoutube} size={size} />;
export const GoogleAdsLogo = ({ size }: { size?: number }) => <BrandLogo icon={siGoogleads} size={size} />;
export const MailchimpLogo = ({ size }: { size?: number }) => <BrandLogo icon={siMailchimp} size={size} />;
export const WordPressLogo = ({ size }: { size?: number }) => <BrandLogo icon={siWordpress} size={size} />;
