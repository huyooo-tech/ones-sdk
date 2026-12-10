/**
 * 自动生成的 API 类型定义
 * 生成时间: 2026-07-06T15:50:06.028Z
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
  products: {
    create: {
      /** 创建新产品 */
      post: {
      body: { name: string; description?: string; features: { key: string; name: string; description?: string; type: "boolean"; value?: boolean; highlight?: boolean }[]; metadata?: Record<string, unknown>; displayOrder?: number }
      return: any
    }
    }
    delete: {
      /** 删除产品 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新产品信息 */
      post: {
      body: { id: string; name?: string; description?: string; features?: { key: string; name: string; description?: string; type: "boolean"; value?: boolean; highlight?: boolean }[]; status?: "active" | "archived"; metadata?: Record<string, unknown>; displayOrder?: number }
      return: any
    }
    }
    find: {
      /** 分页查询产品列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; status?: "" | "active" | "archived" } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询产品详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    manageOptions: {
      /** 管理端表单与筛选用产品选项 */
      post: {
      body: { status?: "" | "active" | "archived" }
      return: any
    }
    }
    updateSort: {
      /** 批量更新产品排序 */
      post: {
      body: { items: { id: string; displayOrder: number }[] }
      return: any
    }
    }
    options: {
      /** 获取定价页面可用产品列表（公开） */
      post: { return: any }
    }
  }
  prices: {
    create: {
      /** 创建新价格方案 */
      post: {
      body: { productId: string; nickname: string; type: "free" | "one_time" | "recurring"; currency: string; unitAmount: number; interval?: "day" | "week" | "month" | "year"; intervalCount?: number; bonusPoints?: number; claimLimit?: number; metadata?: Record<string, unknown>; active?: boolean }
      return: any
    }
    }
    delete: {
      /** 删除价格方案 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新价格方案并发布新版本 */
      post: {
      body: { id: string; productId?: string; nickname?: string; type?: "free" | "one_time" | "recurring"; currency?: string; active?: boolean; metadata?: Record<string, unknown>; bonusPoints?: number; claimLimit?: number; unitAmount?: number; interval?: "day" | "week" | "month" | "year"; intervalCount?: number }
      return: any
    }
    }
    find: {
      /** 分页查询价格方案列表 */
      post: {
      body: { current: number; pageSize: number; where: { productId?: string; type?: "" | "free" | "one_time" | "recurring"; active?: boolean } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询价格方案详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 按产品或免费体验筛选可用价格方案 */
      post: {
      body: { productId?: string; freeOnly?: boolean }
      return: any
    }
    }
  }
  priceHistories: {
    find: {
      /** 分页查询价格方案历史版本 */
      post: {
      body: { current: number; pageSize: number; where: { priceId?: string; id?: string } }
      return: any
    }
    }
    rollback: {
      /** 将当前价格方案恢复为指定历史版本，并生成新版本 */
      post: {
      body: { priceId: string; historyId: string }
      return: any
    }
    }
  }
  subscriptions: {
    create: {
      /** 创建新订阅并发起支付 */
      post: {
      body: { priceId: string; subjectUserId?: string }
      return: any
    }
    }
    cancel: {
      /** 取消订阅 */
      post: {
      body: { subscriptionId: string; cancelAtPeriodEnd?: boolean; reason?: string }
      return: any
    }
    }
    resume: {
      /** 恢复已取消的订阅 */
      post: {
      body: { subscriptionId: string }
      return: any
    }
    }
    change: {
      /** 升级或降级订阅 */
      post: {
      body: { subscriptionId: string; newPriceId: string; proration?: boolean }
      return: any
    }
    }
    my: {
      /** 查询当前用户的订阅列表 */
      post: {
      body: { current?: number; pageSize?: number; status?: string; subjectUserId?: string }
      return: any
    }
    }
    current: {
      /** 获取当前活跃订阅 */
      post: {
      body: { subjectUserId?: string }
      return: any
    }
    }
    summary: {
      /** 获取当前用户订阅、配额、积分和待支付账单摘要 */
      post: { return: any }
    }
    userDetail: {
      /** 管理员查询指定用户的订阅、免费体验、配额、积分和最近消费记录 */
      post: {
      body: { userId: string }
      return: any
    }
    }
    find: {
      /** 分页查询订阅列表（管理端） */
      post: {
      body: { current: number; pageSize: number; where: { userId?: string; productId?: string; status?: string; cancelAtPeriodEnd?: boolean } }
      return: any
    }
    }
    statistics: {
      /** 获取订阅概览页统计数据（状态计数、MRR、产品分布、最近订阅） */
      post: {
      body: { recentLimit?: number }
      return: any
    }
    }
    history: {
      /** 查询单个订阅的权益变化历史（管理端） */
      post: {
      body: { subscriptionId: string }
      return: any
    }
    }
    historyFind: {
      /** 分页查询订阅权益变化历史（管理端） */
      post: {
      body: { current: number; pageSize: number; where: { userId?: string; subscriptionId?: string; productId?: string; action?: string; startTime?: string; endTime?: string } }
      return: any
    }
    }
    trend: {
      /** 获取订阅各状态的历史趋势数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "day" | "week" | "month" }
      return: any
    }
    }
    count: {
      /** 供其他服务查询用户订阅数量 */
      post: {
      body: { userId: string; appId?: string }
      return: any
    }
    }
    countBatch: {
      /** 供其他服务批量查询用户订阅数量 */
      post: {
      body: { userIds: string[]; appId?: string }
      return: any
    }
    }
    notify: {
      alipay: {
        /** 支付宝订阅支付回调通知 */
        post: {
      body: Record<string, unknown>
      return: any
    }
      }
    }
  }
  quotas: {
    create: {
      /** 创建配额定义 */
      post: {
      body: { priceId: string; featureKey: string; description?: string; limit: number; period: "day" | "week" | "month" | "year" | "lifetime"; metadata?: Record<string, unknown> }
      return: any
    }
    }
    delete: {
      /** 删除配额定义 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新配额定义 */
      post: {
      body: { id: string; description?: string; limit?: number; period?: "day" | "week" | "month" | "year" | "lifetime"; metadata?: Record<string, unknown> }
      return: any
    }
    }
    find: {
      /** 分页查询配额列表 */
      post: {
      body: { current: number; pageSize: number; where: { productId?: string; priceId?: string; featureKey?: string } }
      return: any
    }
    }
    check: {
      /** 供其他服务检查配额是否足够，不写入使用量 */
      post: {
      body: { appId: string; userId: string; featureKey: string; quantity?: number; used?: number }
      return: any
    }
    }
    my: {
      /** 获取当前用户的配额使用情况 */
      post: {
      body: { subjectUserId?: string }
      return: any
    }
    }
    reserve: {
      /** 供其他服务检查并预占配额 */
      post: {
      body: { appId: string; userId: string; featureKey: string; quantity?: number; metadata?: Record<string, unknown> }
      return: any
    }
    }
    commit: {
      /** 供其他服务确认已预占配额 */
      post: {
      body: { usageRecordId: string }
      return: any
    }
    }
    release: {
      /** 供其他服务释放已预占配额 */
      post: {
      body: { usageRecordId: string }
      return: any
    }
    }
  }
  trials: {
    current: {
      /** 获取当前用户免费体验状态 */
      post: { return: any }
    }
    claimStatus: {
      /** 查询当前用户对指定免费价是否还可领取 */
      post: {
      body: { priceId?: string }
      return: any
    }
    }
    start: {
      /** 领取当前应用的免费体验权益 */
      post: {
      body: { priceId?: string }
      return: any
    }
    }
  }
  entitlementGrants: {
    find: {
      /** 分页查询后台权益发放记录（单用户单条） */
      post: {
      body: { current: number; pageSize: number; where: { type?: "" | "backfill" | "beta"; productId?: string; priceId?: string; userId?: string; status?: "" | "granted" | "skipped" | "failed" | "revoked" } }
      return: any
    }
    }
    findOne: {
      /** 查询单条权益发放记录详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    create: {
      /** 给单个用户发放补发权益或内测资格 */
      post: {
      body: { type: "backfill" | "beta"; userId: string; productId: string; priceId: string; grantPeriods: number; reason: string }
      return: any
    }
    }
    createBatch: {
      /** 给多个用户分别创建单条权益发放记录 */
      post: {
      body: { type: "backfill" | "beta"; userIds: string[]; productId: string; priceId: string; grantPeriods: number; reason: string }
      return: any
    }
    }
    revoke: {
      /** 撤销单条权益发放记录中仍然生效的权益 */
      post: {
      body: { id: string; reason: string }
      return: any
    }
    }
    delete: {
      /** 删除指定权益发放记录；仍有生效权益时需要先撤销 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  newUserDefaults: {
    find: {
      /** 查询注册赠送积分与默认邀请奖励配置 */
      post: { return: any }
    }
    update: {
      /** 更新注册赠送积分与默认邀请奖励配置 */
      post: {
      body: { signupReward?: { enabled: boolean; amount: number }; defaultInviteReward?: { enabled: boolean; refereeAmount: number; referrerAmount: number } }
      return: any
    }
    }
  }
  usageRecords: {
    checkQuota: {
      /** 检查配额是否足够，不写入使用量 */
      post: {
      body: { userId?: string; featureKey: string; quantity?: number; used?: number }
      return: any
    }
    }
    reserveQuota: {
      /** 检查配额并写入 reserved 使用量记录 */
      post: {
      body: { userId?: string; featureKey: string; quantity?: number; metadata?: Record<string, unknown> }
      return: any
    }
    }
    commitQuota: {
      /** 将 reserved 使用量记录确认成 committed */
      post: {
      body: { usageRecordId: string }
      return: any
    }
    }
    releaseQuota: {
      /** 将 reserved 使用量记录释放成 released */
      post: {
      body: { usageRecordId: string }
      return: any
    }
    }
    find: {
      /** 分页查询使用记录（管理端） */
      post: {
      body: { current: number; pageSize: number; where: { userId?: string; featureKey?: string; status?: string; startTime?: string; endTime?: string } }
      return: any
    }
    }
    my: {
      /** 查询当前用户的使用记录 */
      post: {
      body: { current?: number; pageSize?: number; featureKey?: string; status?: string; startTime?: string; endTime?: string }
      return: any
    }
    }
    statistics: {
      /** 获取使用量统计数据 */
      post: {
      body: { userId?: string; featureKey?: string; startTime: string; endTime: string; granularity: "hour" | "day" | "week" | "month" }
      return: any
    }
    }
  }
  invoices: {
    find: {
      /** 分页查询订阅账单列表（管理端） */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; userId?: string; subscriptionId?: string; status?: string; tradeNo?: string; billingType?: string; refundStatus?: string; startTime?: string; endTime?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询订阅账单详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    my: {
      /** 查询当前用户的订阅账单列表 */
      post: {
      body: { current?: number; pageSize?: number; status?: string; subjectUserId?: string }
      return: any
    }
    }
    cancel: {
      /** 取消当前用户自己的待支付订阅账单 */
      post: {
      body: { id: string; reason?: string }
      return: any
    }
    }
    pay: {
      /** 为当前用户的待支付账单生成支付链接 */
      post: {
      body: { id: string }
      return: any
    }
    }
    verifyPayment: {
      /** 查询支付宝订单状态，如果已支付则完成订阅入账 */
      post: {
      body: { orderId: string }
      return: any
    }
    }
    void: {
      /** 管理端作废待支付订阅账单 */
      post: {
      body: { id: string; reason?: string }
      return: any
    }
    }
    statistics: {
      /** 获取订阅账单统计数据 */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    revenueReport: {
      /** 获取收入报表数据 */
      post: {
      body: { startTime: string; endTime: string; granularity: "day" | "week" | "month" | "year" }
      return: any
    }
    }
    revenueByProduct: {
      /** 获取按产品分布的收入数据 */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    statusOptions: {
      /** 获取订阅账单状态下拉选项与展示文案 */
      post: { return: any }
    }
    stats: {
      /** 供其他服务查询发票统计数据 */
      post: {
      body: { appId: string; userIds: string[]; status?: string }
      return: any
    }
    }
    statsByUser: {
      /** 供其他服务按用户分组查询发票统计 */
      post: {
      body: { appId: string; userIds: string[]; status?: string }
      return: any
    }
    }
  }
  points: {
    account: {
      /** 查询用户积分账户余额 */
      post: {
      body: { userId?: string }
      return: any
    }
    }
    earn: {
      /** 发放积分（充值、奖励等） */
      post: {
      body: { userId: string; amount: number; subType: "recharge" | "referral" | "signup" | "subscription" | "activity" | "bonus"; requestId?: string; description: string; orderId?: string; referrerId?: string; ruleId?: string; metadata?: Record<string, unknown> }
      return: any
    }
    }
    consume: {
      /** 按调用方计算好的积分数消费积分 */
      post: {
      body: { userId: string; amount?: number; amountMicro?: number; requestId?: string; description?: string; metadata?: Record<string, unknown> }
      return: any
    }
    }
    consumeByPrice: {
      /** 根据计价配置消费积分 */
      post: {
      body: { userId: string; priceCode: string; quantity?: number; requestId?: string; description?: string; metadata?: Record<string, unknown> }
      return: any
    }
    }
    checkBalance: {
      /** 检查积分是否足够（不扣费） */
      post: {
      body: { userId: string; priceCode: string; quantity?: number }
      return: any
    }
    }
    reversal: {
      /** 冲正/退还已消费的积分 */
      post: {
      body: { userId: string; originalTransactionId: string; requestId?: string; reason: string }
      return: any
    }
    }
    clawback: {
      /** 追回/扣回已发放的积分 */
      post: {
      body: { userId: string; originalTransactionId: string; requestId?: string; reason: string }
      return: any
    }
    }
    adjust: {
      /** 人工调整积分（加/减） */
      post: {
      body: { userId: string; amount: number; requestId?: string; reason: string; relatedOrderId?: string }
      return: any
    }
    }
    batchAdjust: {
      /** 批量调整多用户积分 */
      post: {
      body: { userIds: string[]; amount: number; requestId?: string; reason: string }
      return: any
    }
    }
    statistics: {
      /** 获取用户积分统计数据 */
      post: {
      body: { userId?: string }
      return: any
    }
    }
    leaderboard: {
      /** 获取积分排行榜 */
      post: {
      body: { limit?: number }
      return: any
    }
    }
  }
  pointsHistory: {
    find: {
      /** 分页查询积分变动历史 */
      post: {
      body: { userId?: string; type?: "earn" | "consume" | "reversal" | "clawback" | "adjust"; subType?: string; page?: number; pageSize?: number; startDate?: string; endDate?: string }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询积分历史详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    statistics: {
      /** 获取积分统计数据 */
      post: {
      body: { userId?: string; period?: "day" | "week" | "month" | "year"; startTime?: string; endTime?: string }
      return: any
    }
    }
    trendChart: {
      /** 获取积分变动趋势图表数据 */
      post: {
      body: { userId?: string; startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }
      return: any
    }
    }
    typeDistributionChart: {
      /** 获取积分类型分布图表数据 */
      post: {
      body: { userId?: string; startTime?: string; endTime?: string }
      return: any
    }
    }
    businessLineConsumptionChart: {
      /** 按服务计费引擎业务线聚合积分消费 */
      post: {
      body: { userId?: string; startTime?: string; endTime?: string }
      return: any
    }
    }
    rankingChart: {
      /** 获取用户积分排行榜 */
      post: {
      body: { type?: "earn" | "consume" | "reversal" | "clawback" | "adjust"; startTime?: string; endTime?: string; limit?: number }
      return: any
    }
    }
  }
  pointsRewardPolicy: {
    inviteReward: {
      find: {
        /** 查询指定邀请码的奖励配置（专属或默认） */
        post: {
      body: { inviteCodeId: string }
      return: any
    }
      }
      findBatch: {
        /** 批量查询多个邀请码的奖励配置（专属或默认） */
        post: {
      body: { inviteCodeIds: string[] }
      return: any
    }
      }
      save: {
        /** 为指定邀请码配置专属奖励，关闭时删除专属策略 */
        post: {
      body: { inviteCodeId: string; inviteCodeName?: string; enabled: boolean; refereeAmount?: number; referrerAmount?: number }
      return: any
    }
      }
    }
  }
  pointsPriceConfig: {
    create: {
      /** 创建新的积分计价配置 */
      post: {
      body: { code: string; name: string; description?: string; billingMode: "per_request" | "per_unit"; unitPrice: number; unit?: string; minCharge?: number; status?: "active" | "inactive" }
      return: any
    }
    }
    find: {
      /** 分页查询计价配置列表 */
      post: {
      body: { where?: { code?: string; name?: string; billingMode?: string; status?: string }; page?: number; pageSize?: number }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 或 code 查询计价配置详情 */
      post: {
      body: { id?: string; code?: string }
      return: any
    }
    }
    update: {
      /** 更新计价配置 */
      post: {
      body: { id: string; name?: string; description?: string; billingMode?: "per_request" | "per_unit"; unitPrice?: number; unit?: string; minCharge?: number; status?: "active" | "inactive" }
      return: any
    }
    }
    updateStatus: {
      /** 启用或停用计价配置 */
      post: {
      body: { id: string; status: "active" | "inactive" }
      return: any
    }
    }
    delete: {
      /** 删除计价配置 */
      post: {
      body: { id: string }
      return: any
    }
    }
    billingModeOptions: {
      /** 获取计费方式下拉选项 */
      post: { return: any }
    }
  }
  pointsUsageRecord: {
    find: {
      /** 分页查询积分消费记录 */
      post: {
      body: { where?: { userId?: string; priceCode?: string; priceName?: string; billingMode?: string; startDate?: string; endDate?: string }; page?: number; pageSize?: number }
      return: any
    }
    }
    statistics: {
      /** 按维度统计消费数据 */
      post: {
      body: { dimension: "priceCode" | "userId" | "date"; startDate?: string; endDate?: string; priceCode?: string; userId?: string; limit?: number }
      return: any
    }
    }
    overview: {
      /** 获取消费概览数据 */
      post: {
      body: { startDate?: string; endDate?: string }
      return: any
    }
    }
  }
  pointsBalanceAlert: {
    upsertConfig: {
      /** 创建或更新预警配置 */
      post: {
      body: { threshold: number; enabled?: boolean; notifyEmail?: boolean; notifyEmails?: string[]; cooldownHours?: number }
      return: any
    }
    }
    findOne: {
      /** 获取当前预警配置 */
      post: { return: any }
    }
    find: {
      /** 分页查询预警记录 */
      post: {
      body: { where?: { userId?: string; alertType?: string; startDate?: string; endDate?: string }; page?: number; pageSize?: number }
      return: any
    }
    }
    triggerCheck: {
      /** 手动触发预警检查（测试用） */
      post: {
      body: { userId: string }
      return: any
    }
    }
  }
  consumption: {
    trend: {
      /** 聚合积分消耗趋势 */
      post: {
      body: { startDate?: string; endDate?: string; limit?: number }
      return: any
    }
    }
    overview: {
      /** 聚合积分消耗概览 */
      post: {
      body: { startDate?: string; endDate?: string }
      return: any
    }
    }
  }
  billingUsage: {
    charges: {
      find: {
        /** 查询 billingUsageRecord 全站扣费明细 */
        post: {
      body: { where?: { keyword?: string; userId?: string; serviceGroup?: "ai" | "platform" | "storage"; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; serviceKeys?: string[]; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; subjectKey?: string; id?: string; idempotencyKey?: string; resourceId?: string; status?: "pending" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string }; page?: number; pageSize?: number }
      return: any
    }
      }
      findOne: {
        /** 按 ID 查询单条扣费记录（含 AI 扩展字段，供详情抽屉） */
        post: {
      body: { id: string }
      return: any
    }
      }
    }
    consumption: {
      overview: {
        /** 聚合已入账扣费结果 */
        post: {
      body: { where?: { userId?: string; serviceGroup?: "ai" | "platform" | "storage"; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; serviceKeys?: string[]; startDate?: string; endDate?: string } }
      return: any
    }
      }
      trend: {
        /** 按日聚合积分消耗趋势 */
        post: {
      body: { where?: { userId?: string; serviceGroup?: "ai" | "platform" | "storage"; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; serviceKeys?: string[]; startDate?: string; endDate?: string }; limit?: number }
      return: any
    }
      }
    }
    reference: {
      trace: {
        /** 按 resourceId 查询扣费明细与积分流水 */
        post: {
      body: { resourceId: string; serviceKey?: string }
      return: any
    }
      }
    }
  }
  pointsRecharge: {
    packages: {
      /** 获取可用的充值套餐列表 */
      post: { return: any }
    }
    createOrder: {
      /** 创建积分充值订单 */
      post: {
      body: { packageId: string; payType: "alipay" | "weixinpay"; amountFen?: number; subjectUserId?: string }
      return: any
    }
    }
    createQRCodeOrder: {
      /** 创建支付宝扫码支付订单（当面付） */
      post: {
      body: { packageId: string; amountFen?: number; subjectUserId?: string }
      return: any
    }
    }
    orders: {
      /** 查询用户的充值订单记录 */
      post: {
      body: { status?: string; page?: number; pageSize?: number; subjectUserId?: string; orderId?: string; startTime?: string; endTime?: string }
      return: any
    }
    }
    orderDetail: {
      /** 查询当前用户自己的充值订单详情、操作记录与积分流水 */
      post: {
      body: { orderId: string }
      return: any
    }
    }
    find: {
      /** 管理端分页查询全部积分充值订单 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; userId?: string; status?: string; tradeNo?: string; packageName?: string; refundStatus?: string; startTime?: string; endTime?: string } }
      return: any
    }
    }
    findOne: {
      /** 管理端查询单个积分充值订单详情及操作时间线 */
      post: {
      body: { orderId: string }
      return: any
    }
    }
    adminStatistics: {
      /** 管理端积分充值订单统计 */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    statistics: {
      /** 获取当前 app 积分充值订单统计 */
      post: {
      body: { startTime?: string; endTime?: string }
      return: any
    }
    }
    accountSummary: {
      /** 汇总当前 app 下所有用户积分账户余额 */
      post: { return: any }
    }
    trend: {
      /** 按日聚合当前 app 已支付充值订单 */
      post: {
      body: { startTime: string; endTime: string; limit?: number }
      return: any
    }
    }
    statusOptions: {
      /** 获取积分充值订单状态下拉选项与展示文案 */
      post: { return: any }
    }
    verifyPayment: {
      /** 查询支付宝订单状态，如果已支付则完成充值 */
      post: {
      body: { orderId: string }
      return: any
    }
    }
    notify: {
      alipay: {
        /** 支付宝积分充值回调通知 */
        post: {
      body: Record<string, unknown>
      return: any
    }
      }
    }
  }
  rechargePackage: {
    find: {
      /** 获取充值套餐列表（管理端） */
      post: {
      body: { includeDisabled?: boolean }
      return: any
    }
    }
    create: {
      /** 创建新的充值套餐 */
      post: {
      body: {
        kind?: "fixed" | "custom"
        name: string
        price?: number
        points?: number
        pointsPerYuan?: number
        minAmountFen?: number
        maxAmountFen?: number
        description?: string
        sort?: number
      }
      return: any
    }
    }
    update: {
      /** 更新充值套餐信息 */
      post: {
      body: {
        id: string
        name?: string
        price?: number
        points?: number
        pointsPerYuan?: number
        minAmountFen?: number
        maxAmountFen?: number
        description?: string
        sort?: number
        enabled?: boolean
      }
      return: any
    }
    }
    delete: {
      /** 删除充值套餐 */
      post: {
      body: { id: string }
      return: any
    }
    }
    updateSort: {
      /** 批量更新套餐排序 */
      post: {
      body: { items: { id: string; sort: number }[] }
      return: any
    }
    }
    gift: {
      get: {
        /** 获取 App 级充值赠送设置 */
        post: {
      body?: Record<string, never>
      return: any
    }
      }
      update: {
        /** 更新 App 级充值赠送设置 */
        post: {
      body: { giftUnitAmountFen: number; bonusPointsPerUnit: number }
      return: any
    }
      }
    }
  }
  refund: {
    apply: {
      /** 对已支付订单申请退款 */
      post: {
      body: { orderId: string; reason?: string; refundAmount?: number }
      return: any
    }
    }
    applySubscription: {
      /** 对已支付订阅账单申请退款 */
      post: {
      body: { invoiceId: string; reason?: string; refundAmount?: number; subscriptionAction?: "cancel_immediate" | "none" }
      return: any
    }
    }
    approve: {
      /** 审批退款申请（通过或拒绝） */
      post: {
      body: { refundNo: string; action: "approve" | "reject"; remark?: string }
      return: any
    }
    }
    execute: {
      /** 执行已审批的退款（调用支付宝/微信退款接口） */
      post: {
      body: { refundNo: string }
      return: any
    }
    }
    manual: {
      /** 管理员手动标记退款完成（用于线上接口故障或特殊情况） */
      post: {
      body: { refundNo: string; manualRefundNo?: string; remark: string }
      return: any
    }
    }
    find: {
      /** 查询退款记录列表 */
      post: {
      body: { page?: number; pageSize?: number; status?: string; sourceType?: "points_recharge" | "subscription_invoice"; userId?: string; id?: string; refundNo?: string; orderId?: string; payChannel?: string; startDate?: string; endDate?: string }
      return: any
    }
    }
    findOne: {
      /** 查询单个退款单详情 */
      post: {
      body: { refundNo: string }
      return: any
    }
    }
    stats: {
      /** 获取退款统计数据 */
      post: {
      body: { startDate?: string; endDate?: string }
      return: any
    }
    }
    syncStatus: {
      /** 手动同步单个退款单的支付宝退款状态 */
      post: {
      body: { refundNo: string }
      return: any
    }
    }
    statusOptions: {
      /** 获取退款单状态下拉选项与展示文案 */
      post: { return: any }
    }
  }
  serviceDefinition: {
    find: {
      /** 获取应用的所有服务定义 */
      post: {
      body: { page?: number; pageSize?: number; keyword?: string; enabled?: boolean }
      return: any
    }
    }
    create: {
      /** 创建新的服务定义 */
      post: {
      body: { serviceType: string; name: string; description?: string }
      return: any
    }
    }
    update: {
      /** 更新服务定义 */
      post: {
      body: { id: string; name?: string; description?: string; enabled?: boolean }
      return: any
    }
    }
    delete: {
      /** 删除服务定义 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  usage: {
    report: {
      /** 上报服务用量，自动计费扣费 */
      post: {
      body: { serviceType: string; priceListId?: string; metadata: Record<string, unknown>; idempotencyKey?: string; resourceId?: string }
      return: any
    }
    }
    preview: {
      /** 按当前定价规则预估本次用量费用，不写入记录、不扣积分 */
      post: {
      body: { serviceType: string; priceListId?: string; metadata: Record<string, unknown>; freeQuotaOverride?: number }
      return: any
    }
    }
    stats: {
      /** 获取用量统计数据 */
      post: {
      body: { startDate?: string; endDate?: string; serviceType?: string; userId?: string; groupBy?: "day" | "service" | "user" }
      return: any
    }
    }
    records: {
      /** 获取用量记录列表 */
      post: {
      body: { page?: number; pageSize?: number; id?: string; idempotencyKey?: string; resourceId?: string; serviceKey?: string; userId?: string; startDate?: string; endDate?: string }
      return: any
    }
    }
  }
  priceList: {
    find: {
      post: {
      body: { where?: { priceListId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; pricingType?: "flat" | "tiered" | "meters"; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; page?: number; pageSize?: number }
      return: any
    }
    }
    findOne: {
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 筛选项、绑价表单 Select 用价目表下拉 */
      post: {
      body: { businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; pricingType?: "flat" | "tiered" | "meters"; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    previewSchema: {
      /** 由所选计费项生成填价表单结构 */
      post: {
      body: { businessLineKey: string; serviceKey: string; meterRefs: { businessLineKey: string; serviceKey: string; meterKey: string }[] }
      return: any
    }
    }
    create: {
      post: {
      body: { businessLineKey: string; serviceKey: string; meterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; dependencyMeterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; name: string; currency?: "CNY" | "USD"; enabled?: boolean; pricingValues: { type: "flat"; originalPrice: number; sellPrice: number } | { type: "tiered"; priceStructure: "flat" | "segmented"; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] } | { type: "meters"; meters: ({ componentKey: string; businessLineKey: string; serviceKey: string; meterKey: string; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] })[] }; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    update: {
      post: {
      body: { id: string; name?: string; currency?: "CNY" | "USD"; enabled?: boolean; meterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; dependencyMeterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; pricingValues?: { type: "flat"; originalPrice: number; sellPrice: number } | { type: "tiered"; priceStructure: "flat" | "segmented"; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] } | { type: "meters"; meters: ({ componentKey: string; businessLineKey: string; serviceKey: string; meterKey: string; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] })[] }; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    upsertSellBinding: {
      /** 编辑平台共享价目表的本应用共享配置（售价覆盖，原价不可改） */
      post: {
      body: { priceListId: string; sellPricingValues: { type: "flat"; originalPrice: number; sellPrice: number } | { type: "tiered"; priceStructure: "flat" | "segmented"; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] } | { type: "meters"; meters: ({ componentKey: string; businessLineKey: string; serviceKey: string; meterKey: string; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] })[] }; enabled?: boolean }
      return: any
    }
    }
    deleteSellBinding: {
      post: {
      body: { priceListId: string }
      return: any
    }
    }
    delete: {
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  priceBinding: {
    find: {
      post: {
      body: { where?: { subjectType?: "model-profile"; subjectKey?: string; serviceKey?: string; businessLineKey?: string; enabled?: boolean } }
      return: any
    }
    }
    upsert: {
      post: {
      body: { subjectType: "model-profile"; subjectKey: string; priceListId: string; enabled?: boolean }
      return: any
    }
    }
    delete: {
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  businessLine: {
    find: {
      post: {
      body: { where?: { keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; withStats?: boolean; page?: number; pageSize?: number }
      return: any
    }
    }
    findOne: {
      post: {
      body: { businessLineKey: string }
      return: any
    }
    }
    options: {
      /** 筛选项、表单 Select 用业务线下拉 */
      post: {
      body: { enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    create: {
      post: {
      body: { businessLineKey: string; label: string; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    update: {
      post: {
      body: { businessLineKey: string; label?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    delete: {
      post: {
      body: { businessLineKey: string }
      return: any
    }
    }
  }
  billingProductLine: {
    find: {
      post: {
      body: { where?: { businessLineKey?: string; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; withStats?: boolean; page?: number; pageSize?: number }
      return: any
    }
    }
    findOne: {
      post: {
      body: { productLineId: string }
      return: any
    }
    }
    options: {
      /** 筛选项、表单 Select 用产品线下拉 */
      post: {
      body: { businessLineKey?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    create: {
      post: {
      body: { businessLineKey: string; productLineKey: string; label: string; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    update: {
      post: {
      body: { productLineId: string; label?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    delete: {
      post: {
      body: { productLineId: string }
      return: any
    }
    }
  }
  billingServiceCatalog: {
    service: {
      find: {
        post: {
      body: { where?: { businessLineKey?: string; billingProductLineKey?: string; productLine?: string; source?: "builtin" | "custom"; serviceKey?: string; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; page?: number; pageSize?: number }
      return: any
    }
      }
      options: {
        /** 筛选项、表单 Select 用服务下拉 */
        post: {
      body: { businessLineKey?: string; billingProductLineKey?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      create: {
        post: {
      body: { businessLineKey: string; billingProductLineKey: string; serviceType: string; name: string; description?: string; dependencies?: { businessLineKey: string; billingProductLineKey: string; serviceKey: string; meterKeys?: string[]; required?: boolean }[]; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      update: {
        post: {
      body: { businessLineKey: string; serviceKey: string; label?: string; description?: string; billingProductLineKey?: string; dependencies?: { businessLineKey: string; billingProductLineKey: string; serviceKey: string; meterKeys?: string[]; required?: boolean }[]; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      delete: {
        post: {
      body: { businessLineKey: string; serviceKey: string }
      return: any
    }
      }
    }
    runtime: {
      export: {
        /** 前端运行时缓存：服务 + 价目表 operation */
        post: { return: any }
      }
    }
  }
  billingMeter: {
    find: {
      post: {
      body: { where?: { businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; chargeMode?: "instant" | "settlement"; source?: "builtin" | "custom"; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; page?: number; pageSize?: number }
      return: any
    }
    }
    options: {
      post: {
      body: { businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    create: {
      post: {
      body: { businessLineKey: string; serviceKey: string; meterKey: string; label: string; description?: string; chargeMode?: "instant" | "settlement"; settlementPeriod?: "hour" | "day" | "month"; pricingSchema?: { unitLabel: string; quantityScale?: number; priceStructure?: "flat" | "segmented" | "keyed"; matchKeys?: { key: string; label: string; values: { value: string; label: string }[] }[]; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean })[] }; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    update: {
      post: {
      body: { id: string; businessLineKey?: string; serviceKey?: string; meterKey?: string; label?: string; description?: string; chargeMode?: "instant" | "settlement"; settlementPeriod?: "hour" | "day" | "month"; pricingSchema?: { unitLabel: string; quantityScale?: number; priceStructure?: "flat" | "segmented" | "keyed"; matchKeys?: { key: string; label: string; values: { value: string; label: string }[] }[]; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean })[] }; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
    }
    delete: {
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  billingMeterChargeItem: {
    find: {
      post: {
      body: { where?: { keyword?: string; userId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; resourceId?: string; subjectKey?: string; idempotencyKey?: string; billingUsageRecordId?: string; chargeMode?: "instant" | "settlement"; status?: "pending" | "accumulating" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string }; page?: number; pageSize?: number }
      return: any
    }
    }
    overview: {
      post: {
      body: { where?: { keyword?: string; userId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; resourceId?: string; subjectKey?: string; idempotencyKey?: string; billingUsageRecordId?: string; chargeMode?: "instant" | "settlement"; status?: "pending" | "accumulating" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string } }
      return: any
    }
    }
    trend: {
      post: {
      body: { where?: { keyword?: string; userId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; resourceId?: string; subjectKey?: string; idempotencyKey?: string; billingUsageRecordId?: string; chargeMode?: "instant" | "settlement"; status?: "pending" | "accumulating" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string }; limit?: number }
      return: any
    }
    }
  }
  export: {
    recharge: {
      /** 导出充值订单记录为 CSV 格式 */
      post: {
      body: { startDate?: string; endDate?: string; status?: string }
      return: any
    }
    }
    subscription: {
      /** 导出订阅账单记录为 CSV 格式 */
      post: {
      body: { startDate?: string; endDate?: string; status?: string }
      return: any
    }
    }
    refund: {
      /** 导出退款记录为 CSV 格式 */
      post: {
      body: { startDate?: string; endDate?: string; status?: string }
      return: any
    }
    }
    pointsHistory: {
      /** 导出积分变动记录为 CSV 格式 */
      post: {
      body: { startDate?: string; endDate?: string; type?: string; userId?: string }
      return: any
    }
    }
  }
  financeReport: {
    overview: {
      /** 获取收入概览数据 */
      post: {
      body: { startDate?: string; endDate?: string }
      return: any
    }
    }
    trend: {
      /** 获取收入趋势数据（按日/周/月） */
      post: {
      body: { period: "day" | "week" | "month"; startDate?: string; endDate?: string }
      return: any
    }
    }
  }
  reconciliation: {
    generate: {
      /** 生成指定日期的对账报告 */
      post: {
      body: { date: string }
      return: any
    }
    }
    find: {
      /** 查询对账报告列表 */
      post: {
      body: { page?: number; pageSize?: number; status?: string; startDate?: string; endDate?: string }
      return: any
    }
    }
    findOne: {
      /** 查询对账报告详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    processAnomaly: {
      /** 处理对账异常订单 */
      post: {
      body: { reportId: string; orderId: string; action: "confirm_paid" | "mark_cancelled" | "ignore"; remark?: string }
      return: any
    }
    }
    batchGenerate: {
      /** 批量生成指定日期范围的对账报告 */
      post: {
      body: { startDate: string; endDate: string }
      return: any
    }
    }
  }
  invoice: {
    apply: {
      /** 申请开具发票 */
      post: {
      body: { invoiceType: "personal" | "company" | "vat_special"; title: string; taxNumber?: string; companyAddress?: string; companyPhone?: string; bankName?: string; bankAccount?: string; email: string; receiverName?: string; receiverPhone?: string; receiverAddress?: string; orderIds?: string[]; subjectUserId?: string; remark?: string }
      return: any
    }
    }
    find: {
      /** 查询发票申请列表 */
      post: {
      body: { page?: number; pageSize?: number; status?: string; invoiceNo?: string; userId?: string; startDate?: string; endDate?: string }
      return: any
    }
    }
    findOne: {
      /** 查询发票详情 */
      post: {
      body: { invoiceNo: string }
      return: any
    }
    }
    review: {
      /** 审核发票申请（通过/拒绝） */
      post: {
      body: { invoiceNo: string; action: "approve" | "reject"; remark?: string }
      return: any
    }
    }
    issue: {
      /** 标记发票已开具 */
      post: {
      body: { invoiceNo: string; invoiceCode?: string; invoiceNumber?: string; invoiceUrl?: string }
      return: any
    }
    }
    stats: {
      /** 获取发票统计数据 */
      post: {
      body: { startDate?: string; endDate?: string }
      return: any
    }
    }
    cancel: {
      /** 取消发票申请（仅待审核状态可取消） */
      post: {
      body: { invoiceNo: string }
      return: any
    }
    }
  }
  agreement: {
    create: {
      /** 创建支付宝签约代扣授权 */
      post: {
      body: { periodType: "DAY" | "MONTH" | "YEAR"; period: number; singleAmount: number; totalAmount?: number }
      return: any
    }
    }
    query: {
      /** 查询签约状态 */
      post: {
      body: { externalAgreementNo?: string }
      return: any
    }
    }
    my: {
      /** 获取当前用户的签约信息 */
      post: { return: any }
    }
    unsign: {
      /** 解除签约授权 */
      post: { return: any }
    }
    history: {
      /** 查询签约历史记录 */
      post: {
      body: { page?: number; pageSize?: number }
      return: any
    }
    }
    deductLogs: {
      /** 查询代扣扣款记录 */
      post: {
      body: { page?: number; pageSize?: number }
      return: any
    }
    }
    signNotify: {
      /** 支付宝签约异步通知回调 */
      post: { return: any }
    }
  }
  internal: {
    rewards: {
      grant: {
        /** 供 auth-server 等内部服务按场景发放积分奖励 */
        post: {
      body: { appId: string; scene: string; userId: string; referrerId?: string; inviteCodeId?: string; eventData?: Record<string, unknown> }
      return: any
    }
      }
    }
    usage: {
      preview: {
        /** 供内部服务预估通用计费用量，不写入记录、不扣积分 */
        post: {
      body: { appId: string; userId: string; businessLineKey: string; serviceKey: string; priceListId: string; amount: number; freeQuotaOverride?: number }
      return: any
    }
      }
      previewBatch: {
        /** 供内部服务批量预估通用计费用量，不写入记录、不扣积分 */
        post: {
      body: { appId: string; items: { key: string; userId: string; businessLineKey: string; serviceKey: string; priceListId?: string; amount: number; freeQuotaOverride?: number }[] }
      return: any
    }
      }
      report: {
        /** 供内部服务上报通用计费用量并扣积分 */
        post: {
      body: { appId: string; userId: string; businessLineKey: string; serviceKey: string; priceListId?: string; amount: number; metadata?: Record<string, unknown>; idempotencyKey?: string; resourceId?: string; usageKind?: "event" | "continuous_settlement"; periodStart?: string; periodEnd?: string; freeQuotaOverride?: number }
      return: any
    }
      }
      'last-charged-period-ends': {
        /** 按 resourceId 批量查询已成功结算的最大 periodEnd */
        post: {
      body: { appId: string; serviceKey: string; resourceIds: string[] }
      return: any
    }
      }
      reversal: {
        /** 供内部服务冲正已上报的服务用量并退还积分 */
        post: {
      body: { appId: string; userId: string; idempotencyKey: string; reason?: string; reversalIdempotencyKey?: string }
      return: any
    }
      }
      'preview-meter-charge': {
        /** 供 ai-server 等根据价目表与 meter 用量计算积分 */
        post: {
      body: { appId: string; businessLineKey: string; serviceKey: string; priceListId?: string; meterUsage: Record<string, number>; meterMatchContext?: Record<string, Record<string, string>>; meterTierMatchUsage?: Record<string, number>; dependencySubjects?: Record<string, { subjectType: "model-profile"; subjectKey: string }>; exchangeRate?: number }
      return: any
    }
      }
      'record-ai': {
        /** 供 ai-server 传入 meter 用量，由计费引擎算价并扣积分 */
        post: {
      body: { appId: string; userId: string; businessLineKey: string; idempotencyKey: string; serviceKey: string; priceListId?: string; resourceId?: string; subjectKey: string; sourceService?: string; sourceType?: string; sourceId?: string; labels?: Record<string, string>; quantity: number; unit: string; meterUsage: Record<string, number>; meterMatchContext?: Record<string, Record<string, string>>; meterTierMatchUsage?: Record<string, number>; dependencySubjects?: Record<string, { subjectType: "model-profile"; subjectKey: string }>; exchangeRate?: number; snapshot?: { priceListId?: string; priceListIds?: string[]; usage?: Record<string, number>; cost?: Record<string, unknown> } }
      return: any
    }
      }
      find: {
        /** 供 ai-server 等内部服务查询 billingUsageRecord */
        post: {
      body: { appId: string; userId?: string; serviceGroup?: "ai" | "platform" | "storage"; serviceGroups?: ("ai" | "platform" | "storage")[]; resourceId?: string; serviceKey?: string; model?: string; subjectKeys?: string[]; id?: string; requestId?: string; startTime?: string; endTime?: string; page?: number; pageSize?: number }
      return: any
    }
      }
      'stats-ai': {
        /** 供 ai-server 查询 AI 用量聚合统计 */
        post: {
      body: { appId: string; userId?: string; subjectKeys?: string[]; startTime?: string; endTime?: string; timezone?: string }
      return: any
    }
      }
      'by-resource': {
        /** 按 resourceId 联合查询用量与积分流水 */
        post: {
      body: { appId: string; resourceId: string; serviceKey?: string }
      return: any
    }
      }
    }
    billing: {
      'settlement-config': {
        /** 按 app + service 返回 meter 结算周期与价目表 */
        post: {
      body: { appId: string; businessLineKey: string; serviceKey: string; priceListId?: string }
      return: any
    }
      }
    }
    pricing: {
      'resolve-model': {
        /** 供 ai-server 运行时读取模型定价 */
        post: {
      body: { appId: string; supplierId: string; profileId: string; productLine?: string; billingPlan?: string }
      return: any
    }
      }
      'resolve-dependency-config': {
        /** 供组合服务扣费前解析自身 dependencyMeterRefs 配置价目表 */
        post: {
      body: { appId: string; businessLineKey: string; serviceKey: string }
      return: any
    }
      }
      'sync-model': {
        post: {
      body: { appId: string; operatorId: string; supplierId: string; profileId: string; profileName?: string; productLine: string; currency: "CNY" | "USD"; plans: unknown[] }
      return: any
    }
      }
      'delete-model': {
        post: {
      body: { appId: string; supplierId: string; profileId: string }
      return: any
    }
      }
      'load-model-plans': {
        post: {
      body: { appId: string; supplierId: string; profileId: string }
      return: any
    }
      }
      'list-model-pricing-map': {
        post: {
      body: { appId: string; subjectKeys?: string[] }
      return: any
    }
      }
    }
    billingCatalog: {
      list: {
        /** 服务 + 价目表 operation 列表（供 ai-server 等内部服务） */
        post: {
      body: { appId: string; billingProductLineKey?: "ai" | "storage" | "platform"; group?: "ai" | "storage" | "platform" }
      return: any
    }
      }
    }
    points: {
      account: {
        /** 供 ai-server 等服务间查询用户积分余额 */
        post: {
      body: { appId: string; userId: string }
      return: any
    }
      }
      'by-request-ids': {
        /** 供 ai-server 溯源：通过 requestId 列表查询 pointsHistory */
        post: {
      body: { appId: string; requestIds: string[] }
      return: any
    }
      }
    }
    queue: {
      billing: {
        'recharge-expire': {
          /** 关闭超时未支付的积分充值订单 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'recharge-poll': {
          /** 查询支付宝充值订单状态并完成积分发放 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string; orderId?: string } }
      return: any
    }
        }
        'subscription-invoice-poll': {
          /** 查询订阅账单支付状态并处理支付成功/过期 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string; invoiceId?: string } }
      return: any
    }
        }
        'subscription-tick': {
          /** 续费提醒、订阅到期、免费体验到期与期末取消 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'entitlement-sync': {
          /** 补偿订阅权益发放/清理失败记录 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'refund-poll': {
          /** 查询支付宝退款状态并处理退款完成 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'reconciliation-daily': {
          /** 按业务日生成对账报告 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'scheduled-scan': {
          /** 供 queue-server 平台调度触发，按 queueServiceKey 扫描全部相关租户 */
          post: {
      body: { queueServiceKey: string; scheduledAt?: string; source?: string }
      return: any
    }
        }
      }
    }
  }
  webhooks: {
    events: {
      /** 获取所有可用的 Webhook 事件类型 */
      get: { return: any }
      ':id': {
        /** 获取指定分类的 Webhook 事件 */
        get: {
      params: { category: string }
      return: any
    }
      }
    }
    categories: {
      /** 获取所有 Webhook 事件分类 */
      get: { return: any }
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
  products: {
    create: {
      /** 创建新产品 */
      post: (body: { name: string; description?: string; features: { key: string; name: string; description?: string; type: "boolean"; value?: boolean; highlight?: boolean }[]; metadata?: Record<string, unknown>; displayOrder?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除产品 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新产品信息 */
      post: (body: { id: string; name?: string; description?: string; features?: { key: string; name: string; description?: string; type: "boolean"; value?: boolean; highlight?: boolean }[]; status?: "active" | "archived"; metadata?: Record<string, unknown>; displayOrder?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询产品列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; status?: "" | "active" | "archived" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询产品详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    manageOptions: {
      /** 管理端表单与筛选用产品选项 */
      post: (body?: { status?: "" | "active" | "archived" }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateSort: {
      /** 批量更新产品排序 */
      post: (body: { items: { id: string; displayOrder: number }[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取定价页面可用产品列表（公开） */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  prices: {
    create: {
      /** 创建新价格方案 */
      post: (body: { productId: string; nickname: string; type: "free" | "one_time" | "recurring"; currency: string; unitAmount: number; interval?: "day" | "week" | "month" | "year"; intervalCount?: number; bonusPoints?: number; claimLimit?: number; metadata?: Record<string, unknown>; active?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除价格方案 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新价格方案并发布新版本 */
      post: (body: { id: string; productId?: string; nickname?: string; type?: "free" | "one_time" | "recurring"; currency?: string; active?: boolean; metadata?: Record<string, unknown>; bonusPoints?: number; claimLimit?: number; unitAmount?: number; interval?: "day" | "week" | "month" | "year"; intervalCount?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询价格方案列表 */
      post: (body: { current: number; pageSize: number; where: { productId?: string; type?: "" | "free" | "one_time" | "recurring"; active?: boolean } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询价格方案详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 按产品或免费体验筛选可用价格方案 */
      post: (body?: { productId?: string; freeOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  priceHistories: {
    find: {
      /** 分页查询价格方案历史版本 */
      post: (body: { current: number; pageSize: number; where: { priceId?: string; id?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    rollback: {
      /** 将当前价格方案恢复为指定历史版本，并生成新版本 */
      post: (body: { priceId: string; historyId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  subscriptions: {
    create: {
      /** 创建新订阅并发起支付 */
      post: (body: { priceId: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    cancel: {
      /** 取消订阅 */
      post: (body: { subscriptionId: string; cancelAtPeriodEnd?: boolean; reason?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    resume: {
      /** 恢复已取消的订阅 */
      post: (body: { subscriptionId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    change: {
      /** 升级或降级订阅 */
      post: (body: { subscriptionId: string; newPriceId: string; proration?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    my: {
      /** 查询当前用户的订阅列表 */
      post: (body?: { current?: number; pageSize?: number; status?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    current: {
      /** 获取当前活跃订阅 */
      post: (body?: { subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    summary: {
      /** 获取当前用户订阅、配额、积分和待支付账单摘要 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    userDetail: {
      /** 管理员查询指定用户的订阅、免费体验、配额、积分和最近消费记录 */
      post: (body: { userId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询订阅列表（管理端） */
      post: (body: { current: number; pageSize: number; where: { userId?: string; productId?: string; status?: string; cancelAtPeriodEnd?: boolean } }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取订阅概览页统计数据（状态计数、MRR、产品分布、最近订阅） */
      post: (body?: { recentLimit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    history: {
      /** 查询单个订阅的权益变化历史（管理端） */
      post: (body: { subscriptionId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    historyFind: {
      /** 分页查询订阅权益变化历史（管理端） */
      post: (body: { current: number; pageSize: number; where: { userId?: string; subscriptionId?: string; productId?: string; action?: string; startTime?: string; endTime?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    trend: {
      /** 获取订阅各状态的历史趋势数据 */
      post: (body: { startTime: string; endTime: string; granularity: "day" | "week" | "month" }, config?: RequestConfig) => RequestBuilder<any>
    }
    count: {
      /** 供其他服务查询用户订阅数量 */
      post: (body: { userId: string; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    countBatch: {
      /** 供其他服务批量查询用户订阅数量 */
      post: (body: { userIds: string[]; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    notify: {
      alipay: {
        /** 支付宝订阅支付回调通知 */
        post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  quotas: {
    create: {
      /** 创建配额定义 */
      post: (body: { priceId: string; featureKey: string; description?: string; limit: number; period: "day" | "week" | "month" | "year" | "lifetime"; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除配额定义 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新配额定义 */
      post: (body: { id: string; description?: string; limit?: number; period?: "day" | "week" | "month" | "year" | "lifetime"; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询配额列表 */
      post: (body: { current: number; pageSize: number; where: { productId?: string; priceId?: string; featureKey?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    check: {
      /** 供其他服务检查配额是否足够，不写入使用量 */
      post: (body: { appId: string; userId: string; featureKey: string; quantity?: number; used?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    my: {
      /** 获取当前用户的配额使用情况 */
      post: (body?: { subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    reserve: {
      /** 供其他服务检查并预占配额 */
      post: (body: { appId: string; userId: string; featureKey: string; quantity?: number; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    commit: {
      /** 供其他服务确认已预占配额 */
      post: (body: { usageRecordId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    release: {
      /** 供其他服务释放已预占配额 */
      post: (body: { usageRecordId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  trials: {
    current: {
      /** 获取当前用户免费体验状态 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    claimStatus: {
      /** 查询当前用户对指定免费价是否还可领取 */
      post: (body?: { priceId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    start: {
      /** 领取当前应用的免费体验权益 */
      post: (body?: { priceId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  entitlementGrants: {
    find: {
      /** 分页查询后台权益发放记录（单用户单条） */
      post: (body: { current: number; pageSize: number; where: { type?: "" | "backfill" | "beta"; productId?: string; priceId?: string; userId?: string; status?: "" | "granted" | "skipped" | "failed" | "revoked" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询单条权益发放记录详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      /** 给单个用户发放补发权益或内测资格 */
      post: (body: { type: "backfill" | "beta"; userId: string; productId: string; priceId: string; grantPeriods: number; reason: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    createBatch: {
      /** 给多个用户分别创建单条权益发放记录 */
      post: (body: { type: "backfill" | "beta"; userIds: string[]; productId: string; priceId: string; grantPeriods: number; reason: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    revoke: {
      /** 撤销单条权益发放记录中仍然生效的权益 */
      post: (body: { id: string; reason: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除指定权益发放记录；仍有生效权益时需要先撤销 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  newUserDefaults: {
    find: {
      /** 查询注册赠送积分与默认邀请奖励配置 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新注册赠送积分与默认邀请奖励配置 */
      post: (body?: { signupReward?: { enabled: boolean; amount: number }; defaultInviteReward?: { enabled: boolean; refereeAmount: number; referrerAmount: number } }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  usageRecords: {
    checkQuota: {
      /** 检查配额是否足够，不写入使用量 */
      post: (body: { userId?: string; featureKey: string; quantity?: number; used?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    reserveQuota: {
      /** 检查配额并写入 reserved 使用量记录 */
      post: (body: { userId?: string; featureKey: string; quantity?: number; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    commitQuota: {
      /** 将 reserved 使用量记录确认成 committed */
      post: (body: { usageRecordId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    releaseQuota: {
      /** 将 reserved 使用量记录释放成 released */
      post: (body: { usageRecordId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询使用记录（管理端） */
      post: (body: { current: number; pageSize: number; where: { userId?: string; featureKey?: string; status?: string; startTime?: string; endTime?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    my: {
      /** 查询当前用户的使用记录 */
      post: (body?: { current?: number; pageSize?: number; featureKey?: string; status?: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取使用量统计数据 */
      post: (body: { userId?: string; featureKey?: string; startTime: string; endTime: string; granularity: "hour" | "day" | "week" | "month" }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  invoices: {
    find: {
      /** 分页查询订阅账单列表（管理端） */
      post: (body: { current: number; pageSize: number; where: { id?: string; userId?: string; subscriptionId?: string; status?: string; tradeNo?: string; billingType?: string; refundStatus?: string; startTime?: string; endTime?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询订阅账单详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    my: {
      /** 查询当前用户的订阅账单列表 */
      post: (body?: { current?: number; pageSize?: number; status?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    cancel: {
      /** 取消当前用户自己的待支付订阅账单 */
      post: (body: { id: string; reason?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    pay: {
      /** 为当前用户的待支付账单生成支付链接 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    verifyPayment: {
      /** 查询支付宝订单状态，如果已支付则完成订阅入账 */
      post: (body: { orderId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    void: {
      /** 管理端作废待支付订阅账单 */
      post: (body: { id: string; reason?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取订阅账单统计数据 */
      post: (body?: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    revenueReport: {
      /** 获取收入报表数据 */
      post: (body: { startTime: string; endTime: string; granularity: "day" | "week" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<any>
    }
    revenueByProduct: {
      /** 获取按产品分布的收入数据 */
      post: (body?: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statusOptions: {
      /** 获取订阅账单状态下拉选项与展示文案 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 供其他服务查询发票统计数据 */
      post: (body: { appId: string; userIds: string[]; status?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statsByUser: {
      /** 供其他服务按用户分组查询发票统计 */
      post: (body: { appId: string; userIds: string[]; status?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  points: {
    account: {
      /** 查询用户积分账户余额 */
      post: (body?: { userId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    earn: {
      /** 发放积分（充值、奖励等） */
      post: (body: { userId: string; amount: number; subType: "recharge" | "referral" | "signup" | "subscription" | "activity" | "bonus"; requestId?: string; description: string; orderId?: string; referrerId?: string; ruleId?: string; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    consume: {
      /** 按调用方计算好的积分数消费积分 */
      post: (body: { userId: string; amount?: number; amountMicro?: number; requestId?: string; description?: string; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    consumeByPrice: {
      /** 根据计价配置消费积分 */
      post: (body: { userId: string; priceCode: string; quantity?: number; requestId?: string; description?: string; metadata?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
    }
    checkBalance: {
      /** 检查积分是否足够（不扣费） */
      post: (body: { userId: string; priceCode: string; quantity?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    reversal: {
      /** 冲正/退还已消费的积分 */
      post: (body: { userId: string; originalTransactionId: string; requestId?: string; reason: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    clawback: {
      /** 追回/扣回已发放的积分 */
      post: (body: { userId: string; originalTransactionId: string; requestId?: string; reason: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    adjust: {
      /** 人工调整积分（加/减） */
      post: (body: { userId: string; amount: number; requestId?: string; reason: string; relatedOrderId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    batchAdjust: {
      /** 批量调整多用户积分 */
      post: (body: { userIds: string[]; amount: number; requestId?: string; reason: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取用户积分统计数据 */
      post: (body?: { userId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    leaderboard: {
      /** 获取积分排行榜 */
      post: (body?: { limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  pointsHistory: {
    find: {
      /** 分页查询积分变动历史 */
      post: (body?: { userId?: string; type?: "earn" | "consume" | "reversal" | "clawback" | "adjust"; subType?: string; page?: number; pageSize?: number; startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询积分历史详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取积分统计数据 */
      post: (body?: { userId?: string; period?: "day" | "week" | "month" | "year"; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    trendChart: {
      /** 获取积分变动趋势图表数据 */
      post: (body: { userId?: string; startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<any>
    }
    typeDistributionChart: {
      /** 获取积分类型分布图表数据 */
      post: (body?: { userId?: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    businessLineConsumptionChart: {
      /** 按服务计费引擎业务线聚合积分消费 */
      post: (body?: { userId?: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    rankingChart: {
      /** 获取用户积分排行榜 */
      post: (body?: { type?: "earn" | "consume" | "reversal" | "clawback" | "adjust"; startTime?: string; endTime?: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  pointsRewardPolicy: {
    inviteReward: {
      find: {
        /** 查询指定邀请码的奖励配置（专属或默认） */
        post: (body: { inviteCodeId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      findBatch: {
        /** 批量查询多个邀请码的奖励配置（专属或默认） */
        post: (body: { inviteCodeIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      save: {
        /** 为指定邀请码配置专属奖励，关闭时删除专属策略 */
        post: (body: { inviteCodeId: string; inviteCodeName?: string; enabled: boolean; refereeAmount?: number; referrerAmount?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  pointsPriceConfig: {
    create: {
      /** 创建新的积分计价配置 */
      post: (body: { code: string; name: string; description?: string; billingMode: "per_request" | "per_unit"; unitPrice: number; unit?: string; minCharge?: number; status?: "active" | "inactive" }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询计价配置列表 */
      post: (body?: { where?: { code?: string; name?: string; billingMode?: string; status?: string }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 或 code 查询计价配置详情 */
      post: (body?: { id?: string; code?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新计价配置 */
      post: (body: { id: string; name?: string; description?: string; billingMode?: "per_request" | "per_unit"; unitPrice?: number; unit?: string; minCharge?: number; status?: "active" | "inactive" }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateStatus: {
      /** 启用或停用计价配置 */
      post: (body: { id: string; status: "active" | "inactive" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除计价配置 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    billingModeOptions: {
      /** 获取计费方式下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  pointsUsageRecord: {
    find: {
      /** 分页查询积分消费记录 */
      post: (body?: { where?: { userId?: string; priceCode?: string; priceName?: string; billingMode?: string; startDate?: string; endDate?: string }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 按维度统计消费数据 */
      post: (body: { dimension: "priceCode" | "userId" | "date"; startDate?: string; endDate?: string; priceCode?: string; userId?: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    overview: {
      /** 获取消费概览数据 */
      post: (body?: { startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  pointsBalanceAlert: {
    upsertConfig: {
      /** 创建或更新预警配置 */
      post: (body: { threshold: number; enabled?: boolean; notifyEmail?: boolean; notifyEmails?: string[]; cooldownHours?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 获取当前预警配置 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询预警记录 */
      post: (body?: { where?: { userId?: string; alertType?: string; startDate?: string; endDate?: string }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    triggerCheck: {
      /** 手动触发预警检查（测试用） */
      post: (body: { userId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  consumption: {
    trend: {
      /** 聚合积分消耗趋势 */
      post: (body?: { startDate?: string; endDate?: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    overview: {
      /** 聚合积分消耗概览 */
      post: (body?: { startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  billingUsage: {
    charges: {
      find: {
        /** 查询 billingUsageRecord 全站扣费明细 */
        post: (body?: { where?: { keyword?: string; userId?: string; serviceGroup?: "ai" | "platform" | "storage"; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; serviceKeys?: string[]; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; subjectKey?: string; id?: string; idempotencyKey?: string; resourceId?: string; status?: "pending" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      findOne: {
        /** 按 ID 查询单条扣费记录（含 AI 扩展字段，供详情抽屉） */
        post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    consumption: {
      overview: {
        /** 聚合已入账扣费结果 */
        post: (body?: { where?: { userId?: string; serviceGroup?: "ai" | "platform" | "storage"; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; serviceKeys?: string[]; startDate?: string; endDate?: string } }, config?: RequestConfig) => RequestBuilder<any>
      }
      trend: {
        /** 按日聚合积分消耗趋势 */
        post: (body?: { where?: { userId?: string; serviceGroup?: "ai" | "platform" | "storage"; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; serviceKeys?: string[]; startDate?: string; endDate?: string }; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    reference: {
      trace: {
        /** 按 resourceId 查询扣费明细与积分流水 */
        post: (body: { resourceId: string; serviceKey?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  pointsRecharge: {
    packages: {
      /** 获取可用的充值套餐列表 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    createOrder: {
      /** 创建积分充值订单 */
      post: (body: { packageId: string; payType: "alipay" | "weixinpay"; amountFen?: number; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    createQRCodeOrder: {
      /** 创建支付宝扫码支付订单（当面付） */
      post: (body: { packageId: string; amountFen?: number; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    orders: {
      /** 查询用户的充值订单记录 */
      post: (body?: { status?: string; page?: number; pageSize?: number; subjectUserId?: string; orderId?: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    orderDetail: {
      /** 查询当前用户自己的充值订单详情、操作记录与积分流水 */
      post: (body: { orderId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 管理端分页查询全部积分充值订单 */
      post: (body: { current: number; pageSize: number; where: { id?: string; userId?: string; status?: string; tradeNo?: string; packageName?: string; refundStatus?: string; startTime?: string; endTime?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 管理端查询单个积分充值订单详情及操作时间线 */
      post: (body: { orderId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    adminStatistics: {
      /** 管理端积分充值订单统计 */
      post: (body?: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取当前 app 积分充值订单统计 */
      post: (body?: { startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    accountSummary: {
      /** 汇总当前 app 下所有用户积分账户余额 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    trend: {
      /** 按日聚合当前 app 已支付充值订单 */
      post: (body: { startTime: string; endTime: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    statusOptions: {
      /** 获取积分充值订单状态下拉选项与展示文案 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    verifyPayment: {
      /** 查询支付宝订单状态，如果已支付则完成充值 */
      post: (body: { orderId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    notify: {
      alipay: {
        /** 支付宝积分充值回调通知 */
        post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  rechargePackage: {
    find: {
      /** 获取充值套餐列表（管理端） */
      post: (body?: { includeDisabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      /** 创建新的充值套餐 */
      post: (body: {
        kind?: "fixed" | "custom"
        name: string
        price?: number
        points?: number
        pointsPerYuan?: number
        minAmountFen?: number
        maxAmountFen?: number
        description?: string
        sort?: number
      }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新充值套餐信息 */
      post: (body: {
        id: string
        name?: string
        price?: number
        points?: number
        pointsPerYuan?: number
        minAmountFen?: number
        maxAmountFen?: number
        description?: string
        sort?: number
        enabled?: boolean
      }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除充值套餐 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateSort: {
      /** 批量更新套餐排序 */
      post: (body: { items: { id: string; sort: number }[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    gift: {
      get: {
        /** 获取 App 级充值赠送设置 */
        post: (body?: Record<string, never>, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        /** 更新 App 级充值赠送设置 */
        post: (body: { giftUnitAmountFen: number; bonusPointsPerUnit: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  refund: {
    apply: {
      /** 对已支付订单申请退款 */
      post: (body: { orderId: string; reason?: string; refundAmount?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    applySubscription: {
      /** 对已支付订阅账单申请退款 */
      post: (body: { invoiceId: string; reason?: string; refundAmount?: number; subscriptionAction?: "cancel_immediate" | "none" }, config?: RequestConfig) => RequestBuilder<any>
    }
    approve: {
      /** 审批退款申请（通过或拒绝） */
      post: (body: { refundNo: string; action: "approve" | "reject"; remark?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    execute: {
      /** 执行已审批的退款（调用支付宝/微信退款接口） */
      post: (body: { refundNo: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    manual: {
      /** 管理员手动标记退款完成（用于线上接口故障或特殊情况） */
      post: (body: { refundNo: string; manualRefundNo?: string; remark: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 查询退款记录列表 */
      post: (body?: { page?: number; pageSize?: number; status?: string; sourceType?: "points_recharge" | "subscription_invoice"; userId?: string; id?: string; refundNo?: string; orderId?: string; payChannel?: string; startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询单个退款单详情 */
      post: (body: { refundNo: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 获取退款统计数据 */
      post: (body?: { startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    syncStatus: {
      /** 手动同步单个退款单的支付宝退款状态 */
      post: (body: { refundNo: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statusOptions: {
      /** 获取退款单状态下拉选项与展示文案 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  serviceDefinition: {
    find: {
      /** 获取应用的所有服务定义 */
      post: (body?: { page?: number; pageSize?: number; keyword?: string; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      /** 创建新的服务定义 */
      post: (body: { serviceType: string; name: string; description?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新服务定义 */
      post: (body: { id: string; name?: string; description?: string; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除服务定义 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  usage: {
    report: {
      /** 上报服务用量，自动计费扣费 */
      post: (body: { serviceType: string; priceListId?: string; metadata: Record<string, unknown>; idempotencyKey?: string; resourceId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    preview: {
      /** 按当前定价规则预估本次用量费用，不写入记录、不扣积分 */
      post: (body: { serviceType: string; priceListId?: string; metadata: Record<string, unknown>; freeQuotaOverride?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 获取用量统计数据 */
      post: (body?: { startDate?: string; endDate?: string; serviceType?: string; userId?: string; groupBy?: "day" | "service" | "user" }, config?: RequestConfig) => RequestBuilder<any>
    }
    records: {
      /** 获取用量记录列表 */
      post: (body?: { page?: number; pageSize?: number; id?: string; idempotencyKey?: string; resourceId?: string; serviceKey?: string; userId?: string; startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  priceList: {
    find: {
      post: (body?: { where?: { priceListId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; pricingType?: "flat" | "tiered" | "meters"; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 筛选项、绑价表单 Select 用价目表下拉 */
      post: (body?: { businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; pricingType?: "flat" | "tiered" | "meters"; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    previewSchema: {
      /** 由所选计费项生成填价表单结构 */
      post: (body: { businessLineKey: string; serviceKey: string; meterRefs: { businessLineKey: string; serviceKey: string; meterKey: string }[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      post: (body: { businessLineKey: string; serviceKey: string; meterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; dependencyMeterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; name: string; currency?: "CNY" | "USD"; enabled?: boolean; pricingValues: { type: "flat"; originalPrice: number; sellPrice: number } | { type: "tiered"; priceStructure: "flat" | "segmented"; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] } | { type: "meters"; meters: ({ componentKey: string; businessLineKey: string; serviceKey: string; meterKey: string; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] })[] }; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      post: (body: { id: string; name?: string; currency?: "CNY" | "USD"; enabled?: boolean; meterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; dependencyMeterRefs?: { businessLineKey: string; serviceKey: string; meterKey: string }[]; pricingValues?: { type: "flat"; originalPrice: number; sellPrice: number } | { type: "tiered"; priceStructure: "flat" | "segmented"; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] } | { type: "meters"; meters: ({ componentKey: string; businessLineKey: string; serviceKey: string; meterKey: string; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] })[] }; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    upsertSellBinding: {
      /** 编辑平台共享价目表的本应用共享配置（售价覆盖，原价不可改） */
      post: (body: { priceListId: string; sellPricingValues: { type: "flat"; originalPrice: number; sellPrice: number } | { type: "tiered"; priceStructure: "flat" | "segmented"; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] } | { type: "meters"; meters: ({ componentKey: string; businessLineKey: string; serviceKey: string; meterKey: string; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean; originalFenPerUnit: number; sellFenPerUnit: number; billingEnabled: boolean })[] })[] }; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    deleteSellBinding: {
      post: (body: { priceListId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  priceBinding: {
    find: {
      post: (body?: { where?: { subjectType?: "model-profile"; subjectKey?: string; serviceKey?: string; businessLineKey?: string; enabled?: boolean } }, config?: RequestConfig) => RequestBuilder<any>
    }
    upsert: {
      post: (body: { subjectType: "model-profile"; subjectKey: string; priceListId: string; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  businessLine: {
    find: {
      post: (body?: { where?: { keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; withStats?: boolean; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      post: (body: { businessLineKey: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 筛选项、表单 Select 用业务线下拉 */
      post: (body?: { enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      post: (body: { businessLineKey: string; label: string; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      post: (body: { businessLineKey: string; label?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      post: (body: { businessLineKey: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  billingProductLine: {
    find: {
      post: (body?: { where?: { businessLineKey?: string; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; withStats?: boolean; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      post: (body: { productLineId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 筛选项、表单 Select 用产品线下拉 */
      post: (body?: { businessLineKey?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      post: (body: { businessLineKey: string; productLineKey: string; label: string; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      post: (body: { productLineId: string; label?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      post: (body: { productLineId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  billingServiceCatalog: {
    service: {
      find: {
        post: (body?: { where?: { businessLineKey?: string; billingProductLineKey?: string; productLine?: string; source?: "builtin" | "custom"; serviceKey?: string; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      options: {
        /** 筛选项、表单 Select 用服务下拉 */
        post: (body?: { businessLineKey?: string; billingProductLineKey?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      create: {
        post: (body: { businessLineKey: string; billingProductLineKey: string; serviceType: string; name: string; description?: string; dependencies?: { businessLineKey: string; billingProductLineKey: string; serviceKey: string; meterKeys?: string[]; required?: boolean }[]; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        post: (body: { businessLineKey: string; serviceKey: string; label?: string; description?: string; billingProductLineKey?: string; dependencies?: { businessLineKey: string; billingProductLineKey: string; serviceKey: string; meterKeys?: string[]; required?: boolean }[]; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        post: (body: { businessLineKey: string; serviceKey: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    runtime: {
      export: {
        /** 前端运行时缓存：服务 + 价目表 operation */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  billingMeter: {
    find: {
      post: (body?: { where?: { businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; chargeMode?: "instant" | "settlement"; source?: "builtin" | "custom"; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      post: (body?: { businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      post: (body: { businessLineKey: string; serviceKey: string; meterKey: string; label: string; description?: string; chargeMode?: "instant" | "settlement"; settlementPeriod?: "hour" | "day" | "month"; pricingSchema?: { unitLabel: string; quantityScale?: number; priceStructure?: "flat" | "segmented" | "keyed"; matchKeys?: { key: string; label: string; values: { value: string; label: string }[] }[]; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean })[] }; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      post: (body: { id: string; businessLineKey?: string; serviceKey?: string; meterKey?: string; label?: string; description?: string; chargeMode?: "instant" | "settlement"; settlementPeriod?: "hour" | "day" | "month"; pricingSchema?: { unitLabel: string; quantityScale?: number; priceStructure?: "flat" | "segmented" | "keyed"; matchKeys?: { key: string; label: string; values: { value: string; label: string }[] }[]; tiers: ({ match?: Record<string, string>; tierRangeMode?: "at_most" | "at_least" | "between"; minTokens?: number; maxTokens?: number; minInclusive?: boolean; maxInclusive?: boolean })[] }; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  billingMeterChargeItem: {
    find: {
      post: (body?: { where?: { keyword?: string; userId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; resourceId?: string; subjectKey?: string; idempotencyKey?: string; billingUsageRecordId?: string; chargeMode?: "instant" | "settlement"; status?: "pending" | "accumulating" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string }; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    overview: {
      post: (body?: { where?: { keyword?: string; userId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; resourceId?: string; subjectKey?: string; idempotencyKey?: string; billingUsageRecordId?: string; chargeMode?: "instant" | "settlement"; status?: "pending" | "accumulating" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    trend: {
      post: (body?: { where?: { keyword?: string; userId?: string; businessLineKey?: string; billingProductLineKey?: string; serviceKey?: string; meterKey?: string; priceListId?: string; pricingType?: "flat" | "tiered" | "meters"; resourceId?: string; subjectKey?: string; idempotencyKey?: string; billingUsageRecordId?: string; chargeMode?: "instant" | "settlement"; status?: "pending" | "accumulating" | "charged" | "failed" | "canceled"; startDate?: string; endDate?: string }; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  export: {
    recharge: {
      /** 导出充值订单记录为 CSV 格式 */
      post: (body?: { startDate?: string; endDate?: string; status?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    subscription: {
      /** 导出订阅账单记录为 CSV 格式 */
      post: (body?: { startDate?: string; endDate?: string; status?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    refund: {
      /** 导出退款记录为 CSV 格式 */
      post: (body?: { startDate?: string; endDate?: string; status?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    pointsHistory: {
      /** 导出积分变动记录为 CSV 格式 */
      post: (body?: { startDate?: string; endDate?: string; type?: string; userId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  financeReport: {
    overview: {
      /** 获取收入概览数据 */
      post: (body?: { startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    trend: {
      /** 获取收入趋势数据（按日/周/月） */
      post: (body: { period: "day" | "week" | "month"; startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  reconciliation: {
    generate: {
      /** 生成指定日期的对账报告 */
      post: (body: { date: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 查询对账报告列表 */
      post: (body?: { page?: number; pageSize?: number; status?: string; startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询对账报告详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    processAnomaly: {
      /** 处理对账异常订单 */
      post: (body: { reportId: string; orderId: string; action: "confirm_paid" | "mark_cancelled" | "ignore"; remark?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    batchGenerate: {
      /** 批量生成指定日期范围的对账报告 */
      post: (body: { startDate: string; endDate: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  invoice: {
    apply: {
      /** 申请开具发票 */
      post: (body: { invoiceType: "personal" | "company" | "vat_special"; title: string; taxNumber?: string; companyAddress?: string; companyPhone?: string; bankName?: string; bankAccount?: string; email: string; receiverName?: string; receiverPhone?: string; receiverAddress?: string; orderIds?: string[]; subjectUserId?: string; remark?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 查询发票申请列表 */
      post: (body?: { page?: number; pageSize?: number; status?: string; invoiceNo?: string; userId?: string; startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询发票详情 */
      post: (body: { invoiceNo: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    review: {
      /** 审核发票申请（通过/拒绝） */
      post: (body: { invoiceNo: string; action: "approve" | "reject"; remark?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    issue: {
      /** 标记发票已开具 */
      post: (body: { invoiceNo: string; invoiceCode?: string; invoiceNumber?: string; invoiceUrl?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 获取发票统计数据 */
      post: (body?: { startDate?: string; endDate?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    cancel: {
      /** 取消发票申请（仅待审核状态可取消） */
      post: (body: { invoiceNo: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  agreement: {
    create: {
      /** 创建支付宝签约代扣授权 */
      post: (body: { periodType: "DAY" | "MONTH" | "YEAR"; period: number; singleAmount: number; totalAmount?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    query: {
      /** 查询签约状态 */
      post: (body?: { externalAgreementNo?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    my: {
      /** 获取当前用户的签约信息 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    unsign: {
      /** 解除签约授权 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    history: {
      /** 查询签约历史记录 */
      post: (body?: { page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    deductLogs: {
      /** 查询代扣扣款记录 */
      post: (body?: { page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    signNotify: {
      /** 支付宝签约异步通知回调 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  internal: {
    rewards: {
      grant: {
        /** 供 auth-server 等内部服务按场景发放积分奖励 */
        post: (body: { appId: string; scene: string; userId: string; referrerId?: string; inviteCodeId?: string; eventData?: Record<string, unknown> }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    usage: {
      preview: {
        /** 供内部服务预估通用计费用量，不写入记录、不扣积分 */
        post: (body: { appId: string; userId: string; businessLineKey: string; serviceKey: string; priceListId: string; amount: number; freeQuotaOverride?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      previewBatch: {
        /** 供内部服务批量预估通用计费用量，不写入记录、不扣积分 */
        post: (body: { appId: string; items: { key: string; userId: string; businessLineKey: string; serviceKey: string; priceListId?: string; amount: number; freeQuotaOverride?: number }[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      report: {
        /** 供内部服务上报通用计费用量并扣积分 */
        post: (body: { appId: string; userId: string; businessLineKey: string; serviceKey: string; priceListId?: string; amount: number; metadata?: Record<string, unknown>; idempotencyKey?: string; resourceId?: string; usageKind?: "event" | "continuous_settlement"; periodStart?: string; periodEnd?: string; freeQuotaOverride?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      'last-charged-period-ends': {
        /** 按 resourceId 批量查询已成功结算的最大 periodEnd */
        post: (body: { appId: string; serviceKey: string; resourceIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      reversal: {
        /** 供内部服务冲正已上报的服务用量并退还积分 */
        post: (body: { appId: string; userId: string; idempotencyKey: string; reason?: string; reversalIdempotencyKey?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'preview-meter-charge': {
        /** 供 ai-server 等根据价目表与 meter 用量计算积分 */
        post: (body: { appId: string; businessLineKey: string; serviceKey: string; priceListId?: string; meterUsage: Record<string, number>; meterMatchContext?: Record<string, Record<string, string>>; meterTierMatchUsage?: Record<string, number>; dependencySubjects?: Record<string, { subjectType: "model-profile"; subjectKey: string }>; exchangeRate?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      'record-ai': {
        /** 供 ai-server 传入 meter 用量，由计费引擎算价并扣积分 */
        post: (body: { appId: string; userId: string; businessLineKey: string; idempotencyKey: string; serviceKey: string; priceListId?: string; resourceId?: string; subjectKey: string; sourceService?: string; sourceType?: string; sourceId?: string; labels?: Record<string, string>; quantity: number; unit: string; meterUsage: Record<string, number>; meterMatchContext?: Record<string, Record<string, string>>; meterTierMatchUsage?: Record<string, number>; dependencySubjects?: Record<string, { subjectType: "model-profile"; subjectKey: string }>; exchangeRate?: number; snapshot?: { priceListId?: string; priceListIds?: string[]; usage?: Record<string, number>; cost?: Record<string, unknown> } }, config?: RequestConfig) => RequestBuilder<any>
      }
      find: {
        /** 供 ai-server 等内部服务查询 billingUsageRecord */
        post: (body: { appId: string; userId?: string; serviceGroup?: "ai" | "platform" | "storage"; serviceGroups?: ("ai" | "platform" | "storage")[]; resourceId?: string; serviceKey?: string; model?: string; subjectKeys?: string[]; id?: string; requestId?: string; startTime?: string; endTime?: string; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      'stats-ai': {
        /** 供 ai-server 查询 AI 用量聚合统计 */
        post: (body: { appId: string; userId?: string; subjectKeys?: string[]; startTime?: string; endTime?: string; timezone?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'by-resource': {
        /** 按 resourceId 联合查询用量与积分流水 */
        post: (body: { appId: string; resourceId: string; serviceKey?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    billing: {
      'settlement-config': {
        /** 按 app + service 返回 meter 结算周期与价目表 */
        post: (body: { appId: string; businessLineKey: string; serviceKey: string; priceListId?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    pricing: {
      'resolve-model': {
        /** 供 ai-server 运行时读取模型定价 */
        post: (body: { appId: string; supplierId: string; profileId: string; productLine?: string; billingPlan?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'resolve-dependency-config': {
        /** 供组合服务扣费前解析自身 dependencyMeterRefs 配置价目表 */
        post: (body: { appId: string; businessLineKey: string; serviceKey: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'sync-model': {
        post: (body: { appId: string; operatorId: string; supplierId: string; profileId: string; profileName?: string; productLine: string; currency: "CNY" | "USD"; plans: unknown[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      'delete-model': {
        post: (body: { appId: string; supplierId: string; profileId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'load-model-plans': {
        post: (body: { appId: string; supplierId: string; profileId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'list-model-pricing-map': {
        post: (body: { appId: string; subjectKeys?: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    billingCatalog: {
      list: {
        /** 服务 + 价目表 operation 列表（供 ai-server 等内部服务） */
        post: (body: { appId: string; billingProductLineKey?: "ai" | "storage" | "platform"; group?: "ai" | "storage" | "platform" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    points: {
      account: {
        /** 供 ai-server 等服务间查询用户积分余额 */
        post: (body: { appId: string; userId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      'by-request-ids': {
        /** 供 ai-server 溯源：通过 requestId 列表查询 pointsHistory */
        post: (body: { appId: string; requestIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    queue: {
      billing: {
        'recharge-expire': {
          /** 关闭超时未支付的积分充值订单 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'recharge-poll': {
          /** 查询支付宝充值订单状态并完成积分发放 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string; orderId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'subscription-invoice-poll': {
          /** 查询订阅账单支付状态并处理支付成功/过期 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string; invoiceId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'subscription-tick': {
          /** 续费提醒、订阅到期、免费体验到期与期末取消 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'entitlement-sync': {
          /** 补偿订阅权益发放/清理失败记录 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'refund-poll': {
          /** 查询支付宝退款状态并处理退款完成 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'reconciliation-daily': {
          /** 按业务日生成对账报告 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'scheduled-scan': {
          /** 供 queue-server 平台调度触发，按 queueServiceKey 扫描全部相关租户 */
          post: (body: { queueServiceKey: string; scheduledAt?: string; source?: string }, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  webhooks: {
    events: {
      /** 获取所有可用的 Webhook 事件类型 */
      get: (config?: RequestConfig) => RequestBuilder<any>
      ':id': {
        /** 获取指定分类的 Webhook 事件 */
        get: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
    categories: {
      /** 获取所有 Webhook 事件分类 */
      get: (config?: RequestConfig) => RequestBuilder<any>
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
