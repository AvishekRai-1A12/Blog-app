type Block = { type: string; data: any }
type Output = { blocks?: Block[] }

export function renderEditorJsHtml(json: string) {
  let data: Output | null = null
  try {
    data = JSON.parse(json)
  } catch {}
  if (!data?.blocks) return ''
  return data.blocks
    .map(b => {
      if (b.type === 'paragraph') return `<p>${sanitize(b.data?.text || '')}</p>`
      if (b.type === 'header') {
        const level = Number(b.data?.level) || 2
        return `<h${level}>${sanitize(b.data?.text || '')}</h${level}>`
      }
      if (b.type === 'list') {
        const type = b.data?.type === 'ordered' ? 'ol' : 'ul'
        const items = Array.isArray(b.data?.items) ? b.data.items : []
        const lis = items.map((i: string) => `<li>${sanitize(i)}</li>`).join('')
        return `<${type}>${lis}</${type}>`
      }
      return ''
    })
    .join('')
}

export function editorJsToPlainText(json: string) {
  let data: Output | null = null
  try {
    data = JSON.parse(json)
  } catch {}
  if (!data?.blocks) return ''
  return data.blocks
    .map(b => {
      if (b.type === 'paragraph') return stripTags(b.data?.text || '')
      if (b.type === 'header') return stripTags(b.data?.text || '')
      if (b.type === 'list') {
        const items = Array.isArray(b.data?.items) ? b.data.items : []
        return items.map((i: string) => stripTags(i)).join(' ')
      }
      return ''
    })
    .join(' ')
}

function stripTags(s: string) {
  return s.replace(/<[^>]*>/g, '')
}

function sanitize(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}