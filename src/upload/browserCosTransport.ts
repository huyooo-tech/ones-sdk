import COS from 'cos-js-sdk-v5'

export interface BrowserCosCredentials {
  tmpSecretId: string
  tmpSecretKey: string
  sessionToken: string
  startTime: number
  expiredTime: number
}

export interface BrowserCosTransferInput {
  file: File
  bucket: string
  region: string
  key: string
  credentials: BrowserCosCredentials
  onProgress?: (progress: { percent: number }) => void
  signal?: AbortSignal
}

export interface BrowserCosTransport {
  upload(input: BrowserCosTransferInput): Promise<unknown>
}

const DEFAULT_SLICE_SIZE = 5 * 1024 * 1024

/** Transport layer responsible solely for uploading a browser `File` to Tencent Cloud COS. */
export function createBrowserCosTransport(): BrowserCosTransport {
  async function upload(input: BrowserCosTransferInput) {
    let taskId: COS.TaskId | null = null
    const cos = new COS({
      getAuthorization(_options, callback) {
        callback({
          TmpSecretId: input.credentials.tmpSecretId,
          TmpSecretKey: input.credentials.tmpSecretKey,
          SecurityToken: input.credentials.sessionToken,
          StartTime: input.credentials.startTime,
          ExpiredTime: input.credentials.expiredTime,
          ScopeLimit: true,
        })
      },
    })

    const abort = () => {
      if (taskId) {
        cos.cancelTask(taskId)
      }
    }

    const result = cos.uploadFile({
      Bucket: input.bucket,
      Region: input.region,
      Key: input.key,
      Body: input.file,
      SliceSize: DEFAULT_SLICE_SIZE,
      onProgress(progress) {
        input.onProgress?.({ percent: progress.percent })
      },
      onTaskReady(value) {
        taskId = value
        if (input.signal?.aborted) {
          cos.cancelTask(value)
        }
      },
    })

    input.signal?.addEventListener('abort', abort, { once: true })
    try {
      return await result
    }
    finally {
      input.signal?.removeEventListener('abort', abort)
    }
  }

  return { upload }
}
