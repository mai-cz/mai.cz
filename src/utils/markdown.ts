
import { marked } from 'marked';

// Configure marked for safer rendering
marked.setOptions({
  breaks: true,
  gfm: true,
});

// Custom renderer for better styling
const renderer = new marked.Renderer();

// Override heading rendering to add proper classes
renderer.heading = (token) => {
  const { text, depth } = token;
  const sizes = {
    1: 'text-3xl font-bold mb-6 mt-8',
    2: 'text-2xl font-bold mb-4 mt-6',
    3: 'text-xl font-bold mb-3 mt-5',
    4: 'text-lg font-bold mb-2 mt-4',
    5: 'text-base font-bold mb-2 mt-3',
    6: 'text-sm font-bold mb-1 mt-2'
  };
  
  return `<h${depth} class="${sizes[depth as keyof typeof sizes] || sizes[2]} text-gray-900">${text}</h${depth}>`;
};

// Override paragraph rendering
renderer.paragraph = (token) => {
  return `<p class="mb-4 leading-relaxed text-gray-700">${token.text}</p>`;
};

// Override list rendering
renderer.list = (token) => {
  const { ordered, items } = token;
  const tag = ordered ? 'ol' : 'ul';
  const classes = ordered 
    ? 'list-decimal list-inside mb-4 space-y-2 text-gray-700' 
    : 'list-disc list-inside mb-4 space-y-2 text-gray-700';
  
  const itemsHtml = items.map(item => `<li class="leading-relaxed">${item.text}</li>`).join('');
  return `<${tag} class="${classes}">${itemsHtml}</${tag}>`;
};

// Override blockquote rendering
renderer.blockquote = (token) => {
  return `<blockquote class="border-l-4 border-agent-purple bg-purple-50 p-4 my-6 italic rounded-r-lg">${token.text}</blockquote>`;
};

// Override code block rendering
renderer.code = (token) => {
  const { text, lang } = token;
  return `<pre class="bg-gray-100 rounded-lg p-4 mb-4 overflow-x-auto"><code class="text-sm text-gray-800">${text}</code></pre>`;
};

// Override inline code rendering
renderer.codespan = (token) => {
  return `<code class="bg-gray-100 px-2 py-1 rounded text-sm text-gray-800">${token.text}</code>`;
};

// Override link rendering
renderer.link = (token) => {
  const { href, title, text } = token;
  const titleAttr = title ? ` title="${title}"` : '';
  return `<a href="${href}"${titleAttr} class="text-agent-purple hover:text-agent-purple/80 underline transition-colors" target="_blank" rel="noopener noreferrer">${text}</a>`;
};

// Override strong/bold rendering
renderer.strong = (token) => {
  return `<strong class="font-bold text-gray-900">${token.text}</strong>`;
};

// Override emphasis/italic rendering
renderer.em = (token) => {
  return `<em class="italic text-gray-700">${token.text}</em>`;
};

marked.use({ renderer });

export const markdownToHtml = (markdown: string): string => {
  if (!markdown) return '';
  
  try {
    const result = marked(markdown);
    // Handle both string and Promise return types
    if (typeof result === 'string') {
      return result;
    } else {
      // If it's a Promise, we need to handle it differently
      console.warn('Marked returned a Promise, falling back to simple paragraph');
      return `<p class="mb-4 leading-relaxed text-gray-700">${markdown}</p>`;
    }
  } catch (error) {
    console.error('Error converting markdown to HTML:', error);
    // Fallback to simple paragraph wrapping
    return `<p class="mb-4 leading-relaxed text-gray-700">${markdown}</p>`;
  }
};

export const stripHtml = (html: string): string => {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};
