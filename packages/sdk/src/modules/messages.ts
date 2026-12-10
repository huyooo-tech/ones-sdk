import type { RequestConfig } from '@vafast/api-client'
import type { OnesApiClients } from '../core/apiClients'

export type MessagePriority = 'urgent' | 'high' | 'normal' | 'low'

export interface ListOwnMessagesInput {
  current?: number
  pageSize?: number
  where?: {
    title?: string
    type?: string
    priority?: MessagePriority
    read?: boolean
  }
}

/**
 * End-user message center notification operations.
 */
export function createMessagesModule(api: OnesApiClients) {
  async function listOwn(input: ListOwnMessagesInput = {}, requestConfig?: RequestConfig) {
    return api.ones.messageCenter.messageNotifications.own.post(
      {
        current: input.current ?? 1,
        pageSize: input.pageSize ?? 20,
        where: input.where ?? {},
      },
      requestConfig,
    )
  }

  async function getDetail(id: string, requestConfig?: RequestConfig) {
    return api.ones.messageCenter.messageNotifications.findOne.post({ id }, requestConfig)
  }

  async function markRead(messageId: string, requestConfig?: RequestConfig) {
    return api.ones.messageCenter.messageNotifications.read.post({ messageId }, requestConfig)
  }

  async function markBatchRead(ids: string[], requestConfig?: RequestConfig) {
    return api.ones.messageCenter.messageNotifications.batch.read.post({ ids }, requestConfig)
  }

  async function markAllRead(type?: string, requestConfig?: RequestConfig) {
    return api.ones.messageCenter.messageNotifications.readAll.post(
      type ? { type } : {},
      requestConfig,
    )
  }

  async function getStatistics(requestConfig?: RequestConfig) {
    return api.ones.messageCenter.messageNotifications.statistics.post(requestConfig)
  }

  return {
    listOwn,
    getDetail,
    markRead,
    markBatchRead,
    markAllRead,
    getStatistics,
  }
}

export type OnesMessagesModule = ReturnType<typeof createMessagesModule>
