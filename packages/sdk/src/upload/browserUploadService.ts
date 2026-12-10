import type { OnesApiClients } from '../core/apiClients'
import { getMimeTypeFromFile } from '../utils/mime'
import { createBrowserCosTransport, type BrowserCosTransport } from './browserCosTransport'

export interface BrowserUploadInput {
  file: File
  bucketId: string
  onProgress?: (percent: number) => void
  signal?: AbortSignal
}

export interface BrowserUploadResult {
  file: unknown
  key: string
}

export interface BrowserUploadResponse {
  data: BrowserUploadResult | null
  error: Error | null
}

interface UploadCredentialsResponse {
  Key: string
  Bucket: string
  Region: string
  TmpSecretId: string
  TmpSecretKey: string
  SessionToken: string
  StartTime: number
  ExpiredTime: number
}

function isUploadCredentialsResponse(value: unknown): value is UploadCredentialsResponse {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return (
    typeof record.Key === 'string'
    && typeof record.Bucket === 'string'
    && typeof record.Region === 'string'
    && typeof record.TmpSecretId === 'string'
    && typeof record.TmpSecretKey === 'string'
    && typeof record.SessionToken === 'string'
    && typeof record.StartTime === 'number'
    && typeof record.ExpiredTime === 'number'
  )
}

function getCreatedFileId(value: unknown): string {
  if (value && typeof value === 'object' && 'id' in value) {
    return String(value.id)
  }
  return ''
}

function toRequestError(error: unknown, fallback: string): Error {
  if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
    return new Error(error.message)
  }
  return new Error(fallback)
}

function createAbortError(): Error {
  const err = new Error('上传已取消')
  err.name = 'AbortError'
  return err
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw createAbortError()
  }
}

function normalizeError(error: unknown): Error {
  return error instanceof Error ? error : new Error('上传失败')
}

/**
 * Browser direct-to-COS upload service:
 * 1. Fetch STS credentials (`ones.files.getKeyAndCredentials`)
 * 2. Upload file to COS via `cos-js-sdk-v5`
 * 3. Register file record (`ones.files.create`) and mark `'success'` (`ones.files.update`)
 */
export function createBrowserUploadService(
  api: Pick<OnesApiClients, 'ones'>,
  transport: BrowserCosTransport = createBrowserCosTransport(),
) {
  async function upload(input: BrowserUploadInput): Promise<BrowserUploadResponse> {
    try {
      throwIfAborted(input.signal)
      const fileType = getMimeTypeFromFile(input.file)
      const credentialsResponse = await api.ones.files.getKeyAndCredentials.post({
        filename: input.file.name,
        bucketId: input.bucketId,
        size: input.file.size,
        type: fileType,
      })

      if (credentialsResponse.error || !isUploadCredentialsResponse(credentialsResponse.data)) {
        throw toRequestError(credentialsResponse.error, '获取上传凭证失败')
      }
      throwIfAborted(input.signal)

      const credentials = credentialsResponse.data
      await transport.upload({
        file: input.file,
        bucket: credentials.Bucket,
        region: credentials.Region,
        key: credentials.Key,
        credentials: {
          tmpSecretId: credentials.TmpSecretId,
          tmpSecretKey: credentials.TmpSecretKey,
          sessionToken: credentials.SessionToken,
          startTime: credentials.StartTime,
          expiredTime: credentials.ExpiredTime,
        },
        onProgress(progress) {
          input.onProgress?.(progress.percent * 100)
        },
        signal: input.signal,
      })
      throwIfAborted(input.signal)

      const createResponse = await api.ones.files.create.post({
        bucketId: input.bucketId,
        filename: credentials.Key,
        name: input.file.name,
        size: input.file.size,
        type: fileType,
        webkitRelativePath: input.file.webkitRelativePath,
      })
      const createdFileId = getCreatedFileId(createResponse.data)
      if (createResponse.error || !createdFileId) {
        throw toRequestError(createResponse.error, '登记上传文件失败')
      }

      const updateResponse = await api.ones.files.update.post({
        id: createdFileId,
        status: 'success',
      })
      if (updateResponse.error) {
        throw toRequestError(updateResponse.error, '更新文件状态失败')
      }

      return {
        data: {
          file: createResponse.data,
          key: credentials.Key,
        },
        error: null,
      }
    }
    catch (error) {
      return {
        data: null,
        error: input.signal?.aborted ? createAbortError() : normalizeError(error),
      }
    }
  }

  return { upload }
}

export type BrowserUploadService = ReturnType<typeof createBrowserUploadService>
