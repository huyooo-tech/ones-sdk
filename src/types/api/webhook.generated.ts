/**
 * 自动生成的 API 类型定义
 * 生成时间: 2026-02-04T11:50:55.469Z
 * 版本: 1.0.0
 * 
 * ⚠️ 请勿手动修改此文件，使用 `vafast sync` 重新生成
 */

import type { RequestConfig, Client, EdenClient, RequestBuilder } from '@vafast/api-client'
import { eden } from '@vafast/api-client'

type WebhookDeliveryType = 'generic' | 'feishu' | 'dingtalk' | 'wecom' | 'slack' | 'email'

type WebhookCreateBody = {
  name: string
  type: string
  eventKey: string
  sourceService: 'auth' | 'ones' | 'billing' | 'log' | 'ai'
  description?: string
  notificationGroupIds: string[]
  status?: 'enabled' | 'disabled'
}

type WebhookUpdateBody = WebhookCreateBody & { id: string }

export type WebhookValidateBody = {
  endpointUrl?: string
  deliveryType?: WebhookDeliveryType
  signSecret?: string
  notifyEmails?: string[]
}

/** API 契约类型 */
export type Api = {
  health: {
    get: { return: any }
  }
  'api-spec': {
    /** 获取 API 规范，用于类型同步 */
    get: { return: any }
  }
  create: {
    /** 创建新的 Webhook 规则 */
    post: {
      body: WebhookCreateBody
      return: any
    }
  }
  delete: {
    /** 删除 Webhook 规则 */
    post: {
      body: { id: string }
      return: any
    }
  }
  update: {
    /** 更新 Webhook 配置 */
    post: {
      body: WebhookUpdateBody
      return: any
    }
  }
  find: {
    /** 分页查询 Webhook 规则列表，支持按来源服务筛选 */
    post: {
      body: { current: number; pageSize: number; where: { id?: string; name?: string; endpointUrl?: string; type?: string; eventKey?: string; sourceService?: "auth" | "ones" | "billing" | "log" | "ai" } }
      return: any
    }
  }
  findOne: {
    /** 根据 ID 查询 Webhook 详情 */
    post: {
      body: { id: string }
      return: any
    }
  }
  toggleStatus: {
    /** 启用或禁用 Webhook */
    post: {
      body: { id: string; status: "enabled" | "disabled" }
      return: any
    }
  }
  validate: {
    /** 验证 webhook 端点是否可达 */
    post: {
      body: WebhookValidateBody
      return: any
    }
  }
  notificationGroups: {
    list: {
      post: {
        body: {
          id?: string
          name?: string
          description?: string
          notifyChannel?: 'email' | 'webhook'
          enabled?: boolean
          page?: number
          pageSize?: number
        }
        return: any
      }
    }
    findOne: {
      post: {
        body: { id: string }
        return: any
      }
    }
    create: {
      post: {
        body: {
          name: string
          description?: string
          enabled?: boolean
          notifyChannels: ('email' | 'webhook')[]
          notifyEmails?: string[]
          webhookTargets?: Array<{ type: string; url: string; secret?: string }>
        }
        return: any
      }
    }
    update: {
      post: {
        body: {
          id: string
          name?: string
          description?: string
          enabled?: boolean
          notifyChannels?: ('email' | 'webhook')[]
          notifyEmails?: string[]
          webhookTargets?: Array<{ type: string; url: string; secret?: string }>
        }
        return: any
      }
    }
    delete: {
      post: {
        body: { id: string }
        return: any
      }
    }
    options: {
      post: {
        body: { enabledOnly?: boolean }
        return: any
      }
    }
    sendTest: {
      post: {
        body: { id: string; subject?: string; text?: string }
        return: any
      }
    }
  }
  logs: {
    find: {
      /** 分页查询 Webhook 执行日志，支持按来源服务筛选 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; webhookId?: string; name?: string; type?: string; eventKey?: string; endpointUrl?: string; sourceService?: "auth" | "ones" | "billing" | "log" | "ai" } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询 Webhook 日志详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    replay: {
      /** 重发 webhook 事件（事件回放），直接从日志中获取数据并重发 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  internal: {
    findSubscriptions: {
      /** 根据 app.id、eventKey、sourceService 查询已启用的 webhook 订阅 */
      post: {
      body: { appId?: string; eventKey: string; sourceService: "auth" | "ones" | "billing" | "log" | "ai" }
      return: any
    }
    }
    saveLog: {
      /** 保存 webhook 执行日志 */
      post: {
      body: { sourceService: "auth" | "ones" | "billing" | "log" | "ai"; eventId: string; appId?: string; webhookId: string; eventKey: string; endpointUrl: string; body: unknown; status: "success" | "failed"; statusCode: number | null; error: string | null; duration: number; attempt?: number }
      return: any
    }
    }
  }
  system: {
    dataRetentionPolicy: {
      /** 获取 webhook-server 数据保留策略配置 */
      post: { return: any }
    }
  }
}

