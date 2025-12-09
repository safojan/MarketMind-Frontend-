/**
 * Get proxied image URL to bypass CORS restrictions
 * @param imageUrl - Original image URL
 * @param useProxy - Whether to use the proxy (default: true for external URLs)
 */
export function getImageUrl(imageUrl: string, useProxy: boolean = true): string {
  if (!imageUrl) return '';
  
  // If it's a relative URL or already from our domain, return as-is
  if (imageUrl.startsWith('/') || imageUrl.includes(window.location.hostname)) {
    return imageUrl;
  }
  
  // For external URLs, use proxy if enabled
  if (useProxy) {
    return `/api/image-proxy?url=${encodeURIComponent(imageUrl)}`;
  }
  
  return imageUrl;
}

/**
 * Check if an image URL is likely to have CORS issues
 */
export function needsProxy(imageUrl: string): boolean {
  if (!imageUrl) return false;
  
  // Local URLs don't need proxy
  if (imageUrl.startsWith('/') || imageUrl.includes('localhost')) {
    return false;
  }
  
  // External URLs likely need proxy
  return imageUrl.startsWith('http://') || imageUrl.startsWith('https://');
}
