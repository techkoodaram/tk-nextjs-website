import type { ChangeEvent, ClipboardEvent, DragEvent, SyntheticEvent } from 'react'
import { useToast } from '@sanity/ui'
import type { LayoutProps } from 'sanity'

import { imageTooLargeMessage, MAX_IMAGE_BYTES } from '../lib/imageLimit'

// Wraps the whole Studio and stops oversized images before any field or the Media tab
// receives them, whether they are picked, dropped or pasted.
export function ImageUploadGuard(props: LayoutProps) {
  const toast = useToast()

  const blockIfTooLarge = (event: SyntheticEvent, files: FileList | null | undefined) => {
    const tooLarge = Array.from(files ?? []).filter(
      (file) => file.type.startsWith('image/') && file.size > MAX_IMAGE_BYTES
    )
    if (tooLarge.length === 0) return false

    event.preventDefault()
    event.stopPropagation()
    for (const file of tooLarge) {
      toast.push({
        status: 'error',
        title: `${file.name} was not uploaded`,
        description: imageTooLargeMessage(file.size),
        closable: true,
        duration: 8000,
      })
    }
    return true
  }

  const handleChange = (event: ChangeEvent<HTMLDivElement>) => {
    const input = event.target as EventTarget & Partial<HTMLInputElement>
    // Clear the input so the same filename can be picked again after compressing.
    if (input.type === 'file' && blockIfTooLarge(event, input.files)) input.value = ''
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    if (!blockIfTooLarge(event, event.dataTransfer.files)) return
    // The field never sees the drop, so tell it the drag ended to clear its "drop here" overlay.
    event.target.dispatchEvent(
      new window.DragEvent('dragleave', {
        bubbles: true,
        dataTransfer: event.nativeEvent.dataTransfer,
      })
    )
  }

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    blockIfTooLarge(event, event.clipboardData.files)
  }

  return (
    <div
      style={{ display: 'contents' }}
      onChangeCapture={handleChange}
      onDropCapture={handleDrop}
      onPasteCapture={handlePaste}
    >
      {props.renderDefault(props)}
    </div>
  )
}
