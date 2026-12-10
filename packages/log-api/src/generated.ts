/**
 * 自动生成的 API 类型定义
 * 生成时间: 2026-02-04T11:50:55.123Z
 * 版本: 1.0.0
 * 
 * ⚠️ 请勿手动修改此文件，使用 `vafast sync` 重新生成
 */

import type { RequestConfig, Client, EdenClient, RequestBuilder } from '@vafast/api-client'
import { eden } from '@vafast/api-client'

/** API 契约类型 */
export type Api = {
  health: {
    get: { return: any }
  }
  'api-spec': {
    /** 获取 API 规范，用于类型同步 */
    get: { return: any }
  }
  logs: {
    delete: {
      /** 删除指定日志记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    batchDelete: {
      /** 批量删除多条日志记录 */
      post: {
      body: { ids: string[] }
      return: any
    }
    }
    find: {
      /** 分页查询日志列表 */
      post: {
      body: { current: number; pageSize: number; service?: string; status?: string; minDuration?: number; userKeyword?: string; authType?: string; startTime?: string; endTime?: string; errorCode?: string | number; traceId?: string; where: { id?: string; path?: string; method?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询日志详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    search: {
      /** 全文搜索日志内容 */
      post: {
      body: { current: number; pageSize: number; keyword: string; startTime?: string; endTime?: string; path?: string; method?: string; service?: string; status?: string; minDuration?: number; userKeyword?: string; authType?: string; traceId?: string }
      return: any
    }
    }
    getStatistics: {
      /** 获取日志统计数据 */
      post: {
      body: { startTime?: string; endTime?: string; service?: string }
      return: any
    }
    }
    getErrorRateChart: {
      /** 获取错误率趋势图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; service?: string }
      return: any
    }
    }
    getResponseTimeChart: {
      /** 获取响应时间趋势图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; service?: string }
      return: any
    }
    }
    getTopApis: {
      /** 获取调用量最高的接口列表 */
      post: {
      body: { startTime?: string; endTime?: string; limit?: number; sortBy?: "count" | "errorRate" | "avgDuration" | "slowRequestCount" | "p95Duration"; sortOrder?: "asc" | "desc"; service?: string }
      return: any
    }
    }
    getResponseTimeDistribution: {
      /** 获取响应时间分布统计 */
      post: {
      body: { startTime?: string; endTime?: string; service?: string }
      return: any
    }
    }
    getErrorTypes: {
      /** 获取错误类型分布统计 */
      post: {
      body: { startTime?: string; endTime?: string; limit?: number; service?: string }
      return: any
    }
    }
    getErrorTypesChart: {
      /** 获取错误类型趋势图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; service?: string; limit?: number }
      return: any
    }
    }
    getServices: {
      /** 获取日志服务列表 */
      post: {
      body: Record<string, unknown>
      return: any
    }
    }
    stats: {
      /** 供其他服务查询日志统计数据 */
      post: {
      body: { appId: string; service?: string; startTime?: string; endTime?: string }
      return: any
    }
    }
    ingest: {
      /** 接收完整日志，分表存储（logs + logsResponse） */
      post: {
      body: { method: string; url: string; path: string; headers: Record<string, string>; body?: unknown; query: Record<string, string>; status: number; duration: number; service?: string; createdAt: string; response?: unknown }
      return: any
    }
    }
  }
  securityLogs: {
    find: {
      /** 分页查询脱敏网络安全审计日志，不含请求体与响应正文 */
      post: {
      body: { current: number; pageSize: number; service?: string; path?: string; method?: string; status?: string; authType?: string; userKeyword?: string; traceId?: string; ip?: string; startTime?: string; endTime?: string; clientKey?: string; platform?: string }
      return: any
    }
    }
    findOne: {
      /** 按 ID 查询单条脱敏网络安全审计日志 */
      post: {
      body: { id: string }
      return: any
    }
    }
    getServices: {
      /** 获取 securityLogs 中出现过的服务名 */
      post: {
      body: Record<string, unknown>
      return: any
    }
    }
  }
  alertRules: {
    create: {
      /** 创建私有告警规则或平台共享模板 */
      post: {
      body: { name: string; description?: string; metric: "serverErrorRate" | "serverErrorCount" | "unauthorizedRate" | "p95ResponseTime" | "p99ResponseTime"; operator: "gt" | "gte" | "lt" | "lte" | "eq"; threshold: number; path?: string; windowMinutes: number; minRequests?: number; notificationGroupIds?: string[]; cooldownMinutes?: number; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    initRecommended: {
      /** 为系统应用写入平台推荐告警模板，操作人取自当前登录用户 */
      post: {
      body: {}
      return: { created: string[]; skipped: string[] }
    }
    }
    delete: {
      /** 删除私有规则、清除平台规则共享配置或删除平台模板 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新私有规则或平台模板定义 */
      post: {
      body: { id: string; name?: string; description?: string; metric?: "serverErrorRate" | "serverErrorCount" | "unauthorizedRate" | "p95ResponseTime" | "p99ResponseTime"; operator?: "gt" | "gte" | "lt" | "lte" | "eq"; threshold?: number; path?: string; windowMinutes?: number; minRequests?: number; notificationGroupIds?: string[]; cooldownMinutes?: number; enabled?: boolean; templateEnabled?: boolean }
      return: any
    }
    }
    subscribe: {
      /** 编辑平台共享告警规则的本应用共享配置 */
      post: {
      body: { ruleId: string; notificationGroupIds: string[]; enabled?: boolean; overrides?: { threshold?: number; operator?: "gt" | "gte" | "lt" | "lte" | "eq"; path?: string | null; windowMinutes?: number; minRequests?: number; cooldownMinutes?: number } }
      return: any
    }
    }
    updateBinding: {
      /** 更新平台共享告警规则的本应用 binding 配置 */
      post: {
      body: { ruleId: string; notificationGroupIds?: string[]; enabled?: boolean; overrides?: { threshold?: number; operator?: "gt" | "gte" | "lt" | "lte" | "eq"; path?: string | null; windowMinutes?: number; minRequests?: number; cooldownMinutes?: number } }
      return: any
    }
    }
    batchUpdateNotify: {
      /** 批量更新告警规则的通知渠道与本应用启用状态 */
      post: {
      body: { ruleIds: string[]; notificationGroupIds: string[]; enabled: boolean }
      return: { successCount: number; failed: { ruleId: string; message: string }[] }
    }
    }
    find: {
      /** 分页查询告警规则列表（合并私有 + 平台模板 + 共享配置） */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; metric?: "serverErrorRate" | "serverErrorCount" | "unauthorizedRate" | "p95ResponseTime" | "p99ResponseTime"; enabled?: boolean; accessScope?: "private" | "all_apps"; subscribed?: boolean; notifyChannel?: "email" | "webhook" } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询告警规则详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    toggle: {
      /** 启用或禁用告警规则 */
      post: {
      body: { id: string; scope?: "app" | "template" }
      return: any
    }
    }
    sendTestNotification: {
      /** 使用当前规则配置发送测试邮件与 webhook，不产生真实告警记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    previewEvaluation: {
      /** 基于当前窗口日志预览是否会触发告警 */
      post: {
      body: { id: string }
      return: any
    }
    }
    triggerTestRun: {
      /** 写入测试日志并经真实评估链路触发通知，告警历史标记为 test */
      post: {
      body: { id: string }
      return: any
    }
    }
    simulateTraffic: {
      /** 按状态码与次数写入平台测试路径的模拟请求日志，经真实评估链路验证告警是否触发 */
      post: {
      body: { samples: { status: number; count: number; durationMs?: number }[] }
      return: any
    }
    }
    getDevTestConfig: {
      /** 读取当前用户在当前应用下的测试通知与模拟请求表单配置 */
      post: {
      body: {}
      return: any
    }
    }
    saveDevTestConfig: {
      /** 保存当前用户在当前应用下的测试通知与模拟请求表单配置 */
      post: {
      body: { notificationPreview?: { ruleName: string; metric: string; operator: string; threshold: number; currentValue: number; path?: string; windowMinutes?: number; requestCount?: number; minRequests?: number; notificationGroupIds: string[] }; simulateTraffic?: { count200: number; count401: number; count403: number; count404: number; count500: number; slowCount: number; slowDurationMs: number } }
      return: any
    }
    }
    sendNotificationPreview: {
      /** 使用预制表单参数发送测试邮件，预览告警通知样式 */
      post: {
      body: { notificationGroupIds: string[]; ruleName: string; metric: string; operator: string; threshold: number; currentValue: number; path?: string; windowMinutes?: number; requestCount?: number; minRequests?: number }
      return: any
    }
    }
    count: {
      /** 供其他服务查询告警规则数量 */
      post: {
      body: { appId: string; enabled?: boolean }
      return: any
    }
    }
  }
  alertHistory: {
    find: {
      /** 分页查询告警历史记录 */
      post: {
      body: { current: number; pageSize: number; where: { ruleId?: string; metric?: string; status?: string; startTime?: string; endTime?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询告警历史详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    getStatistics: {
      /** 获取告警历史统计数据 */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    stats: {
      /** 供其他服务查询告警历史统计数据 */
      post: {
      body: { appId: string; startTime?: string; endTime?: string }
      return: any
    }
    }
  }
  system: {
    dataRetentionPolicy: {
      /** 获取 log-server 数据保留策略配置 */
      post: { return: any }
    }
  }
  'apps-statistics': {
    batch: {
      /** 批量获取多个应用的统计数据 */
      post: {
      body: { appIds: string[] }
      return: any
    }
    }
    single: {
      /** 获取单个应用的详细统计数据 */
      post: {
      body: { appId: string }
      return: any
    }
    }
    'organization-overview': {
      /** 获取组织下所有应用的概览统计 */
      post: {
      body: { organizationId: string }
      return: any
    }
    }
  }
  analytics: {
    find: {
      /** 分页查询分析数据列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询单个分析数据详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    getTrafficStatistics: {
      /** 获取流量统计数据（含环比数据，支持按时间范围筛选） */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    getRealtimeOnline: {
      /** 获取5分钟内活跃的在线用户数 */
      post: { return: any }
    }
    getPVChart: {
      /** 获取页面浏览量图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }
      return: any
    }
    }
    getUVChart: {
      /** 获取独立访客数图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }
      return: any
    }
    }
    getUsersChart: {
      /** 获取用户数图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }
      return: any
    }
    }
    getPageRanking: {
      /** 获取页面排行榜（按PV排序） */
      post: {
      body: { startTime?: string; endTime?: string; limit?: number }
      return: any
    }
    }
    getPageRankingByUV: {
      /** 获取页面排行榜（按UV排序） */
      post: {
      body: { startTime?: string; endTime?: string; limit?: number }
      return: any
    }
    }
    getUserInsight: {
      /** 获取用户洞察数据（设备/浏览器/操作系统/地域分布） */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    getActiveHours: {
      /** 获取用户活跃时段分析数据 */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    add: {
      /** 上报用户行为分析数据 */
      post: {
      body: { appId: string; device?: unknown; location?: unknown; authorization?: string }
      return: any
    }
    }
  }
  performance: {
    find: {
      /** 分页查询性能监控数据 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询性能数据详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    getPerformanceOverview: {
      /** 获取性能监控概览数据 */
      post: {
      body: { startTime: string; endTime: string; clientKey?: string; platform?: string }
      return: any
    }
    }
    getMetricTrendChart: {
      /** 获取性能指标趋势图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; metricName: "CLS" | "FCP" | "INP" | "LCP" | "TTFB"; clientKey?: string; platform?: string }
      return: any
    }
    }
    getPerformanceScoreChart: {
      /** 获取性能评分趋势图表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; clientKey?: string; platform?: string }
      return: any
    }
    }
    getDevicePerformanceChart: {
      /** 获取设备性能分布图表数据 */
      post: {
      body: { metricName: "CLS" | "FCP" | "INP" | "LCP" | "TTFB"; startTime?: string; endTime?: string; clientKey?: string; platform?: string }
      return: any
    }
    }
    getPagePerformanceRanking: {
      /** 获取页面性能排行榜 */
      post: {
      body: { metricName: "CLS" | "FCP" | "INP" | "LCP" | "TTFB"; limit?: number; startTime?: string; endTime?: string; clientKey?: string; platform?: string }
      return: any
    }
    }
    debugPerformanceData: {
      /** 调试性能数据（开发用） */
      post: {
      body: { startTime: string; endTime: string }
      return: any
    }
    }
    checkDataDistribution: {
      /** 检查性能数据分布情况 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }
      return: any
    }
    }
    add: {
      /** 上报页面性能监控数据 */
      post: {
      body: { appId: string; device: unknown; location: unknown; metric: unknown; reports?: unknown }
      return: any
    }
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
  logs: {
    delete: {
      /** 删除指定日志记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    batchDelete: {
      /** 批量删除多条日志记录 */
      post: (body: { ids: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询日志列表 */
      post: (body: { current: number; pageSize: number; service?: string; status?: string; minDuration?: number; userKeyword?: string; authType?: string; startTime?: string; endTime?: string; errorCode?: string | number; traceId?: string; where: { id?: string; path?: string; method?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询日志详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    search: {
      /** 全文搜索日志内容 */
      post: (body: { current: number; pageSize: number; keyword: string; startTime?: string; endTime?: string; path?: string; method?: string; service?: string; status?: string; minDuration?: number; userKeyword?: string; authType?: string; traceId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getStatistics: {
      /** 获取日志统计数据 */
      post: (body: { startTime?: string; endTime?: string; service?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getErrorRateChart: {
      /** 获取错误率趋势图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; service?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getResponseTimeChart: {
      /** 获取响应时间趋势图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; service?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getTopApis: {
      /** 获取调用量最高的接口列表 */
      post: (body: { startTime?: string; endTime?: string; limit?: number; sortBy?: "count" | "errorRate" | "avgDuration" | "slowRequestCount" | "p95Duration"; sortOrder?: "asc" | "desc"; service?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getResponseTimeDistribution: {
      /** 获取响应时间分布统计 */
      post: (body: { startTime?: string; endTime?: string; service?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getErrorTypes: {
      /** 获取错误类型分布统计 */
      post: (body: { startTime?: string; endTime?: string; limit?: number; service?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getErrorTypesChart: {
      /** 获取错误类型趋势图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; service?: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    getServices: {
      /** 获取日志服务列表 */
      post: (body: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 供其他服务查询日志统计数据 */
      post: (body: { appId: string; service?: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    ingest: {
      /** 接收完整日志，分表存储（logs + logsResponse） */
      post: (body: { method: string; url: string; path: string; headers: Record<string, string>; body?: unknown; query: Record<string, string>; status: number; duration: number; service?: string; createdAt: string; response?: unknown }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  securityLogs: {
    find: {
      /** 分页查询脱敏网络安全审计日志，不含请求体与响应正文 */
      post: (body: { current: number; pageSize: number; service?: string; path?: string; method?: string; status?: string; authType?: string; userKeyword?: string; traceId?: string; ip?: string; startTime?: string; endTime?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 按 ID 查询单条脱敏网络安全审计日志 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getServices: {
      /** 获取 securityLogs 中出现过的服务名 */
      post: (body: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  alertRules: {
    create: {
      /** 创建私有告警规则或平台共享模板 */
      post: (body: { name: string; description?: string; metric: "serverErrorRate" | "serverErrorCount" | "unauthorizedRate" | "p95ResponseTime" | "p99ResponseTime"; operator: "gt" | "gte" | "lt" | "lte" | "eq"; threshold: number; path?: string; windowMinutes: number; minRequests?: number; notificationGroupIds?: string[]; cooldownMinutes?: number; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    initRecommended: {
      /** 为系统应用写入平台推荐告警模板，操作人取自当前登录用户 */
      post: (body?: {}, config?: RequestConfig) => RequestBuilder<{ created: string[]; skipped: string[] }>
    }
    delete: {
      /** 删除私有规则、清除平台规则共享配置或删除平台模板 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新私有规则或平台模板定义 */
      post: (body: { id: string; name?: string; description?: string; metric?: "serverErrorRate" | "serverErrorCount" | "unauthorizedRate" | "p95ResponseTime" | "p99ResponseTime"; operator?: "gt" | "gte" | "lt" | "lte" | "eq"; threshold?: number; path?: string; windowMinutes?: number; minRequests?: number; notificationGroupIds?: string[]; cooldownMinutes?: number; enabled?: boolean; templateEnabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    subscribe: {
      /** 编辑平台共享告警规则的本应用共享配置 */
      post: (body: { ruleId: string; notificationGroupIds: string[]; enabled?: boolean; overrides?: { threshold?: number; operator?: "gt" | "gte" | "lt" | "lte" | "eq"; path?: string | null; windowMinutes?: number; minRequests?: number; cooldownMinutes?: number } }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateBinding: {
      /** 更新平台共享告警规则的本应用 binding 配置 */
      post: (body: { ruleId: string; notificationGroupIds?: string[]; enabled?: boolean; overrides?: { threshold?: number; operator?: "gt" | "gte" | "lt" | "lte" | "eq"; path?: string | null; windowMinutes?: number; minRequests?: number; cooldownMinutes?: number } }, config?: RequestConfig) => RequestBuilder<any>
    }
    batchUpdateNotify: {
      /** 批量更新告警规则的通知渠道与本应用启用状态 */
      post: (body: { ruleIds: string[]; notificationGroupIds: string[]; enabled: boolean }, config?: RequestConfig) => RequestBuilder<{ successCount: number; failed: { ruleId: string; message: string }[] }>
    }
    find: {
      /** 分页查询告警规则列表（合并私有 + 平台模板 + 共享配置） */
      post: (body: { current: number; pageSize: number; where: { name?: string; metric?: "serverErrorRate" | "serverErrorCount" | "unauthorizedRate" | "p95ResponseTime" | "p99ResponseTime"; enabled?: boolean; accessScope?: "private" | "all_apps"; subscribed?: boolean; notifyChannel?: "email" | "webhook" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询告警规则详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    toggle: {
      /** 启用或禁用告警规则 */
      post: (body: { id: string; scope?: "app" | "template" }, config?: RequestConfig) => RequestBuilder<any>
    }
    sendTestNotification: {
      /** 使用当前规则配置发送测试邮件与 webhook，不产生真实告警记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    previewEvaluation: {
      /** 基于当前窗口日志预览是否会触发告警 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    triggerTestRun: {
      /** 写入测试日志并经真实评估链路触发通知，告警历史标记为 test */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    simulateTraffic: {
      /** 按状态码与次数写入平台测试路径的模拟请求日志，经真实评估链路验证告警是否触发 */
      post: (body: { samples: { status: number; count: number; durationMs?: number }[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    getDevTestConfig: {
      /** 读取当前用户在当前应用下的测试通知与模拟请求表单配置 */
      post: (body?: {}, config?: RequestConfig) => RequestBuilder<any>
    }
    saveDevTestConfig: {
      /** 保存当前用户在当前应用下的测试通知与模拟请求表单配置 */
      post: (body: { notificationPreview?: { ruleName: string; metric: string; operator: string; threshold: number; currentValue: number; path?: string; windowMinutes?: number; requestCount?: number; minRequests?: number; notificationGroupIds: string[] }; simulateTraffic?: { count200: number; count401: number; count403: number; count404: number; count500: number; slowCount: number; slowDurationMs: number } }, config?: RequestConfig) => RequestBuilder<any>
    }
    sendNotificationPreview: {
      /** 使用预制表单参数发送测试邮件，预览告警通知样式 */
      post: (body: { notificationGroupIds: string[]; ruleName: string; metric: string; operator: string; threshold: number; currentValue: number; path?: string; windowMinutes?: number; requestCount?: number; minRequests?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    count: {
      /** 供其他服务查询告警规则数量 */
      post: (body: { appId: string; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  alertHistory: {
    find: {
      /** 分页查询告警历史记录 */
      post: (body: { current: number; pageSize: number; where: { ruleId?: string; metric?: string; status?: string; startTime?: string; endTime?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询告警历史详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getStatistics: {
      /** 获取告警历史统计数据 */
      post: (body: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 供其他服务查询告警历史统计数据 */
      post: (body: { appId: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  system: {
    dataRetentionPolicy: {
      /** 获取 log-server 数据保留策略配置 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  'apps-statistics': {
    batch: {
      /** 批量获取多个应用的统计数据 */
      post: (body: { appIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    single: {
      /** 获取单个应用的详细统计数据 */
      post: (body: { appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    'organization-overview': {
      /** 获取组织下所有应用的概览统计 */
      post: (body: { organizationId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  analytics: {
    find: {
      /** 分页查询分析数据列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询单个分析数据详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getTrafficStatistics: {
      /** 获取流量统计数据（含环比数据，支持按时间范围筛选） */
      post: (body: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getRealtimeOnline: {
      /** 获取5分钟内活跃的在线用户数 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    getPVChart: {
      /** 获取页面浏览量图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<any>
    }
    getUVChart: {
      /** 获取独立访客数图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<any>
    }
    getUsersChart: {
      /** 获取用户数图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<any>
    }
    getPageRanking: {
      /** 获取页面排行榜（按PV排序） */
      post: (body: { startTime?: string; endTime?: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    getPageRankingByUV: {
      /** 获取页面排行榜（按UV排序） */
      post: (body: { startTime?: string; endTime?: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    getUserInsight: {
      /** 获取用户洞察数据（设备/浏览器/操作系统/地域分布） */
      post: (body: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getActiveHours: {
      /** 获取用户活跃时段分析数据 */
      post: (body: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    add: {
      /** 上报用户行为分析数据 */
      post: (body: { appId: string; device?: unknown; location?: unknown; authorization?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  performance: {
    find: {
      /** 分页查询性能监控数据 */
      post: (body: { current: number; pageSize: number; where: { id?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询性能数据详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getPerformanceOverview: {
      /** 获取性能监控概览数据 */
      post: (body: { startTime: string; endTime: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getMetricTrendChart: {
      /** 获取性能指标趋势图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; metricName: "CLS" | "FCP" | "INP" | "LCP" | "TTFB"; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getPerformanceScoreChart: {
      /** 获取性能评分趋势图表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year"; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getDevicePerformanceChart: {
      /** 获取设备性能分布图表数据 */
      post: (body: { metricName: "CLS" | "FCP" | "INP" | "LCP" | "TTFB"; startTime?: string; endTime?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getPagePerformanceRanking: {
      /** 获取页面性能排行榜 */
      post: (body: { metricName: "CLS" | "FCP" | "INP" | "LCP" | "TTFB"; limit?: number; startTime?: string; endTime?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    debugPerformanceData: {
      /** 调试性能数据（开发用） */
      post: (body: { startTime: string; endTime: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    checkDataDistribution: {
      /** 检查性能数据分布情况 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<any>
    }
    add: {
      /** 上报页面性能监控数据 */
      post: (body: { appId: string; device: unknown; location: unknown; metric: unknown; reports?: unknown }, config?: RequestConfig) => RequestBuilder<any>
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
