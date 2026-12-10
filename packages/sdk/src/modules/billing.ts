import type { RequestConfig } from '@vafast/api-client'
import type { OnesApiClients } from '../core/apiClients'

export type BillingInterval = 'day' | 'week' | 'month' | 'year'
export type BillingIntervalKey = `${BillingInterval}:${number}`
export type BillingQuotaPeriod = 'day' | 'week' | 'month' | 'year' | 'lifetime'

export interface BillingProductFeature {
  key: string
  name: string
  description?: string
  type: 'boolean' | 'quota' | 'unlimited'
  value?: boolean | number
  highlight?: boolean
  quotaPeriod?: BillingQuotaPeriod
}

export interface BillingPrice {
  id: string
  type: 'free' | 'one_time' | 'recurring'
  currency: string
  unitAmount: number
  interval?: BillingInterval
  intervalCount?: number
  bonusPoints?: number
  claimLimit?: number
  metadata?: Record<string, unknown>
  features?: BillingProductFeature[]
}

export interface BillingProduct {
  id: string
  name: string
  description?: string
  metadata?: Record<string, unknown>
  displayOrder?: number
  prices: BillingPrice[]
}

export interface BillingPlan extends BillingProduct {
  features: BillingProductFeature[]
  selectedPrice: BillingPrice
}

export interface BillingSubscription {
  id: string
  productId: string
  productName: string
  priceId?: string
  interval?: string
  intervalCount?: number
  unitAmount?: number
  currency?: string
  status: string
  currentPeriodStart?: string
  currentPeriodEnd: string | null
  cancelAtPeriodEnd: boolean
  pendingChange?: {
    type: string
    productId: string
    productName?: string
    priceId: string
    priceNickname?: string
    interval?: string
    intervalCount?: number
    unitAmount?: number
    currency?: string
    requestedAt?: string | null
    effectiveAt?: string | null
  } | null
  trialStart?: string | null
  trialEnd: string | null
  canceledAt?: string | null
  endedAt?: string | null
  createAt?: string
}

export interface BillingTrial {
  id: string
  productId: string
  productName?: string
  priceId?: string
  status: string
  startAt?: string | null
  endAt?: string | null
}

export interface BillingIntervalTab {
  value: BillingIntervalKey
  label: string
  badge?: string
}

export interface BillingFeatureItem {
  title: string
  description: string
  highlight: boolean
}

export interface BillingFeatureGroup {
  title: string
  items: BillingFeatureItem[]
}

interface BillingPriceGroup {
  key: BillingIntervalKey
  interval: BillingInterval
  intervalCount: number
}

const INTERVAL_ORDER: Record<BillingInterval, number> = {
  day: 1,
  week: 2,
  month: 3,
  year: 4,
}

/** Convert minor currency units (e.g. fen / cents) into whole currency units. */
export function formatMinorAmount(amount?: number): number {
  if (amount === undefined) return 0
  return Math.floor(amount / 100)
}

export function getBillingIntervalLabel(interval?: string, intervalCount = 1): string {
  const prefix = intervalCount > 1 ? `每 ${intervalCount} ` : '按'
  switch (interval) {
    case 'month':
      return `${prefix}月订阅`
    case 'year':
      return `${prefix}年订阅`
    case 'day':
      return `${prefix}天订阅`
    case 'week':
      return `${prefix}周订阅`
    default:
      return ''
  }
}

export function getBillingCycleLabel(price?: Pick<BillingPrice, 'type' | 'interval' | 'intervalCount'>): string {
  if (!price || price.type === 'free') return ''
  const count = price.intervalCount && price.intervalCount > 1 ? `${price.intervalCount} ` : ''
  switch (price.interval) {
    case 'month':
      return `/ ${count}月`
    case 'year':
      return `/ ${count}年`
    case 'day':
      return `/ ${count}天`
    case 'week':
      return `/ ${count}周`
    default:
      return ''
  }
}

export function getQuotaPeriodLabel(period?: BillingQuotaPeriod): string {
  switch (period) {
    case 'day':
      return '每天'
    case 'week':
      return '每周'
    case 'month':
      return '每月'
    case 'year':
      return '每年'
    case 'lifetime':
      return '不重置'
    default:
      return ''
  }
}

