/**
 * Normalizes URLs to a consistent format
 * Handles: www, http/https, trailing slashes, etc.
 */
export function normalizeUrl(input: string): string {
  let url = input.trim()

  // Remove leading dots or slashes
  url = url.replace(/^[./]+/, "")

  // Add https:// if no protocol
  if (!url.match(/^https?:\/\//)) {
    url = `https://${url}`
  }

  try {
    const parsed = new URL(url)

    // Remove www. prefix
    let hostname = parsed.hostname
    if (hostname.startsWith("www.")) {
      hostname = hostname.substring(4)
    }

    // Remove trailing slash from pathname
    let pathname = parsed.pathname
    if (pathname.endsWith("/") && pathname.length > 1) {
      pathname = pathname.slice(0, -1)
    }

    // Reconstruct URL
    return `https://${hostname}${pathname}${parsed.search}${parsed.hash}`
  } catch (error) {
    throw new Error("Invalid URL format")
  }
}

/**
 * Extracts domain name from URL for display
 */
export function getDomainName(url: string): string {
  try {
    const parsed = new URL(url)
    let hostname = parsed.hostname

    // Remove www. prefix
    if (hostname.startsWith("www.")) {
      hostname = hostname.substring(4)
    }

    // Get first part of domain (before first dot)
    const parts = hostname.split(".")
    return parts[0].charAt(0).toUpperCase() + parts[0].slice(1)
  } catch {
    return "Business"
  }
}
