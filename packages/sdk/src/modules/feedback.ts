import type { RequestConfig } from '@vafast/api-client'
import type { OnesApiClients } from '../core/apiClients'

export interface PublicContactInput {
  name: string
  email: string
  message: string
}

export interface PublicReportInput {
  location: string
  occurredAt?: string
  detail: string
  contact?: string
}

function mergeSilentMeta(requestConfig?: RequestConfig): RequestConfig {
  return {
    ...requestConfig,
    meta: {
      silentError: true,
      ...requestConfig?.meta,
    },
  }
}

/**
 * Public feedback center submission helpers (contact & abuse/compliance reports).
 */
export function createFeedbackModule(api: OnesApiClients) {
  async function submitContact(body: PublicContactInput, requestConfig?: RequestConfig) {
    return api.ones.feedbackCenter.public.contact.post(body, mergeSilentMeta(requestConfig))
  }

  async function submitReport(body: PublicReportInput, requestConfig?: RequestConfig) {
    return api.ones.feedbackCenter.public.report.post(body, mergeSilentMeta(requestConfig))
  }

  return {
    submitContact,
    submitReport,
  }
}

export type OnesFeedbackModule = ReturnType<typeof createFeedbackModule>
