/**
 * 自动生成的 API 类型定义
 * 生成时间: 2026-08-24T11:34:43.559Z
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
    live: {
      get: { return: any }
    }
    ready: {
      get: { return: any }
    }
  }
  'api-spec': {
    get: { return: any }
  }
  internal: {
    stats: {
      get: { return: any }
    }
    corsAllowedOrigins: {
      /** 供微服务拉取应用配置的 CORS Origin 白名单（需 API Key 认证） */
      get: { return: any }
    }
    apps: {
      allowedOrigins: {
        /** 供微服务按 appId 获取 appClients.allowedOrigins 并集（需 API Key 认证） */
        post: {
      body: { appId: string }
      return: any
    }
      }
    }
    users: {
      list: {
        /** 供微服务按 appId 分页查询用户列表（需 API Key 认证） */
        post: {
      body: { appId: string; page?: number; pageSize?: number; status?: string }
      return: any
    }
      }
    }
  }
  apiKeys: {
    verify: {
      /** 验证 API Key 有效性 */
      post: {
      body: { apiKeyId: string; secretKey: string }
      return: any
    }
    }
    create: {
      /** 创建新的 API Key */
      post: {
      body: { name: string; description?: string; expiration: "permanent" | "1h" | "1d" | "7d" | "30d" | "90d" | "180d" | "1y"; permissions?: string[] }
      return: any
    }
    }
    update: {
      /** 更新 API Key 信息 */
      post: {
      body: { id: string; name: string; expiration: "permanent" | "1h" | "1d" | "7d" | "30d" | "90d" | "180d" | "1y" }
      return: any
    }
    }
    delete: {
      /** 删除 API Key */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询 API Key 列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; name?: string; expiration?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询 API Key 详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    updateStatus: {
      /** 启用或禁用 API Key */
      post: {
      body: { apiKeyId: string; status: "active" | "disabled" }
      return: any
    }
    }
    regenerate: {
      /** 密钥轮换，生成新的 Secret Key */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  verifyJwt: {
    /** 供其他服务验证用户 JWT 并获取用户信息 */
    post: {
      body: { token: string; appId?: string }
      return: any
    }
  }
  verifyApiKey: {
    /** 供其他服务验证 API Key 并获取关联用户信息 */
    post: {
      body: { apiKeyId: string; secretKey: string }
      return: any
    }
  }
  users: {
    batch: {
      /** 供其他服务和外部应用批量查询用户基本信息（需要 API Key 认证） */
      post: {
      body: { userIds: string[]; appId?: string }
      return: any
    }
    }
    subscription: {
      /** 供 billing-server 对齐用户订阅权益与可托管套餐角色（需要 API Key 认证） */
      post: {
      body: { userId: string; appId: string; subscriptionId?: string | null; subscriptionStatus?: string | null; entitlements?: Record<string, unknown>; grantRoleId: string | null; managedRoleIds: string[] }
      return: any
    }
    }
    search: {
      /** 供其他服务和外部应用按昵称/邮箱/手机号搜索用户（需要 API Key 认证） */
      post: {
      body: { appId: string; keyword: string; limit?: number }
      return: any
    }
    }
    stats: {
      /** 供其他服务获取用户数量统计 */
      post: {
      body: { appId?: string; appIds?: string[]; startTime?: string; endTime?: string }
      return: any
    }
      byApps: {
        /** 供其他服务按 appId 批量获取用户数量 */
        post: {
      body: { appIds: string[]; startTime?: string; endTime?: string }
      return: any
    }
      }
    }
    trend: {
      /** 供 analytics 服务和外部应用获取用户增长趋势（需要 API Key 认证） */
      post: {
      body: { appId: string; startTime: string; endTime: string; granularity: "hour" | "day" | "month" }
      return: any
    }
    }
    organizations: {
      /** 供 ones-server 和外部应用更新用户的组织列表（需要 API Key 认证） */
      post: {
      body: { userId: string; action: "add" | "remove"; organizationId: string }
      return: any
    }
    }
    delete: {
      /** 管理员删除用户账号 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 管理员更新用户信息 */
      post: {
      body: { id: string; roleId: string; status: "normal" | "forbidden" | "pending" }
      return: any
    }
      phone: {
        /** 管理员更新用户手机号 */
        post: {
      body: { id: string; phone: string }
      return: any
    }
      }
      myPhone: {
        /** 用户通过短信验证码更改自己的手机号 */
        post: {
      body: { phone: string; code: string }
      return: any
    }
      }
      myEmail: {
        /** 用户通过新邮箱验证码更改自己的邮箱（不修改密码） */
        post: {
      body: { email: string; userToken: string; emailVerifyId: string }
      return: any
    }
      }
      status: {
        /** 管理员更新用户启用状态 */
        post: {
      body: { id: string; status: "normal" | "forbidden" }
      return: any
    }
      }
      baseInfo: {
        /** 管理员更新用户基本信息 */
        post: {
      body: { id: string; avatar?: string; nickname?: string; description?: string; roleId?: string }
      return: any
    }
      }
      password: {
        /** 用户更新自己的密码 */
        post: {
      body: { password: string; oldPassword?: string }
      return: any
    }
      }
    }
    deleteAccount: {
      /** 用户主动注销自己的账号 */
      post: {
      body: { method?: "email" | "phone"; password?: string; userToken?: string; emailVerifyId?: string; phone?: string; code?: string; confirmText: string }
      return: any
    }
    }
    unbind: {
      oauth: {
        /** 用户解绑自己的第三方 OAuth 账号 */
        post: {
      body: { provider: "github" | "google" | "microsoft" | "wechat" }
      return: any
    }
      }
    }
    profile: {
      /** 用户更新自己的个人资料 */
      post: { return: any }
    }
    me: {
      /** 获取当前登录用户的信息 */
      get: { return: any }
    }
    find: {
      /** 分页查询用户列表 */
      post: {
      body: { current: number; pageSize: number; where: { keyword?: string; id?: string; email?: string; phone?: string; status?: "normal" | "pending" | "forbidden" | "deleted" } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询用户详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    getUsers: {
      /** 根据 ID 列表批量获取用户 */
      post: {
      body: { userIds: string[] }
      return: any
    }
    }
    'with-points': {
      /** 查询用户详情含积分信息 */
      post: {
      body: { userId: string; appId: string }
      return: any
    }
    }
    'referral-tree': {
      /** 查询用户推荐关系树 */
      post: {
      body: { userId: string; appId: string; depth?: number }
      return: any
    }
    }
    'activity-analysis': {
      /** 分析用户活跃度 */
      post: {
      body: { userId: string; appId: string; days?: number }
      return: any
    }
    }
    'batch-stats': {
      /** 批量获取用户统计数据 */
      post: {
      body: { userIds: string[]; appId: string }
      return: any
    }
    }
    export: {
      points: {
        /** 导出用户积分报告 */
        post: {
      body: { appId: string; startDate?: string; endDate?: string; format?: "json" | "csv" }
      return: any
    }
      }
      activity: {
        /** 导出用户活跃度报告 */
        post: {
      body: { appId: string; days?: number; format?: "json" | "csv" }
      return: any
    }
      }
      referral: {
        /** 导出用户推荐关系报告 */
        post: {
      body: { appId: string; format?: "json" | "csv" }
      return: any
    }
      }
    }
    sync: {
      /** 获取待同步的用户数据 */
      post: {
      body: { lastSyncTime?: string; limit?: number; appId?: string }
      return: any
    }
    }
    events: {
      /** 获取用户数据变更事件 */
      post: {
      body: { since: string; appId?: string }
      return: any
    }
    }
    batchByIds: {
      /** 根据 ID 列表批量查询用户（需要 app-id） */
      post: {
      body: { userIds: string[]; appId?: string }
      return: any
    }
    }
    statistics: {
      /** 获取用户整体统计数据 */
      post: {
      body: { appId?: string }
      return: any
    }
    }
  }
  apps: {
    verify: {
      /** 供其他服务和外部应用验证应用 ID 是否有效（需要 API Key 认证） */
      post: {
      body: { appId: string }
      return: any
    }
    }
    authPageInfo: {
      /** 获取应用认证页面配置信息（必须指定 clientKey） */
      post: {
      body: { clientKey: "web" | "desktop" | "ios" | "android" | "mini_program" }
      return: any
    }
    }
    create: {
      /** 创建新应用 */
      post: {
      body: { name: string; applicationLogo: string; description: string; homePageUrl?: string; authorizationCallback?: string; extensions?: Record<string, string> }
      return: any
    }
    }
    delete: {
      /** 删除应用 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新应用信息 */
      post: {
      body: { id: string; name?: string; homePageUrl?: string; authorizationCallback?: string; applicationLogo: string; description: string; defaultRoleId?: string }
      return: any
    }
      defaultRoleId: {
        /** 更新新用户注册后的默认角色 */
        post: {
      body: { defaultRoleId: string }
      return: any
    }
      }
      noAccessRoleId: {
        /** 更新试用结束或无有效套餐时回退的角色 */
        post: {
      body: { noAccessRoleId: string }
      return: any
    }
      }
      socialLink: {
        /** 更新单个页脚社交平台配置 */
        post: {
      body: { key: string; enabled: boolean; url?: string; emailSource?: "organization" | "custom" }
      return: any
    }
      }
      filing: {
        /** 覆盖或继承组织备案，或更新应用自定义备案 */
        post: {
      body: { key: string; enabled: boolean; label?: string; value?: string; href?: string; inherit?: boolean }
      return: any
    }
      }
      emailConfig: {
        /** 更新应用邮件发送配置 */
        post: {
      body: { supportEmail?: string; senderDisplayName?: string; testEmail?: string; testPhone?: string }
      return: any
    }
      }
      brand: {
        /** 更新应用品牌展示配置 */
        post: {
      body: { theme: "dark" | "light"; logo: string; favicon: string; backgroundType: "color" | "image"; backgroundImage: string; backgroundColor: string }
      return: any
    }
      }
      passwordAuth: {
        /** 更新密码认证相关配置 */
        post: {
      body: { rejectBreachedPasswords: boolean }
      return: any
    }
      }
      sessionsAuth: {
        /** 更新登录会话相关配置 */
        post: {
      body: { maximumSessionLength: number; accessTokenDuration: number; maximumSessionLengthUnit: string; accessTokenDurationUnit: string }
      return: any
    }
      }
      authEndpointRatePolicy: {
        /** 更新登录、注册、重置密码与 OAuth 的 IP 限流配置 */
        post: {
      body: { login: { maxSends: number; windowSeconds: number }; register: { maxSends: number; windowSeconds: number }; resetPassword: { maxSends: number; windowSeconds: number }; oauth: { maxSends: number; windowSeconds: number } }
      return: any
    }
      }
      verifyCodeRatePolicy: {
        /** 更新邮箱/短信验证码发送限流配置 */
        post: {
      body: { minIntervalSeconds: number; shortWindowSeconds: number; shortMaxSends: number; dailyWindowSeconds: number; dailyMaxSends: number; uxCooldownSeconds: number; ipWindowSeconds: number; ipMaxSends: number }
      return: any
    }
      }
      signUpAuth: {
        /** 更新用户注册相关配置 */
        post: {
      body: { enabled: boolean }
      return: any
    }
      }
      inviteAccess: {
        /** 切换开发 / 企业内测 / 邀请内测 / 上线运营 */
        post: {
      body: { mode: "development" | "enterprise" | "invite" | "public" }
      return: any
    }
      }
      authMethods: {
        /** 配置登录、注册、无密码等认证入口展示与可用性 */
        post: {
      body: { login: { emailPassword: boolean; phonePassword: boolean; phoneCode: boolean; emailCode: boolean; passkey: boolean }; signUp: { email: boolean; phone: boolean } }
      return: any
    }
      }
      singleSignOn: {
        /** 更新单点登录 (SSO) 配置 */
        post: {
      body: { enabled: boolean }
      return: any
    }
      }
      oauth: {
        /** 更新第三方 OAuth 登录配置 */
        post: {
      body: { type: "google" | "microsoft" | "github" | "wechat"; enabled: boolean }
      return: any
    }
      }
      corsOrigins: {
        /** 已迁移至 /appClients/update，按 Client 配置 allowedOrigins */
        post: {
      body: { allowedOrigins: string[] }
      return: any
    }
      }
      aboutUs: {
        personalInformationCollectionList: {
          /** 更新个人信息收集清单配置 */
          post: {
      body: { value: { type: "doc"; content: unknown[] } }
      return: any
    }
        }
        thirdPartyInformationSharingList: {
          /** 更新第三方信息共享清单配置 */
          post: {
      body: { value: { type: "doc"; content: unknown[] } }
      return: any
    }
        }
        userServiceAgreement: {
          /** 更新用户服务协议配置 */
          post: {
      body: { value: { type: "doc"; content: unknown[] } }
      return: any
    }
        }
        privacyPolicy: {
          /** 更新隐私政策配置 */
          post: {
      body: { value: { type: "doc"; content: unknown[] } }
      return: any
    }
        }
        childrenPersonalInformationProtectionRules: {
          /** 更新儿童个人信息保护规则配置 */
          post: {
      body: { value: { type: "doc"; content: unknown[] } }
      return: any
    }
        }
        complaintReportingRules: {
          /** 更新投诉举报处理规则配置 */
          post: {
      body: { value: { type: "doc"; content: unknown[] } }
      return: any
    }
        }
      }
    }
    find: {
      /** 分页查询应用列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; keyword?: string; name?: string; homePageUrl?: string; extensions?: Record<string, string> } }
      return: any
    }
    }
    findAll: {
      /** 查询用户所有应用 */
      post: {
      body: { where: { id?: string; name?: string; homePageUrl?: string; extensions?: Record<string, string> } }
      return: any
    }
    }
    findOne: {
      /** 查询 app-id header 对应的应用详情 */
      post: { return: any }
    }
    findByIds: {
      /** 根据 ID 列表批量查询应用 */
      post: {
      body: { ids: string[] }
      return: any
    }
    }
    newUserDefaultsSettingsInfo: {
      /** 获取注册身份、无权益角色与积分奖励展示信息 */
      post: { return: any }
    }
    brandSettingsInfo: {
      /** 获取邮件与短信品牌设置信息 */
      post: { return: any }
    }
    socialLinksInfo: {
      /** 获取页脚社交平台配置卡片信息 */
      post: { return: any }
    }
    filingsInfo: {
      /** 获取页脚备案号：组织继承 + 应用覆盖 */
      post: { return: any }
    }
    createCustomFiling: {
      /** 新增仅本应用展示的自定义备案或证照 */
      post: {
      body: { label: string; value: string; enabled: boolean; href?: string }
      return: any
    }
    }
    removeFiling: {
      /** 删除应用级自定义备案；常用项请改用继承组织 */
      post: {
      body: { key: string }
      return: any
    }
    }
    securitySettingsInfo: {
      /** 获取域名白名单与会话策略展示信息 */
      post: { return: any }
    }
    brandSettings: {
      sendTestEmail: {
        /** 向指定邮箱发送一封测试验证码邮件 */
        post: {
      body: { email: string }
      return: any
    }
      }
      sendTestSms: {
        /** 向指定手机号发送一条测试验证码短信 */
        post: {
      body: { phone: string }
      return: any
    }
      }
    }
    emailConfigInfo: {
      /** 获取应用邮件配置信息 */
      post: { return: any }
    }
    authMethods: {
      impact: {
        /** 统计配置变更后将无法登录的用户数量 */
        post: {
      body: { login: { emailPassword: boolean; phonePassword: boolean; phoneCode: boolean; emailCode: boolean; passkey: boolean }; signUp: { email: boolean; phone: boolean } }
      return: any
    }
      }
    }
  }
  orgs: {
    create: {
      /** 供 ones-server 和外部应用创建组织（需要 API Key 认证） */
      post: {
      body: { name: string; domain: string; email: string; creatorId: string }
      return: any
    }
    }
    delete: {
      /** 供 ones-server 和外部应用删除组织（需要 API Key 认证） */
      post: {
      body: { id: string; operatorId: string }
      return: any
    }
    }
    update: {
      /** 供 ones-server 和外部应用更新组织信息（需要 API Key 认证） */
      post: {
      body: { id: string; name: string; domain: string; email: string; operatorId: string }
      return: any
    }
    }
    find: {
      /** 供 ones-server 和外部应用分页查询组织列表（需要 API Key 认证） */
      post: {
      body: { userId: string; current: number; pageSize: number; where?: { name?: string; domain?: string; email?: string } }
      return: any
    }
    }
    findAll: {
      /** 供 ones-server 和外部应用获取用户的所有组织（需要 API Key 认证） */
      post: {
      body: { userId: string }
      return: any
    }
    }
    findOne: {
      /** 供 ones-server 和外部应用获取组织详情（需要 API Key 认证） */
      post: {
      body: { id: string }
      return: any
    }
    }
    addMember: {
      /** 供 ones-server 和外部应用添加组织成员（需要 API Key 认证） */
      post: {
      body: { organizationId: string; userId: string; role?: "admin" | "member"; operatorId: string }
      return: any
    }
    }
    removeMember: {
      /** 供 ones-server 和外部应用移除组织成员（需要 API Key 认证） */
      post: {
      body: { organizationId: string; userId: string; operatorId: string }
      return: any
    }
    }
    updateMemberRole: {
      /** 供 ones-server 和外部应用更新组织成员角色（需要 API Key 认证） */
      post: {
      body: { organizationId: string; userId: string; role: "admin" | "member"; operatorId: string }
      return: any
    }
    }
    getMembers: {
      /** 供 ones-server 和外部应用获取组织成员列表（需要 API Key 认证） */
      post: {
      body: { organizationId: string; userId: string }
      return: any
    }
    }
    addApp: {
      /** 供 ones-server 和外部应用将应用关联到组织（需要 API Key 认证） */
      post: {
      body: { organizationId: string; appId: string; operatorId: string }
      return: any
    }
    }
    hasApps: {
      /** 供 ones-server 和外部应用检查组织下是否有关联的应用（需要 API Key 认证） */
      post: {
      body: { organizationId: string }
      return: any
    }
    }
    findByApp: {
      /** 供 ones-server 和外部应用根据应用ID查找所属组织（需要 API Key 认证） */
      post: {
      body: { appId: string }
      return: any
    }
    }
  }
  permission: {
    check: {
      /** 检查用户是否有指定权限 */
      post: {
      body: { userId: string; roleId: string; appId: string; permission: string }
      return: any
    }
    }
    checkAny: {
      /** 检查用户是否有任一指定权限 */
      post: {
      body: { userId: string; roleId: string; appId: string; permissions: string[] }
      return: any
    }
    }
    checkAll: {
      /** 检查用户是否有所有指定权限 */
      post: {
      body: { userId: string; roleId: string; appId: string; permissions: string[] }
      return: any
    }
    }
    getUserPermissions: {
      /** 获取用户的所有权限列表 */
      post: {
      body: { userId: string; roleId: string; appId: string }
      return: any
    }
    }
    checkOrgAdmin: {
      /** 检查用户是否是 app 所属组织的管理员（创建者或管理员） */
      post: {
      body: { userId: string; appId: string }
      return: any
    }
    }
    getOrgRole: {
      /** 获取用户在 app 所属组织中的角色信息 */
      post: {
      body: { userId: string; appId: string }
      return: any
    }
    }
    checkServiceAccess: {
      /** 供业务服务校验用户是否已开通该应用 */
      post: {
      body: { userId: string; appId: string }
      return: any
    }
    }
  }
  oauth: {
    github: {
      login: {
        /** 跳转到 GitHub 授权登录 */
        get: {
      query: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }
      return: any
    }
      }
      callback: {
        /** GitHub 授权回调 */
        get: {
      query: { code: string; state: string }
      return: any
    }
      }
    }
    google: {
      login: {
        /** 跳转到 Google 授权登录 */
        get: {
      query: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }
      return: any
    }
      }
      callback: {
        /** Google 授权回调 */
        get: {
      query: { code: string; state: string }
      return: any
    }
      }
    }
    microsoft: {
      login: {
        /** 跳转到 Microsoft 授权登录 */
        get: {
      query: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }
      return: any
    }
      }
      callback: {
        /** Microsoft 授权回调 */
        get: {
      query: { code?: string; state: string; error?: string; error_description?: string }
      return: any
    }
      }
    }
    wechat: {
      login: {
        /** 跳转到微信开放平台扫码授权登录 */
        get: {
      query: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }
      return: any
    }
      }
      callback: {
        /** 微信开放平台授权回调 */
        get: {
      query: { code: string; state: string }
      return: any
    }
      }
    }
  }
  oauth2: {
    authorize: {
      /** 获取 OAuth2 授权码 */
      post: {
      body: { client_id: string; redirect_uri: string; scope: string; state: string; response_type: "code" | "token" }
      return: any
    }
    }
    token: {
      /** 使用授权码获取访问令牌 */
      post: {
      body: { grant_type: string; code: string; redirect_uri: string; client_id: string; client_secret?: string }
      return: any
    }
    }
    refresh: {
      /** 刷新访问令牌 */
      post: {
      body: { refresh_token: string; client_id: string }
      return: any
    }
    }
    revoke: {
      /** 撤销访问令牌 */
      post: {
      body: { token: string; client_id: string }
      return: any
    }
    }
  }
  auth: {
    signIn: {
      /** 用户通过邮箱和密码登录 */
      post: {
      body: { email: string; password: string }
      return: any
    }
      unified: {
        /** 用户通过邮箱/手机号登录（自动识别） */
        post: {
      body: { identifier: string; password?: string; code?: string; emailVerifyId?: string; method: "password" | "code" }
      return: any
    }
      }
    }
    signUp: {
      /** 用户通过邮箱注册账号 */
      post: {
      body: { email: string; password: string; inviteCode?: string; userToken: string; emailVerifyId: string; acceptedTerms: boolean }
      return: any
    }
      phone: {
        /** 用户通过手机号注册账号 */
        post: {
      body: { phone: string; code: string; password?: string; inviteCode?: string; acceptedTerms: boolean }
      return: any
    }
      }
    }
    oauth: {
      session: {
        exchange: {
          /** 用社交登录回调中的一次性 code 换取 access / refresh token（不经 URL 传递密钥） */
          post: {
      body: { code: string }
      return: any
    }
        }
      }
    }
    refresh: {
      /** 使用 refreshToken 刷新 JWT */
      post: {
      body: { refreshToken: string }
      return: any
    }
    }
    signOut: {
      /** 用户主动登出当前会话 */
      post: { return: any }
    }
    logoutAll: {
      /** 登出所有设备的会话 */
      post: { return: any }
    }
    sessions: {
      /** 获取用户所有登录会话 */
      get: { return: any }
      cleanup: {
        /** 清理用户过期的会话 */
        post: { return: any }
      }
      ':id': {
        revoke: {
          /** 撤销指定的登录会话 */
          post: {
      params: { sessionId: string }
      return: any
    }
        }
      }
    }
    passwordVerify: {
      /** 验证用户当前密码 */
      post: {
      body: { password: string }
      return: any
    }
    }
    resetPassword: {
      /** 用户通过验证码重置密码 */
      post: {
      body: { method?: "email" | "phone"; userToken?: string; emailVerifyId?: string; email?: string; phone?: string; code?: string; password: string }
      return: any
    }
    }
    verify: {
      token: {
        /** 验证 JWT Token 有效性 */
        post: {
      body: { token: string }
      return: any
    }
      }
    }
    bind: {
      email: {
        /** 用户绑定邮箱地址 */
        post: {
      body: { email: string; userToken: string; emailVerifyId: string }
      return: any
    }
      }
      phone: {
        /** 用户绑定手机号 */
        post: {
      body: { phone: string; code: string }
      return: any
    }
      }
    }
  }
  passkey: {
    auth: {
      options: {
        /** 获取 Passkey 登录认证选项 */
        post: {
      body: { email?: string }
      return: any
    }
      }
      verify: {
        /** 用户通过 Passkey 无密码登录 */
        post: {
      body: { response: unknown }
      return: any
    }
      }
    }
    register: {
      options: {
        /** 获取 Passkey 注册选项 */
        post: { return: any }
      }
      verify: {
        /** 用户注册新的 Passkey 凭证 */
        post: {
      body: { response: unknown; name?: string }
      return: any
    }
      }
    }
    list: {
      /** 获取用户已注册的 Passkey 列表 */
      post: { return: any }
    }
    delete: {
      /** 用户删除 Passkey 凭证 */
      post: {
      body: { credentialId: string }
      return: any
    }
    }
    rename: {
      /** 修改 Passkey 名称 */
      post: {
      body: { credentialId: string; name: string }
      return: any
    }
    }
  }
  verify: {
    email: {
      /** 验证邮箱验证码 */
      post: {
      body: { userToken: string; email: string; emailVerifyId: string; purpose?: "signIn" | "signUp" | "bindEmail" | "resetPassword" | "deleteAccount" }
      return: any
    }
      retry: {
        /** 重新发送邮箱验证码 */
        post: {
      body: { email: string; purpose?: "signIn" | "signUp" | "bindEmail" | "resetPassword" | "deleteAccount" }
      return: any
    }
      }
    }
    sms: {
      send: {
        /** 发送短信验证码 */
        post: {
      body: { phone: string; purpose?: "signIn" | "signUp" | "bindPhone" | "resetPassword" | "deleteAccount" }
      return: any
    }
      }
      verify: {
        /** 验证短信验证码 */
        post: {
      body: { phone: string; code: string; purpose?: "signIn" | "signUp" | "bindPhone" | "resetPassword" | "deleteAccount" }
      return: any
    }
      }
    }
    password: {
      /** 验证用户密码 */
      post: {
      body: { password: string }
      return: any
    }
    }
    apiKey: {
      /** 验证 API Key 有效性 */
      post: {
      body: { apiKeyId: string; secretKey: string }
      return: any
    }
    }
  }
  roles: {
    create: {
      /** 创建新角色 */
      post: {
      body: { name: string; roleKey: string; permissions?: string[]; description: string }
      return: any
    }
    }
    delete: {
      /** 删除角色 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新角色信息 */
      post: {
      body: { id: string; name: string; roleKey: string; permissions?: string[]; description: string }
      return: any
    }
    }
    find: {
      /** 分页查询角色列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; roleKey?: string; description?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询角色详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取角色下拉选项 */
      post: { return: any }
    }
  }
  permissions: {
    create: {
      /** 创建新权限 */
      post: {
      body: { name: string; permissionKey: string; description: string; isPublic: boolean; publicMatch?: "prefix" | "exact" }
      return: any
    }
    }
    delete: {
      /** 删除权限 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新权限信息 */
      post: {
      body: { id: string; name: string; permissionKey: string; description: string; isPublic: boolean; publicMatch?: "prefix" | "exact" }
      return: any
    }
    }
    find: {
      /** 分页查询权限列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; permissionKey?: string; description?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询权限详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取权限下拉选项 */
      post: {
      body: { excludePublic?: boolean }
      return: any
    }
    }
  }
  appClients: {
    create: {
      /** 在当前 App 下创建 Client（web/desktop/ios/android/mini_program） */
      post: {
      body: { clientKey: "web" | "desktop" | "ios" | "android" | "mini_program"; name?: string; platforms?: ("browser" | "darwin" | "win32" | "linux" | "ios" | "android" | "weixin" | "alipay" | "douyin" | "baidu" | "qq" | "kuaishou")[]; authorizationCallback?: string; allowedOrigins?: string[]; status?: "active" | "disabled" }
      return: any
    }
    }
    update: {
      /** 更新 Client 配置（回调、CORS、平台、状态） */
      post: {
      body: { id: string; name?: string; platforms?: ("browser" | "darwin" | "win32" | "linux" | "ios" | "android" | "weixin" | "alipay" | "douyin" | "baidu" | "qq" | "kuaishou")[]; authorizationCallback?: string; allowedOrigins?: string[]; status?: "active" | "disabled" }
      return: any
    }
    }
    delete: {
      /** 删除 Client（API Key 为 App 级，不随 Client 删除拦截） */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询当前 App 的 Client */
      post: {
      body: { current: number; pageSize: number; where: { clientKey?: string; platform?: string; status?: string; keyword?: string } }
      return: any
    }
    }
    findOne: {
      /** 按 id 或 clientKey 查询 Client */
      post: {
      body: { id?: string; clientKey?: "web" | "desktop" | "ios" | "android" | "mini_program" }
      return: any
    }
    }
    findAll: {
      /** 返回当前 App 全部 Client（下拉选项用） */
      post: {
      body: { status?: "active" | "disabled" }
      return: any
    }
    }
  }
  organizations: {
    create: {
      /** 创建新的组织 */
      post: {
      body: { name: string; domain: string; email: string }
      return: any
    }
    }
    delete: {
      /** 删除指定组织 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新组织信息 */
      post: {
      body: { id: string; name: string; domain: string; email: string }
      return: any
    }
      filing: {
        /** 更新组织级单条备案或证照 */
        post: {
      body: { id: string; key: string; enabled: boolean; label?: string; value?: string; href?: string }
      return: any
    }
      }
      licenseInformation: {
        /** 更新组织级营业执照等证照长文 */
        post: {
      body: { id: string; value: { type: "doc"; content: unknown[] } }
      return: any
    }
      }
    }
    find: {
      /** 分页查询组织列表 */
      post: {
      body: { current: number; pageSize: number; where?: { name?: string; domain?: string; email?: string } }
      return: any
    }
    }
    findAll: {
      /** 获取当前用户的所有组织 */
      post: { return: any }
    }
    findOne: {
      /** 根据 ID 获取组织详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    addMember: {
      /** 添加用户到组织 */
      post: {
      body: { organizationId: string; userId: string; role?: "admin" | "member" }
      return: any
    }
    }
    removeMember: {
      /** 从组织中移除用户 */
      post: {
      body: { organizationId: string; userId: string }
      return: any
    }
    }
    updateMemberRole: {
      /** 更新组织成员的角色 */
      post: {
      body: { organizationId: string; userId: string; role: "admin" | "member" }
      return: any
    }
    }
    getMembers: {
      /** 获取指定组织的成员列表 */
      post: {
      body: { organizationId: string }
      return: { members: ({ id: string; email: string; phone: string; nickname: string; avatar: string; avatarUrl: string; role: "admin" | "member"; isCreator: boolean; joinTime: string })[]; currentUserRole: { isAdmin: boolean; isCreator: boolean; canManageMembers: boolean } }
    }
    }
    addApp: {
      /** 将应用关联到组织 */
      post: {
      body: { organizationId: string; appId: string }
      return: any
    }
    }
    filingsInfo: {
      /** 获取组织级页脚备案与证照配置 */
      post: {
      body: { id: string }
      return: any
    }
    }
    createCustomFiling: {
      /** 新增组织级自定义备案或证照 */
      post: {
      body: { id: string; label: string; value: string; enabled: boolean; href?: string }
      return: any
    }
    }
    removeFiling: {
      /** 删除组织级自定义备案或证照 */
      post: {
      body: { id: string; key: string }
      return: any
    }
    }
    licenseInformation: {
      /** 获取组织级营业执照等证照长文 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  referrer: {
    find: {
      /** 分页查询邀请关系列表 */
      post: {
      body: { current: number; pageSize: number; where: { referrerId?: string; refereeId?: string; referrerKeyword?: string; refereeKeyword?: string; inviteCode?: string; distributionChannel?: string; registerMethod?: string; registerSource?: string; rewardStatus?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询邀请关系详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    referees: {
      /** 查询指定邀请人的被邀请用户列表 */
      post: {
      body: { current: number; pageSize: number; referrerId?: string }
      return: any
    }
    }
    delete: {
      /** 删除邀请关系记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    getReferrerStatistics: {
      /** 按时间范围获取邀请统计数据 */
      post: {
      body: { startTime: string; endTime: string }
      return: any
    }
    }
    getInviteMethodChart: {
      /** 按时间粒度统计新注册用户的邀请方式 */
      post: {
      body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }
      return: { xAxisData: string[]; series: { name: string; data: number[] }[] }
    }
    }
    getRegistrationInsights: {
      /** 按时间范围统计新注册用户邀请占比，以及被邀请用户的投放渠道、注册方式、注册来源占比 */
      post: {
      body: { startTime: string; endTime: string }
      return: any
    }
    }
  }
  authLogs: {
    list: {
      /** 分页获取认证审计日志列表 */
      post: {
      body: { page?: number; pageSize?: number; userId?: string; event?: string; method?: string; success?: boolean; startTime?: string; endTime?: string; clientIp?: string; email?: string; clientKey?: string; platform?: string }
      return: any
    }
    }
    stats: {
      /** 获取认证审计日志统计数据 */
      post: {
      body: { startTime?: string; endTime?: string; clientKey?: string; platform?: string }
      return: any
    }
    }
    ':id': {
      /** 根据 ID 获取认证审计日志详情 */
      get: {
      params: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除单条认证审计日志 */
      post: {
      body: { id: string }
      return: any
    }
    }
    batchDelete: {
      /** 批量删除认证审计日志 */
      post: {
      body: { ids: string[] }
      return: any
    }
    }
  }
  inviteCodes: {
    create: {
      /** 创建运营投放邀请码 */
      post: {
      body: { name: string; type: "assigned" | "channel" | "campaign"; attributionUserId?: string; distributionChannel?: string; maxUses?: number; expiresAt?: string; description?: string }
      return: any
    }
    }
    delete: {
      /** 删除邀请码 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新邀请码信息 */
      post: {
      body: { id: string; name: string; distributionChannel?: string; maxUses?: number; expiresAt?: string; status: "active" | "inactive" | "expired"; description?: string }
      return: any
    }
    }
    find: {
      /** 分页查询邀请码列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; code?: string; type?: string; distributionChannel?: string; status?: string; attributionKeyword?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询邀请码详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    validate: {
      /** 验证邀请码是否有效 */
      post: {
      body: { code: string }
      return: any
    }
    }
    options: {
      type: {
        /** 获取邀请码类型下拉选项 */
        post: { return: any }
      }
      status: {
        /** 获取邀请码状态下拉选项 */
        post: { return: any }
      }
    }
  }
  serviceAccess: {
    status: {
      /** 查询当前登录用户的服务开通状态 */
      post: { return: any }
    }
    redeem: {
      /** 登录后填写邀请码开通服务 */
      post: {
      body: { code: string }
      return: any
    }
    }
    apply: {
      /** 候补用户点击申请加入名单 */
      post: { return: any }
    }
    waitlist: {
      /** 分页查询候补或已开通用户，供运营开通 / 退回 */
      post: {
      body: { current: number; pageSize: number; where?: { keyword?: string; status?: "waitlisted" | "granted" | "all"; source?: "invite_code" | "application" | "registered" | "all" } }
      return: any
    }
    }
    grant: {
      /** 运营为指定用户开通该应用服务 */
      post: {
      body: { userIds: string[] }
      return: any
    }
    }
    revoke: {
      /** 将用户退回候补状态 */
      post: {
      body: { userIds: string[] }
      return: any
    }
    }
    config: {
      /** 返回当前应用的上线模式，供候补页展示 */
      post: { return: any }
    }
  }
  security: {
    passkeys: {
      overview: {
        /** 获取应用级 Passkey 采用率与设备分布 */
        post: { return: any }
      }
      find: {
        /** 分页查看应用用户绑定的 Passkey，只读 */
        post: {
      body: { keyword?: string; deviceType?: "singleDevice" | "multiDevice"; backedUp?: boolean; page?: number; pageSize?: number }
      return: any
    }
      }
    }
    ip: {
      list: {
        /** 获取 IP 黑白名单规则列表 */
        post: {
      body: { type?: "whitelist" | "blacklist"; ip?: string; description?: string; enabled?: boolean; source?: "manual" | "auto"; expiresInMinutes?: number; expireStatus?: "permanent" | "active" | "expired"; startTime?: string; endTime?: string; expireStartTime?: string; expireEndTime?: string; page?: number; pageSize?: number }
      return: any
    }
      }
      add: {
        /** 添加 IP 黑白名单规则 */
        post: {
      body: { ip: string; type: "whitelist" | "blacklist"; source?: "manual" | "auto"; description?: string; expiresInMinutes?: number; enabled?: boolean }
      return: any
    }
      }
      remove: {
        /** 删除 IP 黑白名单规则 */
        post: {
      body: { id: string }
      return: any
    }
      }
      update: {
        /** 更新 IP 黑白名单规则 */
        post: {
      body: { id: string; ip?: string; type?: "whitelist" | "blacklist"; source?: "manual" | "auto"; description?: string; enabled?: boolean; expiresInMinutes?: number }
      return: any
    }
      }
      setEnabled: {
        /** 启用或停用 IP 黑白名单规则 */
        post: {
      body: { id: string; enabled: boolean }
      return: any
    }
      }
      block: {
        /** 将 IP 加入黑名单 */
        post: {
      body: { ip: string; description: string; durationMinutes?: number }
      return: any
    }
      }
      unblock: {
        /** 将 IP 从黑名单移除 */
        post: {
      body: { ip: string }
      return: any
    }
      }
      denyLogs: {
        list: {
          /** 分页获取 IP 黑白名单拦截审计日志 */
          post: {
      body: { clientIp?: string; path?: string; method?: string; traceId?: string; clientKey?: string; platform?: string; startTime?: string; endTime?: string; page?: number; pageSize?: number }
      return: any
    }
        }
        stats: {
          /** 获取 IP 拦截审计统计数据 */
          post: {
      body: { startTime?: string; endTime?: string; clientKey?: string; platform?: string }
      return: any
    }
        }
        delete: {
          /** 删除单条 IP 拦截审计日志 */
          post: {
      body: { id: string }
      return: any
    }
        }
        batchDelete: {
          /** 批量删除 IP 拦截审计日志 */
          post: {
      body: { ids: string[] }
      return: any
    }
        }
      }
    }
    alerts: {
      list: {
        /** 获取可疑登录告警列表 */
        post: {
      body: { type?: string; riskLevel?: "low" | "medium" | "high" | "critical"; resolved?: boolean; startTime?: string; endTime?: string; page?: number; pageSize?: number }
      return: any
    }
      }
      detail: {
        /** 获取安全告警详情，IP 级告警包含近期尝试的邮箱/手机号样本 */
        post: {
      body: { alertId: string }
      return: any
    }
      }
      resolve: {
        /** 标记安全告警为已处理 */
        post: {
      body: { alertId: string; description: string }
      return: any
    }
      }
      delete: {
        /** 删除单条威胁告警记录 */
        post: {
      body: { id: string }
      return: any
    }
      }
      batchDelete: {
        /** 批量删除威胁告警记录 */
        post: {
      body: { ids: string[] }
      return: any
    }
      }
      stats: {
        /** 获取安全告警统计数据 */
        post: {
      body: { startTime?: string; endTime?: string; clientKey?: string; platform?: string }
      return: any
    }
      }
      getDevTestConfig: {
        /** 读取当前用户在当前应用下的威胁告警测试通知表单配置 */
        post: {
      body: Record<string, unknown>
      return: any
    }
      }
      saveDevTestConfig: {
        /** 保存当前用户在当前应用下的威胁告警测试通知表单配置 */
        post: {
      body: { notificationPreview?: { notificationGroupIds: string[]; type: "brute_force" | "multiple_failed" | "unusual_location" | "new_device" | "unusual_time" | "account_enumeration" | "credential_stuffing"; riskLevel: "low" | "medium" | "high" | "critical"; clientIp: string; email?: string; userId?: string; autoBlocked: boolean } }
      return: any
    }
      }
      sendNotificationPreview: {
        /** 使用预制表单参数发送威胁告警测试通知，预览邮件与 Webhook 样式，不产生告警记录 */
        post: {
      body: { notificationGroupIds: string[]; type: "brute_force" | "multiple_failed" | "unusual_location" | "new_device" | "unusual_time" | "account_enumeration" | "credential_stuffing"; riskLevel: "low" | "medium" | "high" | "critical"; clientIp: string; email?: string; userId?: string; autoBlocked: boolean }
      return: any
    }
      }
    }
    detection: {
      config: {
        /** 获取当前应用的可疑登录检测配置 */
        get: { return: any }
        /** 更新当前应用的可疑登录检测配置 */
        post: {
      body: { bruteForceWindowMinutes?: number; bruteForceThreshold?: number; bruteForceAutoBlock?: boolean; bruteForceBlockDurationMinutes?: number; multipleFailedWindowMinutes?: number; multipleFailedThreshold?: number; accountEnumWindowMinutes?: number; accountEnumThreshold?: number; accountEnumAutoBlock?: boolean; accountEnumBlockDurationMinutes?: number; credentialStuffingWindowMinutes?: number; credentialStuffingThreshold?: number; credentialStuffingAutoBlock?: boolean; credentialStuffingBlockDurationMinutes?: number; unusualTimeStart?: number; unusualTimeEnd?: number; sampleAccountLimit?: number; securityAlertNotificationGroupIds?: string[] }
      return: any
    }
      }
    }
  }
  system: {
    dataRetentionPolicy: {
      /** 获取 auth-server 认证安全数据保留策略配置 */
      post: { return: any }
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
    live: {
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
    ready: {
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  'api-spec': {
    get: (config?: RequestConfig) => RequestBuilder<any>
  }
  internal: {
    stats: {
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
    corsAllowedOrigins: {
      /** 供微服务拉取应用配置的 CORS Origin 白名单（需 API Key 认证） */
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
    apps: {
      allowedOrigins: {
        /** 供微服务按 appId 获取 appClients.allowedOrigins 并集（需 API Key 认证） */
        post: (body: { appId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    users: {
      list: {
        /** 供微服务按 appId 分页查询用户列表（需 API Key 认证） */
        post: (body: { appId: string; page?: number; pageSize?: number; status?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  apiKeys: {
    verify: {
      /** 验证 API Key 有效性 */
      post: (body: { apiKeyId: string; secretKey: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      /** 创建新的 API Key */
      post: (body: { name: string; description?: string; expiration: "permanent" | "1h" | "1d" | "7d" | "30d" | "90d" | "180d" | "1y"; permissions?: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新 API Key 信息 */
      post: (body: { id: string; name: string; expiration: "permanent" | "1h" | "1d" | "7d" | "30d" | "90d" | "180d" | "1y" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 API Key */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询 API Key 列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; name?: string; expiration?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询 API Key 详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateStatus: {
      /** 启用或禁用 API Key */
      post: (body: { apiKeyId: string; status: "active" | "disabled" }, config?: RequestConfig) => RequestBuilder<any>
    }
    regenerate: {
      /** 密钥轮换，生成新的 Secret Key */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  verifyJwt: {
    /** 供其他服务验证用户 JWT 并获取用户信息 */
    post: (body: { token: string; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
  }
  verifyApiKey: {
    /** 供其他服务验证 API Key 并获取关联用户信息 */
    post: (body: { apiKeyId: string; secretKey: string }, config?: RequestConfig) => RequestBuilder<any>
  }
  users: {
    batch: {
      /** 供其他服务和外部应用批量查询用户基本信息（需要 API Key 认证） */
      post: (body: { userIds: string[]; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    subscription: {
      /** 供 billing-server 对齐用户订阅权益与可托管套餐角色（需要 API Key 认证） */
      post: (body: { userId: string; appId: string; subscriptionId?: string | null; subscriptionStatus?: string | null; entitlements?: Record<string, unknown>; grantRoleId: string | null; managedRoleIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    search: {
      /** 供其他服务和外部应用按昵称/邮箱/手机号搜索用户（需要 API Key 认证） */
      post: (body: { appId: string; keyword: string; limit?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 供其他服务获取用户数量统计 */
      post: (body?: { appId?: string; appIds?: string[]; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
      byApps: {
        /** 供其他服务按 appId 批量获取用户数量 */
        post: (body: { appIds: string[]; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    trend: {
      /** 供 analytics 服务和外部应用获取用户增长趋势（需要 API Key 认证） */
      post: (body: { appId: string; startTime: string; endTime: string; granularity: "hour" | "day" | "month" }, config?: RequestConfig) => RequestBuilder<any>
    }
    organizations: {
      /** 供 ones-server 和外部应用更新用户的组织列表（需要 API Key 认证） */
      post: (body: { userId: string; action: "add" | "remove"; organizationId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 管理员删除用户账号 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 管理员更新用户信息 */
      post: (body: { id: string; roleId: string; status: "normal" | "forbidden" | "pending" }, config?: RequestConfig) => RequestBuilder<any>
      phone: {
        /** 管理员更新用户手机号 */
        post: (body: { id: string; phone: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      myPhone: {
        /** 用户通过短信验证码更改自己的手机号 */
        post: (body: { phone: string; code: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      myEmail: {
        /** 用户通过新邮箱验证码更改自己的邮箱（不修改密码） */
        post: (body: { email: string; userToken: string; emailVerifyId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      status: {
        /** 管理员更新用户启用状态 */
        post: (body: { id: string; status: "normal" | "forbidden" }, config?: RequestConfig) => RequestBuilder<any>
      }
      baseInfo: {
        /** 管理员更新用户基本信息 */
        post: (body: { id: string; avatar?: string; nickname?: string; description?: string; roleId?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      password: {
        /** 用户更新自己的密码 */
        post: (body: { password: string; oldPassword?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    deleteAccount: {
      /** 用户主动注销自己的账号 */
      post: (body: { method?: "email" | "phone"; password?: string; userToken?: string; emailVerifyId?: string; phone?: string; code?: string; confirmText: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    unbind: {
      oauth: {
        /** 用户解绑自己的第三方 OAuth 账号 */
        post: (body: { provider: "github" | "google" | "microsoft" | "wechat" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    profile: {
      /** 用户更新自己的个人资料 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    me: {
      /** 获取当前登录用户的信息 */
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询用户列表 */
      post: (body: { current: number; pageSize: number; where: { keyword?: string; id?: string; email?: string; phone?: string; status?: "normal" | "pending" | "forbidden" | "deleted" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询用户详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getUsers: {
      /** 根据 ID 列表批量获取用户 */
      post: (body: { userIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    'with-points': {
      /** 查询用户详情含积分信息 */
      post: (body: { userId: string; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    'referral-tree': {
      /** 查询用户推荐关系树 */
      post: (body: { userId: string; appId: string; depth?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    'activity-analysis': {
      /** 分析用户活跃度 */
      post: (body: { userId: string; appId: string; days?: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    'batch-stats': {
      /** 批量获取用户统计数据 */
      post: (body: { userIds: string[]; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    export: {
      points: {
        /** 导出用户积分报告 */
        post: (body: { appId: string; startDate?: string; endDate?: string; format?: "json" | "csv" }, config?: RequestConfig) => RequestBuilder<any>
      }
      activity: {
        /** 导出用户活跃度报告 */
        post: (body: { appId: string; days?: number; format?: "json" | "csv" }, config?: RequestConfig) => RequestBuilder<any>
      }
      referral: {
        /** 导出用户推荐关系报告 */
        post: (body: { appId: string; format?: "json" | "csv" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    sync: {
      /** 获取待同步的用户数据 */
      post: (body?: { lastSyncTime?: string; limit?: number; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    events: {
      /** 获取用户数据变更事件 */
      post: (body: { since: string; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    batchByIds: {
      /** 根据 ID 列表批量查询用户（需要 app-id） */
      post: (body: { userIds: string[]; appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    statistics: {
      /** 获取用户整体统计数据 */
      post: (body?: { appId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  apps: {
    verify: {
      /** 供其他服务和外部应用验证应用 ID 是否有效（需要 API Key 认证） */
      post: (body: { appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    authPageInfo: {
      /** 获取应用认证页面配置信息（必须指定 clientKey） */
      post: (body: { clientKey: "web" | "desktop" | "ios" | "android" | "mini_program" }, config?: RequestConfig) => RequestBuilder<any>
    }
    create: {
      /** 创建新应用 */
      post: (body: { name: string; applicationLogo: string; description: string; homePageUrl?: string; authorizationCallback?: string; extensions?: Record<string, string> }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除应用 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新应用信息 */
      post: (body: { id: string; name?: string; homePageUrl?: string; authorizationCallback?: string; applicationLogo: string; description: string; defaultRoleId?: string }, config?: RequestConfig) => RequestBuilder<any>
      defaultRoleId: {
        /** 更新新用户注册后的默认角色 */
        post: (body: { defaultRoleId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      noAccessRoleId: {
        /** 更新试用结束或无有效套餐时回退的角色 */
        post: (body: { noAccessRoleId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      socialLink: {
        /** 更新单个页脚社交平台配置 */
        post: (body: { key: string; enabled: boolean; url?: string; emailSource?: "organization" | "custom" }, config?: RequestConfig) => RequestBuilder<any>
      }
      filing: {
        /** 覆盖或继承组织备案，或更新应用自定义备案 */
        post: (body: { key: string; enabled: boolean; label?: string; value?: string; href?: string; inherit?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      emailConfig: {
        /** 更新应用邮件发送配置 */
        post: (body?: { supportEmail?: string; senderDisplayName?: string; testEmail?: string; testPhone?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      brand: {
        /** 更新应用品牌展示配置 */
        post: (body: { theme: "dark" | "light"; logo: string; favicon: string; backgroundType: "color" | "image"; backgroundImage: string; backgroundColor: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      passwordAuth: {
        /** 更新密码认证相关配置 */
        post: (body: { rejectBreachedPasswords: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      sessionsAuth: {
        /** 更新登录会话相关配置 */
        post: (body: { maximumSessionLength: number; accessTokenDuration: number; maximumSessionLengthUnit: string; accessTokenDurationUnit: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      authEndpointRatePolicy: {
        /** 更新登录、注册、重置密码与 OAuth 的 IP 限流配置 */
        post: (body: { login: { maxSends: number; windowSeconds: number }; register: { maxSends: number; windowSeconds: number }; resetPassword: { maxSends: number; windowSeconds: number }; oauth: { maxSends: number; windowSeconds: number } }, config?: RequestConfig) => RequestBuilder<any>
      }
      verifyCodeRatePolicy: {
        /** 更新邮箱/短信验证码发送限流配置 */
        post: (body: { minIntervalSeconds: number; shortWindowSeconds: number; shortMaxSends: number; dailyWindowSeconds: number; dailyMaxSends: number; uxCooldownSeconds: number; ipWindowSeconds: number; ipMaxSends: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      signUpAuth: {
        /** 更新用户注册相关配置 */
        post: (body: { enabled: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      inviteAccess: {
        /** 切换开发 / 企业内测 / 邀请内测 / 上线运营 */
        post: (body: { mode: "development" | "enterprise" | "invite" | "public" }, config?: RequestConfig) => RequestBuilder<any>
      }
      authMethods: {
        /** 配置登录、注册、无密码等认证入口展示与可用性 */
        post: (body: { login: { emailPassword: boolean; phonePassword: boolean; phoneCode: boolean; emailCode: boolean; passkey: boolean }; signUp: { email: boolean; phone: boolean } }, config?: RequestConfig) => RequestBuilder<any>
      }
      singleSignOn: {
        /** 更新单点登录 (SSO) 配置 */
        post: (body: { enabled: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      oauth: {
        /** 更新第三方 OAuth 登录配置 */
        post: (body: { type: "google" | "microsoft" | "github" | "wechat"; enabled: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      corsOrigins: {
        /** 已迁移至 /appClients/update，按 Client 配置 allowedOrigins */
        post: (body: { allowedOrigins: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      aboutUs: {
        personalInformationCollectionList: {
          /** 更新个人信息收集清单配置 */
          post: (body: { value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
        }
        thirdPartyInformationSharingList: {
          /** 更新第三方信息共享清单配置 */
          post: (body: { value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
        }
        userServiceAgreement: {
          /** 更新用户服务协议配置 */
          post: (body: { value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
        }
        privacyPolicy: {
          /** 更新隐私政策配置 */
          post: (body: { value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
        }
        childrenPersonalInformationProtectionRules: {
          /** 更新儿童个人信息保护规则配置 */
          post: (body: { value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
        }
        complaintReportingRules: {
          /** 更新投诉举报处理规则配置 */
          post: (body: { value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
    find: {
      /** 分页查询应用列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; keyword?: string; name?: string; homePageUrl?: string; extensions?: Record<string, string> } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findAll: {
      /** 查询用户所有应用 */
      post: (body: { where: { id?: string; name?: string; homePageUrl?: string; extensions?: Record<string, string> } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询 app-id header 对应的应用详情 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    findByIds: {
      /** 根据 ID 列表批量查询应用 */
      post: (body: { ids: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    newUserDefaultsSettingsInfo: {
      /** 获取注册身份、无权益角色与积分奖励展示信息 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    brandSettingsInfo: {
      /** 获取邮件与短信品牌设置信息 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    socialLinksInfo: {
      /** 获取页脚社交平台配置卡片信息 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    filingsInfo: {
      /** 获取页脚备案号：组织继承 + 应用覆盖 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    createCustomFiling: {
      /** 新增仅本应用展示的自定义备案或证照 */
      post: (body: { label: string; value: string; enabled: boolean; href?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    removeFiling: {
      /** 删除应用级自定义备案；常用项请改用继承组织 */
      post: (body: { key: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    securitySettingsInfo: {
      /** 获取域名白名单与会话策略展示信息 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    brandSettings: {
      sendTestEmail: {
        /** 向指定邮箱发送一封测试验证码邮件 */
        post: (body: { email: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      sendTestSms: {
        /** 向指定手机号发送一条测试验证码短信 */
        post: (body: { phone: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    emailConfigInfo: {
      /** 获取应用邮件配置信息 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    authMethods: {
      impact: {
        /** 统计配置变更后将无法登录的用户数量 */
        post: (body: { login: { emailPassword: boolean; phonePassword: boolean; phoneCode: boolean; emailCode: boolean; passkey: boolean }; signUp: { email: boolean; phone: boolean } }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  orgs: {
    create: {
      /** 供 ones-server 和外部应用创建组织（需要 API Key 认证） */
      post: (body: { name: string; domain: string; email: string; creatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 供 ones-server 和外部应用删除组织（需要 API Key 认证） */
      post: (body: { id: string; operatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 供 ones-server 和外部应用更新组织信息（需要 API Key 认证） */
      post: (body: { id: string; name: string; domain: string; email: string; operatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 供 ones-server 和外部应用分页查询组织列表（需要 API Key 认证） */
      post: (body: { userId: string; current: number; pageSize: number; where?: { name?: string; domain?: string; email?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findAll: {
      /** 供 ones-server 和外部应用获取用户的所有组织（需要 API Key 认证） */
      post: (body: { userId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 供 ones-server 和外部应用获取组织详情（需要 API Key 认证） */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    addMember: {
      /** 供 ones-server 和外部应用添加组织成员（需要 API Key 认证） */
      post: (body: { organizationId: string; userId: string; role?: "admin" | "member"; operatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    removeMember: {
      /** 供 ones-server 和外部应用移除组织成员（需要 API Key 认证） */
      post: (body: { organizationId: string; userId: string; operatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateMemberRole: {
      /** 供 ones-server 和外部应用更新组织成员角色（需要 API Key 认证） */
      post: (body: { organizationId: string; userId: string; role: "admin" | "member"; operatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getMembers: {
      /** 供 ones-server 和外部应用获取组织成员列表（需要 API Key 认证） */
      post: (body: { organizationId: string; userId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    addApp: {
      /** 供 ones-server 和外部应用将应用关联到组织（需要 API Key 认证） */
      post: (body: { organizationId: string; appId: string; operatorId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    hasApps: {
      /** 供 ones-server 和外部应用检查组织下是否有关联的应用（需要 API Key 认证） */
      post: (body: { organizationId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    findByApp: {
      /** 供 ones-server 和外部应用根据应用ID查找所属组织（需要 API Key 认证） */
      post: (body: { appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  permission: {
    check: {
      /** 检查用户是否有指定权限 */
      post: (body: { userId: string; roleId: string; appId: string; permission: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    checkAny: {
      /** 检查用户是否有任一指定权限 */
      post: (body: { userId: string; roleId: string; appId: string; permissions: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    checkAll: {
      /** 检查用户是否有所有指定权限 */
      post: (body: { userId: string; roleId: string; appId: string; permissions: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    getUserPermissions: {
      /** 获取用户的所有权限列表 */
      post: (body: { userId: string; roleId: string; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    checkOrgAdmin: {
      /** 检查用户是否是 app 所属组织的管理员（创建者或管理员） */
      post: (body: { userId: string; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getOrgRole: {
      /** 获取用户在 app 所属组织中的角色信息 */
      post: (body: { userId: string; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    checkServiceAccess: {
      /** 供业务服务校验用户是否已开通该应用 */
      post: (body: { userId: string; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  oauth: {
    github: {
      login: {
        /** 跳转到 GitHub 授权登录 */
        get: (query?: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }, config?: RequestConfig) => RequestBuilder<any>
      }
      callback: {
        /** GitHub 授权回调 */
        get: (query?: { code: string; state: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    google: {
      login: {
        /** 跳转到 Google 授权登录 */
        get: (query?: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }, config?: RequestConfig) => RequestBuilder<any>
      }
      callback: {
        /** Google 授权回调 */
        get: (query?: { code: string; state: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    microsoft: {
      login: {
        /** 跳转到 Microsoft 授权登录 */
        get: (query?: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }, config?: RequestConfig) => RequestBuilder<any>
      }
      callback: {
        /** Microsoft 授权回调 */
        get: (query?: { code?: string; state: string; error?: string; error_description?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    wechat: {
      login: {
        /** 跳转到微信开放平台扫码授权登录 */
        get: (query?: { appId: string; inviteCode?: string; redirectUri?: string; mode?: "login" | "bind"; acceptedTerms?: boolean | "true" | "false" }, config?: RequestConfig) => RequestBuilder<any>
      }
      callback: {
        /** 微信开放平台授权回调 */
        get: (query?: { code: string; state: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  oauth2: {
    authorize: {
      /** 获取 OAuth2 授权码 */
      post: (body: { client_id: string; redirect_uri: string; scope: string; state: string; response_type: "code" | "token" }, config?: RequestConfig) => RequestBuilder<any>
    }
    token: {
      /** 使用授权码获取访问令牌 */
      post: (body: { grant_type: string; code: string; redirect_uri: string; client_id: string; client_secret?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    refresh: {
      /** 刷新访问令牌 */
      post: (body: { refresh_token: string; client_id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    revoke: {
      /** 撤销访问令牌 */
      post: (body: { token: string; client_id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  auth: {
    signIn: {
      /** 用户通过邮箱和密码登录 */
      post: (body: { email: string; password: string }, config?: RequestConfig) => RequestBuilder<any>
      unified: {
        /** 用户通过邮箱/手机号登录（自动识别） */
        post: (body: { identifier: string; password?: string; code?: string; emailVerifyId?: string; method: "password" | "code" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    signUp: {
      /** 用户通过邮箱注册账号 */
      post: (body: { email: string; password: string; inviteCode?: string; userToken: string; emailVerifyId: string; acceptedTerms: boolean }, config?: RequestConfig) => RequestBuilder<any>
      phone: {
        /** 用户通过手机号注册账号 */
        post: (body: { phone: string; code: string; password?: string; inviteCode?: string; acceptedTerms: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    oauth: {
      session: {
        exchange: {
          /** 用社交登录回调中的一次性 code 换取 access / refresh token（不经 URL 传递密钥） */
          post: (body: { code: string }, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
    refresh: {
      /** 使用 refreshToken 刷新 JWT */
      post: (body: { refreshToken: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    signOut: {
      /** 用户主动登出当前会话 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    logoutAll: {
      /** 登出所有设备的会话 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    sessions: {
      /** 获取用户所有登录会话 */
      get: (config?: RequestConfig) => RequestBuilder<any>
      cleanup: {
        /** 清理用户过期的会话 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      ':id': {
        revoke: {
          /** 撤销指定的登录会话 */
          post: (config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
    passwordVerify: {
      /** 验证用户当前密码 */
      post: (body: { password: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    resetPassword: {
      /** 用户通过验证码重置密码 */
      post: (body: { method?: "email" | "phone"; userToken?: string; emailVerifyId?: string; email?: string; phone?: string; code?: string; password: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    verify: {
      token: {
        /** 验证 JWT Token 有效性 */
        post: (body: { token: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    bind: {
      email: {
        /** 用户绑定邮箱地址 */
        post: (body: { email: string; userToken: string; emailVerifyId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      phone: {
        /** 用户绑定手机号 */
        post: (body: { phone: string; code: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  passkey: {
    auth: {
      options: {
        /** 获取 Passkey 登录认证选项 */
        post: (body?: { email?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      verify: {
        /** 用户通过 Passkey 无密码登录 */
        post: (body: { response: unknown }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    register: {
      options: {
        /** 获取 Passkey 注册选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      verify: {
        /** 用户注册新的 Passkey 凭证 */
        post: (body: { response: unknown; name?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    list: {
      /** 获取用户已注册的 Passkey 列表 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 用户删除 Passkey 凭证 */
      post: (body: { credentialId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    rename: {
      /** 修改 Passkey 名称 */
      post: (body: { credentialId: string; name: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  verify: {
    email: {
      /** 验证邮箱验证码 */
      post: (body: { userToken: string; email: string; emailVerifyId: string; purpose?: "signIn" | "signUp" | "bindEmail" | "resetPassword" | "deleteAccount" }, config?: RequestConfig) => RequestBuilder<any>
      retry: {
        /** 重新发送邮箱验证码 */
        post: (body: { email: string; purpose?: "signIn" | "signUp" | "bindEmail" | "resetPassword" | "deleteAccount" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    sms: {
      send: {
        /** 发送短信验证码 */
        post: (body: { phone: string; purpose?: "signIn" | "signUp" | "bindPhone" | "resetPassword" | "deleteAccount" }, config?: RequestConfig) => RequestBuilder<any>
      }
      verify: {
        /** 验证短信验证码 */
        post: (body: { phone: string; code: string; purpose?: "signIn" | "signUp" | "bindPhone" | "resetPassword" | "deleteAccount" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    password: {
      /** 验证用户密码 */
      post: (body: { password: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    apiKey: {
      /** 验证 API Key 有效性 */
      post: (body: { apiKeyId: string; secretKey: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  roles: {
    create: {
      /** 创建新角色 */
      post: (body: { name: string; roleKey: string; permissions?: string[]; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除角色 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新角色信息 */
      post: (body: { id: string; name: string; roleKey: string; permissions?: string[]; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询角色列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; roleKey?: string; description?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询角色详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取角色下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  permissions: {
    create: {
      /** 创建新权限 */
      post: (body: { name: string; permissionKey: string; description: string; isPublic: boolean; publicMatch?: "prefix" | "exact" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除权限 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新权限信息 */
      post: (body: { id: string; name: string; permissionKey: string; description: string; isPublic: boolean; publicMatch?: "prefix" | "exact" }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询权限列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; permissionKey?: string; description?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询权限详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取权限下拉选项 */
      post: (body?: { excludePublic?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  appClients: {
    create: {
      /** 在当前 App 下创建 Client（web/desktop/ios/android/mini_program） */
      post: (body: { clientKey: "web" | "desktop" | "ios" | "android" | "mini_program"; name?: string; platforms?: ("browser" | "darwin" | "win32" | "linux" | "ios" | "android" | "weixin" | "alipay" | "douyin" | "baidu" | "qq" | "kuaishou")[]; authorizationCallback?: string; allowedOrigins?: string[]; status?: "active" | "disabled" }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新 Client 配置（回调、CORS、平台、状态） */
      post: (body: { id: string; name?: string; platforms?: ("browser" | "darwin" | "win32" | "linux" | "ios" | "android" | "weixin" | "alipay" | "douyin" | "baidu" | "qq" | "kuaishou")[]; authorizationCallback?: string; allowedOrigins?: string[]; status?: "active" | "disabled" }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 Client（API Key 为 App 级，不随 Client 删除拦截） */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询当前 App 的 Client */
      post: (body: { current: number; pageSize: number; where: { clientKey?: string; platform?: string; status?: string; keyword?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 按 id 或 clientKey 查询 Client */
      post: (body?: { id?: string; clientKey?: "web" | "desktop" | "ios" | "android" | "mini_program" }, config?: RequestConfig) => RequestBuilder<any>
    }
    findAll: {
      /** 返回当前 App 全部 Client（下拉选项用） */
      post: (body?: { status?: "active" | "disabled" }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  organizations: {
    create: {
      /** 创建新的组织 */
      post: (body: { name: string; domain: string; email: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除指定组织 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新组织信息 */
      post: (body: { id: string; name: string; domain: string; email: string }, config?: RequestConfig) => RequestBuilder<any>
      filing: {
        /** 更新组织级单条备案或证照 */
        post: (body: { id: string; key: string; enabled: boolean; label?: string; value?: string; href?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      licenseInformation: {
        /** 更新组织级营业执照等证照长文 */
        post: (body: { id: string; value: { type: "doc"; content: unknown[] } }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    find: {
      /** 分页查询组织列表 */
      post: (body: { current: number; pageSize: number; where?: { name?: string; domain?: string; email?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findAll: {
      /** 获取当前用户的所有组织 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 获取组织详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    addMember: {
      /** 添加用户到组织 */
      post: (body: { organizationId: string; userId: string; role?: "admin" | "member" }, config?: RequestConfig) => RequestBuilder<any>
    }
    removeMember: {
      /** 从组织中移除用户 */
      post: (body: { organizationId: string; userId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    updateMemberRole: {
      /** 更新组织成员的角色 */
      post: (body: { organizationId: string; userId: string; role: "admin" | "member" }, config?: RequestConfig) => RequestBuilder<any>
    }
    getMembers: {
      /** 获取指定组织的成员列表 */
      post: (body: { organizationId: string }, config?: RequestConfig) => RequestBuilder<{ members: ({ id: string; email: string; phone: string; nickname: string; avatar: string; avatarUrl: string; role: "admin" | "member"; isCreator: boolean; joinTime: string })[]; currentUserRole: { isAdmin: boolean; isCreator: boolean; canManageMembers: boolean } }>
    }
    addApp: {
      /** 将应用关联到组织 */
      post: (body: { organizationId: string; appId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    filingsInfo: {
      /** 获取组织级页脚备案与证照配置 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    createCustomFiling: {
      /** 新增组织级自定义备案或证照 */
      post: (body: { id: string; label: string; value: string; enabled: boolean; href?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    removeFiling: {
      /** 删除组织级自定义备案或证照 */
      post: (body: { id: string; key: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    licenseInformation: {
      /** 获取组织级营业执照等证照长文 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  referrer: {
    find: {
      /** 分页查询邀请关系列表 */
      post: (body: { current: number; pageSize: number; where: { referrerId?: string; refereeId?: string; referrerKeyword?: string; refereeKeyword?: string; inviteCode?: string; distributionChannel?: string; registerMethod?: string; registerSource?: string; rewardStatus?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询邀请关系详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    referees: {
      /** 查询指定邀请人的被邀请用户列表 */
      post: (body: { current: number; pageSize: number; referrerId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除邀请关系记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getReferrerStatistics: {
      /** 按时间范围获取邀请统计数据 */
      post: (body: { startTime: string; endTime: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    getInviteMethodChart: {
      /** 按时间粒度统计新注册用户的邀请方式 */
      post: (body: { startTime: string; endTime: string; granularity: "minute" | "hour" | "day" | "month" | "year" }, config?: RequestConfig) => RequestBuilder<{ xAxisData: string[]; series: { name: string; data: number[] }[] }>
    }
    getRegistrationInsights: {
      /** 按时间范围统计新注册用户邀请占比，以及被邀请用户的投放渠道、注册方式、注册来源占比 */
      post: (body: { startTime: string; endTime: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  authLogs: {
    list: {
      /** 分页获取认证审计日志列表 */
      post: (body?: { page?: number; pageSize?: number; userId?: string; event?: string; method?: string; success?: boolean; startTime?: string; endTime?: string; clientIp?: string; email?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    stats: {
      /** 获取认证审计日志统计数据 */
      post: (body?: { startTime?: string; endTime?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    ':id': {
      /** 根据 ID 获取认证审计日志详情 */
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除单条认证审计日志 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    batchDelete: {
      /** 批量删除认证审计日志 */
      post: (body: { ids: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  inviteCodes: {
    create: {
      /** 创建运营投放邀请码 */
      post: (body: { name: string; type: "assigned" | "channel" | "campaign"; attributionUserId?: string; distributionChannel?: string; maxUses?: number; expiresAt?: string; description?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除邀请码 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新邀请码信息 */
      post: (body: { id: string; name: string; distributionChannel?: string; maxUses?: number; expiresAt?: string; status: "active" | "inactive" | "expired"; description?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询邀请码列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; code?: string; type?: string; distributionChannel?: string; status?: string; attributionKeyword?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询邀请码详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    validate: {
      /** 验证邀请码是否有效 */
      post: (body: { code: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      type: {
        /** 获取邀请码类型下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      status: {
        /** 获取邀请码状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  serviceAccess: {
    status: {
      /** 查询当前登录用户的服务开通状态 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    redeem: {
      /** 登录后填写邀请码开通服务 */
      post: (body: { code: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    apply: {
      /** 候补用户点击申请加入名单 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    waitlist: {
      /** 分页查询候补或已开通用户，供运营开通 / 退回 */
      post: (body: { current: number; pageSize: number; where?: { keyword?: string; status?: "waitlisted" | "granted" | "all"; source?: "invite_code" | "application" | "registered" | "all" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    grant: {
      /** 运营为指定用户开通该应用服务 */
      post: (body: { userIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    revoke: {
      /** 将用户退回候补状态 */
      post: (body: { userIds: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    config: {
      /** 返回当前应用的上线模式，供候补页展示 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  security: {
    passkeys: {
      overview: {
        /** 获取应用级 Passkey 采用率与设备分布 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      find: {
        /** 分页查看应用用户绑定的 Passkey，只读 */
        post: (body?: { keyword?: string; deviceType?: "singleDevice" | "multiDevice"; backedUp?: boolean; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    ip: {
      list: {
        /** 获取 IP 黑白名单规则列表 */
        post: (body?: { type?: "whitelist" | "blacklist"; ip?: string; description?: string; enabled?: boolean; source?: "manual" | "auto"; expiresInMinutes?: number; expireStatus?: "permanent" | "active" | "expired"; startTime?: string; endTime?: string; expireStartTime?: string; expireEndTime?: string; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      add: {
        /** 添加 IP 黑白名单规则 */
        post: (body: { ip: string; type: "whitelist" | "blacklist"; source?: "manual" | "auto"; description?: string; expiresInMinutes?: number; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      remove: {
        /** 删除 IP 黑白名单规则 */
        post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        /** 更新 IP 黑白名单规则 */
        post: (body: { id: string; ip?: string; type?: "whitelist" | "blacklist"; source?: "manual" | "auto"; description?: string; enabled?: boolean; expiresInMinutes?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      setEnabled: {
        /** 启用或停用 IP 黑白名单规则 */
        post: (body: { id: string; enabled: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      block: {
        /** 将 IP 加入黑名单 */
        post: (body: { ip: string; description: string; durationMinutes?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      unblock: {
        /** 将 IP 从黑名单移除 */
        post: (body: { ip: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      denyLogs: {
        list: {
          /** 分页获取 IP 黑白名单拦截审计日志 */
          post: (body?: { clientIp?: string; path?: string; method?: string; traceId?: string; clientKey?: string; platform?: string; startTime?: string; endTime?: string; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
        }
        stats: {
          /** 获取 IP 拦截审计统计数据 */
          post: (body?: { startTime?: string; endTime?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
        }
        delete: {
          /** 删除单条 IP 拦截审计日志 */
          post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
        }
        batchDelete: {
          /** 批量删除 IP 拦截审计日志 */
          post: (body: { ids: string[] }, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
    alerts: {
      list: {
        /** 获取可疑登录告警列表 */
        post: (body?: { type?: string; riskLevel?: "low" | "medium" | "high" | "critical"; resolved?: boolean; startTime?: string; endTime?: string; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
      detail: {
        /** 获取安全告警详情，IP 级告警包含近期尝试的邮箱/手机号样本 */
        post: (body: { alertId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      resolve: {
        /** 标记安全告警为已处理 */
        post: (body: { alertId: string; description: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        /** 删除单条威胁告警记录 */
        post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      batchDelete: {
        /** 批量删除威胁告警记录 */
        post: (body: { ids: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      stats: {
        /** 获取安全告警统计数据 */
        post: (body?: { startTime?: string; endTime?: string; clientKey?: string; platform?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      getDevTestConfig: {
        /** 读取当前用户在当前应用下的威胁告警测试通知表单配置 */
        post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
      }
      saveDevTestConfig: {
        /** 保存当前用户在当前应用下的威胁告警测试通知表单配置 */
        post: (body?: { notificationPreview?: { notificationGroupIds: string[]; type: "brute_force" | "multiple_failed" | "unusual_location" | "new_device" | "unusual_time" | "account_enumeration" | "credential_stuffing"; riskLevel: "low" | "medium" | "high" | "critical"; clientIp: string; email?: string; userId?: string; autoBlocked: boolean } }, config?: RequestConfig) => RequestBuilder<any>
      }
      sendNotificationPreview: {
        /** 使用预制表单参数发送威胁告警测试通知，预览邮件与 Webhook 样式，不产生告警记录 */
        post: (body: { notificationGroupIds: string[]; type: "brute_force" | "multiple_failed" | "unusual_location" | "new_device" | "unusual_time" | "account_enumeration" | "credential_stuffing"; riskLevel: "low" | "medium" | "high" | "critical"; clientIp: string; email?: string; userId?: string; autoBlocked: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    detection: {
      config: {
        /** 获取当前应用的可疑登录检测配置 */
        get: (config?: RequestConfig) => RequestBuilder<any>
        /** 更新当前应用的可疑登录检测配置 */
        post: (body?: { bruteForceWindowMinutes?: number; bruteForceThreshold?: number; bruteForceAutoBlock?: boolean; bruteForceBlockDurationMinutes?: number; multipleFailedWindowMinutes?: number; multipleFailedThreshold?: number; accountEnumWindowMinutes?: number; accountEnumThreshold?: number; accountEnumAutoBlock?: boolean; accountEnumBlockDurationMinutes?: number; credentialStuffingWindowMinutes?: number; credentialStuffingThreshold?: number; credentialStuffingAutoBlock?: boolean; credentialStuffingBlockDurationMinutes?: number; unusualTimeStart?: number; unusualTimeEnd?: number; sampleAccountLimit?: number; securityAlertNotificationGroupIds?: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  system: {
    dataRetentionPolicy: {
      /** 获取 auth-server 认证安全数据保留策略配置 */
      post: (config?: RequestConfig) => RequestBuilder<any>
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