export function getFeatureTitle(feature: BillingProductFeature): string {
  if (feature.type === 'quota' && feature.value !== undefined) {
    const periodLabel = getQuotaPeriodLabel(feature.quotaPeriod)
    const suffix = periodLabel ? ` / ${periodLabel}` : ''
    return `${feature.name}: ${feature.value === -1 ? '无限' : feature.value}${suffix}`
  }
  if (feature.type === 'unlimited') {
    const periodLabel = getQuotaPeriodLabel(feature.quotaPeriod)
    return periodLabel ? `${feature.name}: 不限 / ${periodLabel}` : `${feature.name}不限`
  }
  if (feature.type === 'boolean' && feature.value === false) {
    return `${feature.name}（不支持）`
  }
  return feature.name
}

export function getFeatureGroups(features: BillingProductFeature[]): BillingFeatureGroup[] {
  const quotaItems = features
    .filter(feature => feature.type === 'quota' || feature.type === 'unlimited')
    .map(feature => ({
      title: getFeatureTitle(feature),
      description: feature.description || '',
      highlight: feature.highlight === true,
    }))
  const capabilityItems = features
    .filter(feature => feature.type === 'boolean' && feature.value !== false)
    .map(feature => ({
      title: feature.name,
      description: feature.description || '',
      highlight: feature.highlight === true,
    }))

  const groups: BillingFeatureGroup[] = []
  if (capabilityItems.length > 0) {
    groups.push({ title: '功能特性', items: capabilityItems })
  }
  if (quotaItems.length > 0) {
    groups.push({ title: '用量配额', items: quotaItems })
  }
  return groups
}

function getPriceGroup(price: BillingPrice): BillingPriceGroup | null {
  if (price.type !== 'recurring' || !price.interval) return null
  const intervalCount = price.intervalCount ?? 1
  return {
    key: `${price.interval}:${intervalCount}`,
    interval: price.interval,
    intervalCount,
  }
}

function getPriceDiscountAmount(price: BillingPrice): number {
  const original = price.metadata?.originalPrice
  if (typeof original !== 'number' || original <= price.unitAmount) return 0
  return original - price.unitAmount
}

/** Collect and sort distinct recurring billing interval tabs across products. */
export function groupBillingIntervals(products: BillingProduct[]): BillingIntervalTab[] {
  const groups = new Map<BillingIntervalKey, BillingPriceGroup>()
  for (const product of products) {
    for (const price of product.prices) {
      const group = getPriceGroup(price)
      if (group) {
        groups.set(group.key, group)
      }
    }
  }

  return [...groups.values()]
    .sort((a, b) => INTERVAL_ORDER[a.interval] - INTERVAL_ORDER[b.interval] || a.intervalCount - b.intervalCount)
    .map((group) => {
      let maxDiscountAmount = 0
      for (const product of products) {
        for (const price of product.prices) {
          if (getPriceGroup(price)?.key === group.key) {
            maxDiscountAmount = Math.max(maxDiscountAmount, getPriceDiscountAmount(price))
          }
        }
      }
      return {
        value: group.key,
        label: getBillingIntervalLabel(group.interval, group.intervalCount),
        badge: maxDiscountAmount > 0 ? `最高优惠 ¥${formatMinorAmount(maxDiscountAmount)}` : undefined,
      }
    })
}

/** Resolve each product's active `BillingPlan` for a selected recurring interval key. */
export function selectPlansForInterval(
  products: BillingProduct[],
  intervalKey: BillingInterval | BillingIntervalKey,
): BillingPlan[] {
  const normalizedKey: BillingIntervalKey = intervalKey.includes(':')
    ? (intervalKey as BillingIntervalKey)
    : `${intervalKey}:1` as BillingIntervalKey

  const plans: BillingPlan[] = []
  for (const product of products) {
    const selectedRecurring = product.prices.find(
      price => getPriceGroup(price)?.key === normalizedKey,
    )
    const freePrice = product.prices.find(price => price.type === 'free')
    const selectedPrice = selectedRecurring ?? (
      freePrice && product.prices.every(price => price.type === 'free') ? freePrice : undefined
    )
    if (selectedPrice) {
      plans.push({
        ...product,
        features: selectedPrice.features ?? [],
        selectedPrice,
      })
    }
  }
  return plans
}

