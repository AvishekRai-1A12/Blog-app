"use client"
import { useEffect, useRef } from 'react'

type Output = { time?: number; blocks?: { type: string; data: any }[] }

export default function EditorJsEditor({ value, onChange }: { value: string; onChange: (json: string) => void }) {
  const holderRef = useRef<HTMLDivElement | null>(null)
  const editorRef = useRef<any>(null)

  useEffect(() => {
    let isMounted = true
    ;(async () => {
      const EditorJS = (await import('@editorjs/editorjs')).default
      const Header = (await import('@editorjs/header')).default
      const List = (await import('@editorjs/list')).default

      const data: Output | undefined = (() => {
        try {
          if (value && value.trim().startsWith('{')) {
            const parsed = JSON.parse(value)
            return parsed as Output | undefined
          }
          if (value && value.trim().length > 0) {
            return {
              time: Date.now(),
              blocks: [
                { type: 'paragraph', data: { text: value } }
              ]
            }
          }
          return undefined
        } catch {
          return undefined
        }
      })()

      if (!isMounted || !holderRef.current) return
      editorRef.current = new EditorJS({
        holder: holderRef.current,
        data: data as any,
        tools: {
          header: Header,
          list: List,
        },
        onChange: async api => {
          const saved = await api.saver.save()
          onChange(JSON.stringify(saved))
        },
        placeholder: 'Write your post...'
      })
    })()

    return () => {
      isMounted = false
      if (editorRef.current && editorRef.current.destroy) {
        editorRef.current.destroy()
        editorRef.current = null
      }
    }
  }, [])

  return (
    <div className="rounded border">
      <div ref={holderRef} className="min-h-40 w-full p-3" />
    </div>
  )
}