/** API 客户端类型（提供完整的 IDE 智能提示） */
export interface ApiClient {
  health: {
    get: (config?: RequestConfig) => RequestBuilder<any>
  }
  'api-spec': {
    /** 获取 API 规范，用于类型同步 */
    get: (config?: RequestConfig) => RequestBuilder<any>
  }
  create: {
    /** 创建新的 Webhook 规则 */
    post: (body: WebhookCreateBody, config?: RequestConfig) => RequestBuilder<any>
  }
  delete: {
    /** 删除 Webhook 规则 */
    post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
  }
  update: {
    /** 更新 Webhook 配置 */
    post: (body: WebhookUpdateBody, config?: RequestConfig) => RequestBuilder<any>
  }
  find: {
    /** 分页查询 Webhook 规则列表，支持按来源服务筛选 */
    post: (body: { current: number; pageSize: number; where: { id?: string; name?: string; endpointUrl?: string; type?: string; eventKey?: string; sourceService?: "auth" | "ones" | "billing" | "log" | "ai" } }, config?: RequestConfig) => RequestBuilder<any>
  }
  findOne: {
    /** 根据 ID 查询 Webhook 详情 */
    post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
  }
  toggleStatus: {
    /** 启用或禁用 Webhook */
    post: (body: { id: string; status: "enabled" | "disabled" }, config?: RequestConfig) => RequestBuilder<any>
  }
  validate: {
    /** 验证 webhook 端点是否可达 */
    post: (body: WebhookValidateBody, config?: RequestConfig) => RequestBuilder<any>
  }
  notificationGroups: {
    list: {
      post: (body: {
        id?: string
        name?: string
        description?: string
        notifyChannel?: 'email' | 'webhook'
        enabled?: boolean
        page?: number
        pageSize?: number
      }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      post: (body: {
        name: string
        description?: string
        enabled?: boolean
        notifyChannels: ('email' | 'webhook')[]
        notifyEmails?: string[]
        webhookTargets?: Array<{ type: string; url: string; secret?: string }>
      }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      post: (body: {
        id: string
        name?: string
        description?: string
        enabled?: boolean
        notifyChannels?: ('email' | 'webhook')[]
        notifyEmails?: string[]
        webhookTargets?: Array<{ type: string; url: string; secret?: string }>
      }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      post: (body: { enabledOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    sendTest: {
      post: (body: { id: string; subject?: string; text?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  logs: {
    find: {
      /** 分页查询 Webhook 执行日志，支持按来源服务筛选 */
      post: (body: { current: number; pageSize: number; where: { id?: string; webhookId?: string; name?: string; type?: string; eventKey?: string; endpointUrl?: string; sourceService?: "auth" | "ones" | "billing" | "log" | "ai" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询 Webhook 日志详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    replay: {
      /** 重发 webhook 事件（事件回放），直接从日志中获取数据并重发 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  internal: {
    findSubscriptions: {
      /** 根据 app.id、eventKey、sourceService 查询已启用的 webhook 订阅 */
      post: (body: { appId?: string; eventKey: string; sourceService: "auth" | "ones" | "billing" | "log" | "ai" }, config?: RequestConfig) => RequestBuilder<any>
    }
    saveLog: {
      /** 保存 webhook 执行日志 */
      post: (body: { sourceService: "auth" | "ones" | "billing" | "log" | "ai"; eventId: string; appId?: string; webhookId: string; eventKey: string; endpointUrl: string; body: unknown; status: "success" | "failed"; statusCode: number | null; error: string | null; duration: number; attempt?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  system: {
    dataRetentionPolicy: {
      /** 获取 webhook-server 数据保留策略配置 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
}

/** API 客户端类型别名（基于 EdenClient 推断，提供完整类型检查） */
export type ApiClientType = EdenClient<Api>

/**
 * 创建类型安全的 API 客户端
 * 
 * @example
 * ```typescript
 * import { createClient } from '@vafast/api-client'
 * import { createApiClient } from './api.generated'
 * 
 * const client = createClient('/api').use(authMiddleware)
 * const api = createApiClient(client)
 * 
 * // 完整的 IDE 智能提示和类型检查
 * const { data, error } = await api.users.find.post({ current: 1, pageSize: 10 })
 * // ❌ 错误路径会被 TypeScript 检测到
 * // api.nonExistent.post() // Error: Property 'nonExistent' does not exist
 * ```
 */
export function createApiClient(client: Client): EdenClient<Api> {
  return eden<Api>(client)
}
