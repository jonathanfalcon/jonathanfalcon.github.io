import type { z } from 'zod'
import type { WorkSchema } from '@/content.config.ts'
import type { ImageMetadata } from 'astro'

export type Work = z.infer<typeof WorkSchema> & {
    image?: ImageMetadata
}