function extractPaymentUrl(data: unknown): string | null {
  if (!data || typeof data !== 'object') return null
  const record = data as Record<string, unknown>
  for (const key of ['paymentUrl', 'checkoutUrl', 'alipayUrl']) {
    const value = record[key]
    if (typeof value === 'string' && value.trim()) {
      return value
    }
  }
  return null
}

/**
 * Framework-agnostic billing catalog, subscription summary, and checkout module.
 */
export function createBillingModule(api: OnesApiClients) {
  async function getProductOptions(requestConfig?: RequestConfig) {
    const { data, error } = await api.billing.products.options.post(requestConfig)
    return {
      data: Array.isArray(data) ? (data as BillingProduct[]) : ([] as BillingProduct[]),
      error,
    }
  }

  async function getSubscriptionSummary(requestConfig?: RequestConfig) {
    const { data, error } = await api.billing.subscriptions.summary.post(requestConfig)
    if (error || !data || typeof data !== 'object') {
      return {
        subscription: null as BillingSubscription | null,
        trial: null as BillingTrial | null,
        raw: data,
        error,
      }
    }

    const snap = data as {
      product?: { id: string; name: string } | null
      price?: {
        id: string
        interval?: string | null
        intervalCount?: number | null
        unitAmount?: number | null
        currency?: string | null
      } | null
      entitlement?: {
        sourceId: string
        status: string
        startAt: string | null
        endAt: string | null
        acquiredBy: string
        cancelAtPeriodEnd?: boolean
        pendingChange?: BillingSubscription['pendingChange']
      } | null
    }

    if (!snap.entitlement || !snap.product) {
      return {
        subscription: null as BillingSubscription | null,
        trial: null as BillingTrial | null,
        raw: data,
        error: null,
      }
    }

    if (snap.entitlement.acquiredBy === 'subscribe' && snap.price) {
      const subscription: BillingSubscription = {
        id: snap.entitlement.sourceId,
        productId: snap.product.id,
        productName: snap.product.name,
        priceId: snap.price.id,
        interval: snap.price.interval || undefined,
        intervalCount: snap.price.intervalCount || undefined,
        unitAmount: snap.price.unitAmount || undefined,
        currency: snap.price.currency || undefined,
        status: snap.entitlement.status,
        currentPeriodStart: snap.entitlement.startAt || undefined,
        currentPeriodEnd: snap.entitlement.endAt,
        cancelAtPeriodEnd: Boolean(snap.entitlement.cancelAtPeriodEnd),
        pendingChange: snap.entitlement.pendingChange || null,
        trialEnd: null,
      }
      return {
        subscription,
        trial: null as BillingTrial | null,
        raw: data,
        error: null,
      }
    }

    const trial: BillingTrial = {
      id: snap.entitlement.sourceId,
      productId: snap.product.id,
      productName: snap.product.name,
      priceId: snap.price?.id,
      status: snap.entitlement.status,
      startAt: snap.entitlement.startAt,
      endAt: snap.entitlement.endAt,
    }
    return {
      subscription: null as BillingSubscription | null,
      trial,
      raw: data,
      error: null,
    }
  }

  async function checkoutSubscription(
    input: {
      priceId: string
      currentSubscriptionId?: string | null
      proration?: boolean
    },
    requestConfig?: RequestConfig,
  ) {
    const response = input.currentSubscriptionId
      ? await api.billing.subscriptions.change.post(
          {
            subscriptionId: input.currentSubscriptionId,
            newPriceId: input.priceId,
            proration: input.proration ?? true,
          },
          requestConfig,
        )
      : await api.billing.subscriptions.create.post(
          {
            priceId: input.priceId,
          },
          requestConfig,
        )

    const paymentUrl = extractPaymentUrl(response.data)
    const message = response.data && typeof response.data === 'object' && 'message' in response.data && typeof response.data.message === 'string'
      ? response.data.message
      : null

    return {
      ...response,
      paymentUrl,
      message,
    }
  }

  return {
    getProductOptions,
    getSubscriptionSummary,
    checkoutSubscription,
  }
}

export type OnesBillingModule = ReturnType<typeof createBillingModule>
