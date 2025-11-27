// Utility functions for handling image URLs

// Get the base API URL from environment or default to localhost
const getBaseURL = () => {
  // Prefer explicit auction API if provided, otherwise fall back to full API base
  const raw =
    import.meta.env.VITE_AUCTION_API ||
    import.meta.env.VITE_API ||
    'http://localhost:4000/auction';

  // Remove trailing slashes
  const cleaned = raw.replace(/\/+$/, '');

  // If it ends with /auction, strip that segment to get the true API base
  if (cleaned.endsWith('/auction')) {
    return cleaned.replace(/\/auction$/, '');
  }

  return cleaned;
};

// Convert relative image path to full URL
export const getImageURL = (imagePath) => {
  if (!imagePath) return null;
  
  // If it's already a full URL, return as is
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // If it's a relative path starting with /uploads, convert to full URL
  if (imagePath.startsWith('/uploads')) {
    return `${getBaseURL()}${imagePath}`;
  }
  
  // If it's just a filename, add the full path
  return `${getBaseURL()}/uploads/${imagePath}`;
};

// Get placeholder image for fallback
export const getPlaceholderImage = () => {
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y3ZjdmNyIvPgogIDx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD4KICA8L3N2Zz4K';
};

// Get placeholder avatar for user profiles
export const getPlaceholderAvatar = () => {
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI1MCIgZmlsbD0iI2Y0ZjRmNCIvPgogIDxjaXJjbGUgY3g9IjUwIiBjeT0iMzUiIHI9IjE1IiBmaWxsPSIjOTk5OTk5Ii8+CiAgPHBhdGggZD0iTTIwIDc1IGMwIC0xNSAxNSAtMjUgMzAgLTI1IGMxNSAwIDMwIDEwIDMwIDI1IiBmaWxsPSIjOTk5OTk5Ii8+Cjwvc3ZnPgo=';
};

export default { getImageURL, getPlaceholderImage };
