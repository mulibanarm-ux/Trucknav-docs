import fs from 'fs'
import path from 'path'

export default function GuidePage() {
  const guidePath = path.join(process.cwd(), 'GUIDE.md')
  const content = fs.readFileSync(guidePath, 'utf-8')

  // Parse markdown to HTML (simple version)
  const htmlContent = parseMarkdown(content)

  return (
    <div className="bg-white">
      <div className="container-docs mx-auto px-4 py-12">
        <article className="prose prose-lg max-w-4xl mx-auto">
          <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        </article>
      </div>
    </div>
  )
}

function parseMarkdown(markdown: string): string {
  let html = markdown
    // Headers
    .replace(/^### (.*?)$/gm, '<h3 className="text-2xl font-bold mt-6 mb-3">$1</h3>')
    .replace(/^## (.*?)$/gm, '<h2 className="text-3xl font-bold mt-8 mb-4">$1</h2>')
    .replace(/^# (.*?)$/gm, '<h1 className="text-4xl font-bold mt-10 mb-6">$1</h1>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Code blocks
    .replace(/```(.*?)\n([\s\S]*?)```/gm, '<pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto mb-4"><code>$2</code></pre>')
    // Inline code
    .replace(/`(.*?)`/g, '<code className="bg-slate-100 px-2 py-1 rounded text-red-600 font-mono text-sm">$1</code>')
    // Links
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" className="text-blue-600 hover:text-blue-800 underline">$1</a>')
    // Line breaks
    .replace(/\n\n/g, '</p><p>')
    .replace(/^/gm, '<p>')
    .replace(/$/gm, '</p>')

  return html
}
