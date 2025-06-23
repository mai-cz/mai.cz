// Test URL normalization
function normalizeUrl(url) {
  url = url.trim();
  
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  
  if (url.startsWith('//')) {
    return 'https:' + url;
  }
  
  if (url.includes('.') && !url.includes(' ')) {
    return 'https://' + url;
  }
  
  return 'https://' + url;
}

// Test cases
const testUrls = [
  'mai.cz',
  'www.mai.cz', 
  'https://mai.cz',
  'http://mai.cz',
  '//mai.cz',
  '  mai.cz  ',
  'blog.mai.cz',
  'subdomena.example.com'
];

console.log('URL Normalization Tests:');
testUrls.forEach(url => {
  console.log(`"${url}" → "${normalizeUrl(url)}"`);
}); 