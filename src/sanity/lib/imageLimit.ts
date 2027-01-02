import type { ImageValue, ValidationContext } from 'sanity'

export const MAX_IMAGE_KB = 800
export const MAX_IMAGE_BYTES = MAX_IMAGE_KB * 1024

const toKB = (bytes: number) => Math.ceil(bytes / 1024)

export const imageTooLargeMessage = (bytes: number) =>
  `Image is ${toKB(bytes)} KB. The limit is ${MAX_IMAGE_KB} KB; compress it or save it as WebP first.`

// Blocks publishing when a field uses an oversized image that is already in Sanity.
export async function validateImageSize(
  value: ImageValue | undefined,
  context: ValidationContext
): Promise<true | string> {
  const id = value?.asset?._ref
  if (!id) return true
  const size = await context
    .getClient({ apiVersion: '2026-08-06' })
    .fetch<number | null>('*[_id == $id][0].size', { id })
  return size && size > MAX_IMAGE_BYTES ? imageTooLargeMessage(size) : true
}
