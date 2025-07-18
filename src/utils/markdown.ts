import { marked } from 'marked';

// Configure marked for safer rendering
marked.setOptions({
  breaks: true,
  gfm: true
});

// Custom renderer for better styling
const renderer = new marked.Renderer();

// Override heading rendering to add proper classes
renderer.heading = ({ text, depth }) => {
  const sizes = {
    1: 'text-3xl font-bold mb-6 mt-8',
    2: 'text-2xl font-bold mb-4 mt-6',
    3: 'text-xl font-bold mb-3 mt-5',
    4: 'text-lg font-bold mb-2 mt-4',
    5: 'text-base font-bold mb-2 mt-3',
    6: 'text-sm font-bold mb-1 mt-2'
  };
  
  return `<h${depth} class="${sizes[depth as keyof typeof sizes] || sizes[2]} text-gray-900 dark:text-gray-100">${text}</h${depth}>`;
};

// Override paragraph rendering
renderer.paragraph = ({ text }) => {
  return `<p class="mb-4 leading-relaxed text-gray-700 dark:text-gray-300">${text}</p>`;
};

// Override list rendering
renderer.list = ({ ordered, items }) => {
  const tag = ordered ? 'ol' : 'ul';
  const classes = ordered 
    ? 'list-decimal list-inside mb-4 space-y-2 text-gray-700 dark:text-gray-300' 
    : 'list-disc list-inside mb-4 space-y-2 text-gray-700 dark:text-gray-300';
  
  const itemsHtml = items.map(item => `<li class="leading-relaxed">${item.text}</li>`).join('');
  return `<${tag} class="${classes}">${itemsHtml}</${tag}>`;
};

// Override blockquote rendering
renderer.blockquote = ({ text }) => {
  return `<blockquote class="border-l-4 border-agent-purple bg-purple-50 dark:bg-purple-950/20 p-4 my-6 italic rounded-r-lg text-gray-700 dark:text-gray-300">${text}</blockquote>`;
};

// Override code block rendering
renderer.code = ({ text, lang }) => {
  return `<pre class="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-4 overflow-x-auto"><code class="text-sm text-gray-800 dark:text-gray-200">${text}</code></pre>`;
};

// Override inline code rendering
renderer.codespan = ({ text }) => {
  return `<code class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm text-gray-800 dark:text-gray-200">${text}</code>`;
};

// Override link rendering
renderer.link = ({ href, title, text }) => {
  const titleAttr = title ? ` title="${title}"` : '';
  return `<a href="${href}"${titleAttr} class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline transition-colors" target="_blank" rel="noopener noreferrer">${text}</a>`;
};

// Override strong/bold rendering
renderer.strong = ({ text }) => {
  return `<strong class="font-bold text-gray-900 dark:text-gray-100">${text}</strong>`;
};

// Override emphasis/italic rendering
renderer.em = ({ text }) => {
  return `<em class="italic text-gray-700 dark:text-gray-300">${text}</em>`;
};

// Override list item rendering
renderer.listitem = ({ text }) => {
  return `<li class="leading-relaxed">${text}</li>`;
};

marked.use({ renderer });

export const markdownToHtml = (markdown: string): string => {
  if (!markdown) return '';

  // Fallback: ručně nahradit **něco** za <strong>něco</strong> pokud marked selže nebo markdown není správně rozpoznán
  let safeMarkdown = markdown.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  try {
    const result = marked.parse(safeMarkdown);
    // Handle both string and Promise return types
    if (typeof result === 'string') {
      return result;
    } else if (result instanceof Promise) {
      // If it's a Promise, we need to handle it differently
      console.warn('Marked returned a Promise, falling back to simple paragraph');
      return `<p class="mb-4 leading-relaxed text-gray-700">${safeMarkdown}</p>`;
    } else {
      return result as string;
    }
  } catch (error) {
    console.error('Error converting markdown to HTML:', error);
    // Fallback to simple paragraph wrapping
    return `<p class="mb-4 leading-relaxed text-gray-700">${safeMarkdown}</p>`;
  }
};

export const stripHtml = (html: string): string => {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};
