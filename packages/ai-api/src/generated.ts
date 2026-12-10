/**
 * 自动生成的 API 类型定义
 * 生成时间: 2026-07-19T15:15:38.276Z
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
  agent: {
    models: {
      /** 获取 Platform Agent 支持的模型列表（含定价信息） */
      get: { return: any }
    }
    stream: {
      /** 发起流式 AI 对话请求（SSE），含计费 */
      post: {
      body: { message?: string; images?: string[]; sessionId?: string; tools?: { name: string; description: string; parameters: { type: "object"; properties: Record<string, { type?: string; description?: string; properties?: Record<string, unknown>; items?: unknown; required?: string[]; enum?: unknown[]; default?: unknown }>; required?: string[]; description?: string } }[]; skillContents?: string[]; subjectUserId?: string; options?: { mode?: "agent" | "ask"; model?: string; enableWebSearch?: boolean; thinkingMode?: "enabled" | "disabled"; enabledTools?: string[]; autoRunConfig?: { mode?: "off" | "run-everything" | "approve-all" }; history?: ({ role: "user" | "assistant" | "system" | "tool"; content: string; tool_call_id?: string; tool_calls?: { id: string; type: "function"; function: { name: string; arguments: string } }[] })[]; serviceTier?: string; billingPlan?: "online_standard" | "online_low_latency" | "batch" } }
      return: any
    }
    }
    complete: {
      /** 创建 Agent 非流式补全请求（含计费），使用 ai-chat-core 统一引擎 */
      post: {
      body: { model: string; max_tokens?: number; temperature?: number; messages: ({ role: "user" | "assistant" | "system"; content: string | unknown[] })[]; service_tier?: string; billing_plan?: "online_standard" | "online_low_latency" | "batch"; subjectUserId?: string }
      return: any
    }
    }
    cancel: {
      /** 取消正在进行的对话请求 */
      post: { return: any }
    }
    sessions: {
      /** 获取当前用户的所有会话 */
      get: { return: any }
      /** 创建新的聊天会话 */
      post: {
      body: { title?: string; model?: string; mode?: "agent" | "ask"; webSearchEnabled?: boolean; thinkingEnabled?: boolean }
      return: any
    }
      ':id': {
        /** 更新会话信息 */
        put: {
      body: { title?: string; model?: string; mode?: "agent" | "ask"; webSearchEnabled?: boolean; thinkingEnabled?: boolean; hidden?: boolean }
      params: { sessionId: string }
      return: any
    }
        /** 删除会话及其所有消息 */
        delete: {
      params: { sessionId: string }
      return: any
    }
        messages: {
          /** 获取会话的所有消息 */
          get: {
      params: { sessionId: string }
      return: any
    }
          /** 保存聊天消息 */
          post: {
      body: { id?: string; role: "user" | "assistant"; content: string; images?: string[]; model?: string; mode?: string; webSearchEnabled?: boolean; thinkingEnabled?: boolean; steps?: string; operationIds?: string }
      params: { sessionId: string }
      return: any
    }
          after: {
            ':id': {
              /** 用于分叉：删除指定消息之后的所有消息 */
              delete: {
      params: { sessionId: string; messageId: string }
      return: any
    }
            }
          }
        }
      }
    }
    messages: {
      ':id': {
        /** 更新消息内容（支持 usage、duration、operationIds），含归属验证 */
        put: {
      body: { content?: string; steps?: string; operationIds?: string; usage?: string; duration?: number }
      params: { id: string }
      return: any
    }
      }
    }
    settings: {
      /** 获取用户的 Platform Agent 设置 */
      get: { return: any }
      /** 更新用户的 Platform Agent 设置 */
      put: {
      body: { key: string; value: string }
      return: any
    }
    }
  }
  models: {
    create: {
      /** 创建新模型配置 */
      post: {
      body: { id: string; name: string; model: string; provider: string; description: string; contextLength: number; architecture: { modality: string; tokenizer: string; instructType: string }; pricing: { prompt: string; completion: string; image: string; request: string }; topProvider: { contextLength: number; maxCompletionTokens: number; isModerated: number }; perRequestLimits: string; proxyRouteValue: string; status: "enabled" | "disabled"; proxyRoutes: { value: string; baseURL: string; mappingModel: string }[] }
      return: any
    }
    }
    delete: {
      /** 删除模型配置 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新模型配置 */
      post: {
      body: { id: string; name: string; model: string; provider: string; description: string; contextLength: number; architecture: { modality: string; tokenizer: string; instructType: string }; pricing: { prompt: string; completion: string; image: string; request: string }; topProvider: { contextLength: number; maxCompletionTokens: number; isModerated: number }; perRequestLimits: string; proxyRouteValue: string; status: "enabled" | "disabled"; proxyRoutes: { value: string; baseURL: string; mappingModel: string }[] }
      return: any
    }
    }
    find: {
      /** 分页查询模型配置列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; provider?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询模型详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取模型下拉选项 */
      post: {
      body: { providers?: string[] }
      return: any
    }
    }
    typesOptions: {
      /** 获取模型类型下拉选项 */
      post: { return: any }
    }
    modelProviderOptions: {
      /** 获取模型供应商下拉选项 */
      post: { return: any }
    }
    tagsOptions: {
      /** 获取模型标签下拉选项 */
      post: { return: any }
    }
  }
  prompts: {
    create: {
      /** 创建新提示词 */
      post: {
      body: { name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }
      return: any
    }
    }
    delete: {
      /** 删除提示词 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新提示词内容 */
      post: {
      body: { id: string; name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }
      return: any
    }
    }
    find: {
      /** 分页查询提示词列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; value?: string; version?: number; modelId?: string; providerId?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询提示词详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取提示词下拉选项 */
      post: { return: any }
    }
    run: {
      /** 基于提示词模板进行 AI 补全（含计费） */
      post: {
      body: { promptId: string; promptVars: { key: string; value: unknown }[]; model: string; max_tokens?: number; temperature?: number; service_tier?: string; billing_plan?: "online_standard" | "online_low_latency" | "batch"; subjectUserId?: string }
      return: any
    }
      models: {
        /** 获取指定提示词可用的模型列表 */
        post: {
      body: { promptId: string }
      return: any
    }
      }
    }
  }
  dashscope: {
    'compatible-mode': {
      v1: {
        chat: {
          completions: {
            /** 原样代理 DashScope compatible-mode /chat/completions，并统一加登录态、额度和计费 */
            post: {
      body: Record<string, unknown>
      return: any
    }
          }
        }
      }
    }
    api: {
      v1: {
        services: {
          aigc: {
            'text-generation': {
              generation: {
                /** 原样代理 DashScope 原生 text-generation，并统一加登录态、额度和计费 */
                post: {
      body: Record<string, unknown>
      return: any
    }
              }
            }
            'multimodal-generation': {
              generation: {
                /** 原样代理 DashScope 原生 multimodal-generation，并统一加登录态、额度和计费 */
                post: {
      body: Record<string, unknown>
      return: any
    }
              }
            }
          }
        }
      }
    }
  }
  deepseek: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 DeepSeek /chat/completions，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
    }
  }
  openrouter: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 OpenRouter /chat/completions，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
    }
  }
  openai: {
    v1: {
      responses: {
        /** 原样代理 OpenAI /responses，并统一加登录态、额度和计费 */
        post: {
      body: Record<string, unknown>
      return: any
    }
      }
      chat: {
        completions: {
          /** 原样代理 OpenAI /chat/completions，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
      images: {
        generations: {
          /** 原样代理 OpenAI /images/generations（DALL·E 按张 · GPT Image 按 token） */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
        edits: {
          /** 原样代理 OpenAI /images/edits（GPT Image 按 token · multipart） */
          post: { return: any }
        }
      }
    }
  }
  anthropic: {
    v1: {
      messages: {
        /** 原样代理 Anthropic /messages，并统一加登录态、额度和计费 */
        post: {
      body: Record<string, unknown>
      return: any
    }
      }
    }
  }
  gemini: {
    v1beta: {
      models: {
        ':id': {
          /** 原样代理 Gemini /models/{model}:generateContent 等接口，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      params: { modelAction: string }
      return: any
    }
        }
      }
    }
  }
  glm: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 GLM /chat/completions，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
    }
  }
  grok: {
    v1: {
      responses: {
        /** 通过 LLM Proxy 原样代理 Grok /responses，并统一加登录态、额度和计费 */
        post: {
      body: Record<string, unknown>
      return: any
    }
      }
      chat: {
        completions: {
          /** 通过 LLM Proxy 原样代理 Grok /chat/completions，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
      images: {
        generations: {
          /** 通过 LLM Proxy 原样代理 Grok /images/generations，并按张计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
      videos: {
        generations: {
          /** 通过 LLM Proxy 代理 Grok /videos/generations，提交任务不扣费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
        ':id': {
          /** 通过 LLM Proxy 转发 Grok /videos/{request_id}，视频生成成功后按秒扣费 */
          get: {
      params: { requestId: string }
      return: any
    }
        }
      }
    }
  }
  moonshot: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 Moonshot /chat/completions，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
    }
  }
  minimax: {
    anthropic: {
      v1: {
        messages: {
          /** 原样代理 MiniMax Anthropic /messages，并统一加登录态、额度和计费 */
          post: {
      body: Record<string, unknown>
      return: any
    }
        }
      }
    }
  }
  volcengine: {
    ark: {
      api: {
        v3: {
          responses: {
            /** 原样代理火山方舟原厂 /api/v3/responses，并统一加登录态、额度和计费 */
            post: {
      body: Record<string, unknown>
      return: any
    }
          }
          chat: {
            completions: {
              /** 原样代理火山方舟原厂 /api/v3/chat/completions，并统一加登录态、额度和计费 */
              post: {
      body: Record<string, unknown>
      return: any
    }
            }
          }
        }
        plan: {
          v3: {
            chat: {
              completions: {
                /** 平台暂未开放 Agent Plan 官方线路 */
                post: {
      body: Record<string, unknown>
      return: any
    }
              }
            }
          }
          v1: {
            messages: {
              /** 平台暂未开放 Agent Plan 官方线路 */
              post: {
      body: Record<string, unknown>
      return: any
    }
            }
          }
        }
        coding: {
          v3: {
            chat: {
              completions: {
                /** 平台暂未开放 Coding Plan 官方线路 */
                post: {
      body: Record<string, unknown>
      return: any
    }
              }
            }
          }
          v1: {
            messages: {
              /** 平台暂未开放 Coding Plan 官方线路 */
              post: {
      body: Record<string, unknown>
      return: any
    }
            }
          }
        }
      }
    }
  }
  promptsHistory: {
    find: {
      /** 分页查询提示词历史记录 */
      post: {
      body: { current: number; pageSize: number; where: { promptId?: string; value?: string; version?: number } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询提示词历史详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取提示词历史版本下拉选项 */
      post: {
      body: { promptId: string }
      return: any
    }
    }
    rollback: {
      /** 将提示词回滚到指定历史版本 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  promptTestData: {
    create: {
      /** 创建提示词测试数据 */
      post: {
      body: { name: string; value: string; description: string }
      return: any
    }
    }
    delete: {
      /** 删除提示词测试数据 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新提示词测试数据 */
      post: {
      body: { id: string; name: string; value: string; description: string }
      return: any
    }
    }
    find: {
      /** 分页查询提示词测试数据列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; value?: string; modelId?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询提示词测试数据详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取提示词测试数据下拉选项 */
      post: { return: any }
    }
  }
  asr: {
    create: {
      /** 创建新的 ASR 任务 */
      post: {
      body: { audio: { url: string; format: "wav" | "mp3" }; request: { enableItn: boolean; enablePunc: boolean; enableDdc: boolean; enableSpeakerInfo: boolean; enableChannelSplit: boolean; showUtterances: boolean; vadSegment: boolean; context?: unknown }; subjectUserId?: string }
      return: any
    }
    }
    delete: {
      /** 删除 ASR 任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询 ASR 任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询单条 ASR 任务详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    status: {
      /** 查询 ASR 任务处理状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取 ASR 任务状态下拉选项 */
        post: { return: any }
      }
    }
  }
  asrStream: {
    session: {
      create: {
        /** 创建会话并返回平台 WS 地址与一次性 ticket（客户端不持有火山密钥） */
        post: {
      body: { subjectUserId?: string }
      return: any
    }
      }
      complete: {
        /** 提交识别时长并完成流式 ASR 扣费；durationMs=0 仅关闭会话不扣费 */
        post: {
      body: { id: string; durationMs: number }
      return: any
    }
      }
    }
    find: {
      /** 分页查询流式 ASR 计费会话 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; sessionId?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询流式 ASR 计费会话 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除流式 ASR 计费会话记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  tts: {
    create: {
      /** 创建新的 TTS 任务；默认 V3 单向流式，长文本需显式传 synthesisMode=longText */
      post: {
      body: { voiceKind: "official" | "clone" | "design"; voiceType: string; text: string; encoding?: "wav"; synthesisMode?: "unidirectional" | "longText"; subjectUserId?: string; explicitMark?: boolean }
      return: any
    }
    }
    status: {
      /** 查询长文本 TTS 任务处理状态（仅 synthesisMode=longText） */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除 TTS 任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询 TTS 任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; voiceKind?: "official" | "clone" | "design"; voiceType?: string; text?: string; status?: "running" | "success" | "failure" } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询 TTS 任务详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取 TTS 任务状态下拉选项 */
        post: { return: any }
      }
    }
  }
  si: {
    create: {
      /** 创建新的语音转语音任务（ASR → 翻译 → TTS） */
      post: {
      body: { audios: ({ audioFormat: "wav" | "mp3" | "ogg" | "m4a" | "aac" | "pcm"; audioUrl: string; text?: string })[]; voiceKind: "official" | "clone" | "design"; voiceType: string; targetLanguage: string; subjectUserId?: string }
      return: any
    }
    }
    voiceTarget: {
      /** 根据所选音色返回支持的目标语言列表与默认值 */
      post: {
      body: { voiceKind: "official" | "clone" | "design"; voiceType: string }
      return: any
    }
    }
    status: {
      /** 查询语音转语音任务当前状态与结果 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除语音转语音任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询语音转语音任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; speakerID?: string; detectedSourceLanguage?: string; targetLanguage?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询语音转语音任务详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  realtimeSpeech: {
    session: {
      create: {
        /** 创建实时语音交互会话（complete 时扣费） */
        post: {
      body: { language?: string; modelType?: 0 | 1; subjectUserId?: string }
      return: any
    }
      }
      complete: {
        /** 提交上游 usage 并完成实时语音扣费 */
        post: {
      body: { id: string; usage: { inputAudioTokens: number; outputTextTokens: number; outputAudioTokens: number; inputAudioCachedTokens?: number } }
      return: any
    }
      }
    }
    find: {
      /** 分页查询实时语音会话 */
      post: {
      body: { current: number; pageSize: number; where: { sessionId?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询实时语音会话详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  copyVoice: {
    create: {
      /** 选择已购买音色槽位创建声音复刻资产 */
      post: {
      body: { name: string; tags: string[]; voiceSlotId: string; description?: string; subjectUserId?: string }
      return: any
    }
    }
    update: {
      /** 更新声音复刻信息 */
      post: {
      body: { id: string; name: string; tags: string[]; description?: string }
      return: any
    }
    }
    find: {
      /** 分页查询声音复刻任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; name?: string; speakerID?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询声音复刻详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取声音复刻下拉选项 */
      post: { return: any }
      status: {
        /** 获取声音复刻状态下拉选项 */
        post: { return: any }
      }
    }
    status: {
      /** 查询声音复刻的训练状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
  }
  voiceSlots: {
    create: {
      /** 统一购买音色槽位，后续可绑定到声音复刻或音色设计 */
      post: {
      body: { name: string; tags: string[]; times: number; quantity?: number; description?: string; subjectUserId?: string }
      return: any
    }
    }
    renew: {
      /** 统一续费音色槽位 */
      post: {
      body: { id: string; times: number }
      return: any
    }
    }
    refresh: {
      /** 从火山控制台同步槽位状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询统一音色槽位 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; name?: string; speakerID?: string; status?: string; usageType?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询音色槽位详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取未绑定且已交付的音色槽位选项 */
      post: {
      body: { usageType?: "copyVoice" | "voiceDesign" }
      return: any
    }
      status: {
        /** 获取音色槽位状态下拉选项 */
        post: { return: any }
      }
    }
  }
  voiceDesign: {
    create: {
      /** 选择已购买音色槽位创建音色设计资产 */
      post: {
      body: { name: string; tags: string[]; voiceSlotId: string; description?: string; subjectUserId?: string }
      return: any
    }
    }
    design: {
      /** 基于文本/图片提示词设计音色并生成试听 */
      post: {
      body: { id: string; previewText: string; textPrompt?: string; language?: 0 | 1; imagePrompt?: { imageUrl?: string; imageBytes?: string } }
      return: any
    }
    }
    update: {
      /** 更新音色设计名称、标签与描述 */
      post: {
      body: { id: string; name: string; tags: string[]; description?: string }
      return: any
    }
    }
    find: {
      /** 分页查询音色设计任务 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; name?: string; speakerID?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询音色设计详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    status: {
      /** 从上游刷新 SpeakerID 状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取音色设计下拉选项 */
      post: { return: any }
      status: {
        /** 获取音色设计状态下拉选项 */
        post: { return: any }
      }
    }
  }
  voiceTypes: {
    create: {
      /** 创建新音色类型 */
      post: {
      body: { name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }
      return: any
    }
    }
    delete: {
      /** 删除音色类型 */
      post: {
      body: { id: string }
      return: any
    }
    }
    update: {
      /** 更新音色信息 */
      post: {
      body: { id: string; name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }
      return: any
    }
    }
    find: {
      /** 分页查询音色类型列表 */
      post: {
      body: { current: number; pageSize: number; where: { name?: string; value?: string; version?: number; modelId?: string; providerId?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询音色详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      /** 获取音色下拉选项 */
      post: {
      body: { voiceKind?: "official" | "clone" | "design"; category?: string; resourceId?: string; language?: string }
      return: any
    }
      categories: {
        /** 聚合 ListSpeakers 返回的分类列表 */
        post: { return: any }
      }
    }
  }
  copyVoiceTrains: {
    create: {
      /** 创建新的声音复刻训练任务 */
      post: {
      body: { copyVoiceId: string; audio: { audioFormat: "wav" | "mp3" | "ogg" | "m4a" | "aac" | "pcm"; audioUrl: string; text?: string; extraParams?: { demoText?: string; enableAudioDenoise?: boolean; disableVolumeNormalization?: boolean } }; language: number }
      return: any
    }
    }
    find: {
      /** 分页查询声音训练任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { copyVoiceId?: string; language?: number; status?: number } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询声音训练任务详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取声音训练状态下拉选项 */
        post: { return: any }
      }
      language: {
        /** 获取声音训练语言下拉选项 */
        post: { return: any }
      }
    }
  }
  imageGeneration: {
    create: {
      /** 创建新的图片生成任务（火山方舟，后台异步处理） */
      post: {
      body: { model: string; prompt: string; sizeType?: "resolution" | "pixel"; size?: "1K" | "2K" | "3K" | "4K"; width?: number; height?: number; watermark?: boolean; outputFormat?: "png" | "jpeg"; referenceImageUrls?: string[]; sequentialImageGeneration?: "disabled" | "auto"; maxImages?: number; subjectUserId?: string }
      return: any
    }
    }
    retry: {
      /** 将失败且无产出文件的图片生成任务重新入队处理 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除图片生成任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询图片生成任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询图片生成任务详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取图片生成任务状态下拉选项 */
        post: { return: any }
      }
      model: {
        /** 获取豆包 Seedream 图片模型下拉选项 */
        post: { return: any }
      }
    }
  }
  videoGeneration: {
    create: {
      /** 创建新的视频生成任务（提交不扣费，请轮询 /status） */
      post: {
      body: { model?: string; prompt: string; negativePrompt?: string; aspectRatio?: "16:9" | "9:16" | "1:1"; resolution?: "720p" | "1080p"; duration?: 4 | 6 | 8; personGeneration?: string; numberOfVideos?: number; seed?: number; subjectUserId?: string }
      return: any
    }
    }
    status: {
      /** 查询 Veo 任务状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除视频生成任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询视频生成任务列表 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询视频生成任务详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    refresh: {
      /** 刷新视频生成任务状态（不扣费） */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取视频生成任务状态下拉选项 */
        post: { return: any }
      }
      model: {
        /** 获取 Google Veo 视频模型下拉选项 */
        post: { return: any }
      }
    }
    progress: {
      ':id': {
        /** 通过 SSE 实时获取视频生成任务进度（需登录，仅任务创建者可访问） */
        get: {
      params: { id: string }
      return: any
    }
      }
    }
  }
  seedanceVideoGeneration: {
    create: {
      /** 提交火山方舟 Seedance 异步视频任务 */
      post: {
      body: { model: string; content: unknown[]; ratio?: string; duration?: number; resolution?: string; watermark?: boolean; generate_audio?: boolean; seed?: number; service_tier?: string; subjectUserId?: string }
      return: any
    }
    }
    status: {
      /** 轮询火山方舟任务状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    refresh: {
      /** 轮询上游任务状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除 Seedance 视频任务记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询 Seedance 视频任务 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 查询单条 Seedance 视频任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取 Seedance 视频任务状态下拉选项 */
        post: { return: any }
      }
    }
  }
  mesh3dGeneration: {
    create: {
      /** 提交火山方舟 3D 异步生成任务 */
      post: {
      body: { model: string; content: unknown[]; subdivision_level?: string; file_format?: string; seed?: number; subjectUserId?: string }
      return: any
    }
    }
    status: {
      /** 轮询火山方舟 3D 任务状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    refresh: {
      /** 轮询上游 3D 任务状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除 3D 生成任务记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询 3D 生成任务 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string; supplierId?: string; model?: string } }
      return: any
    }
    }
    findOne: {
      /** 查询单条 3D 生成任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取 3D 生成任务状态下拉选项 */
        post: { return: any }
      }
    }
  }
  geminiImage: {
    create: {
      /** 经 LLM Proxy 异步生成 Gemini 图片（提交不扣费，请轮询 /status） */
      post: {
      body: { model?: string; prompt: string; negativePrompt?: string; aspectRatio?: string; numberOfImages?: number; personGeneration?: string; resolution?: string; referenceImageKey?: string; referenceImageMimeType?: string; subjectUserId?: string }
      return: any
    }
    }
    status: {
      /** 查询 Gemini 生图任务状态 */
      post: {
      body: { id: string }
      return: any
    }
    }
    delete: {
      /** 删除 Gemini 图片生成任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询 Gemini 图片列表 */
      post: {
      body: { pageSize: number; current: number; where?: { id?: string; prompt?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 根据 ID 查询 Gemini 图片详情 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取 Gemini 图片状态下拉选项 */
        post: { return: any }
      }
      model: {
        /** 获取 Gemini 图片模型下拉选项 */
        post: { return: any }
      }
      aspectRatio: {
        /** 获取 Gemini 图片宽高比下拉选项 */
        post: { return: any }
      }
      resolution: {
        /** 获取 Gemini 图片分辨率下拉选项 */
        post: { return: any }
      }
    }
  }
  billing: {
    balance: {
      /** 查询用户积分余额 */
      post: {
      body: { subjectUserId?: string }
      return: any
    }
    }
    estimate: {
      /** 根据 token 数量预估费用 */
      post: {
      body: { model: string; promptTokens: number; completionTokens: number }
      return: any
    }
    }
    usage: {
      stats: {
        /** 统计用户的 AI 使用情况 */
        post: {
      body: { userId?: string; model?: string; supplierId?: string; profileId?: string; protocolId?: string; startTime?: string; endTime?: string }
      return: any
    }
      }
      find: {
        /** 查询用户的 AI 使用记录 */
        post: {
      body: { userId?: string; model?: string; supplierId?: string; profileId?: string; protocolId?: string; billingRouteKey?: string; id?: string; requestId?: string; resourceId?: string; startTime?: string; endTime?: string; page?: number; pageSize?: number }
      return: any
    }
      }
    }
    trace: {
      resource: {
        /** 按 resourceId 查询用量与积分流水 */
        post: {
      body: { resourceId: string; serviceKey?: string }
      return: any
    }
      }
    }
  }
  modelCatalog: {
    suppliers: {
      find: {
        post: {
      body: { page?: number; pageSize?: number; keyword?: string; enabled?: boolean; supplierKind?: "agent_vendor" | "agent_proxy"; agentVendorOnly?: boolean; platformUpstream?: "direct" | "proxy_railway"; downstreamAccessMode?: "official" | "self_key"; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      options: {
        /** 筛选项、表单 Select 用供应商下拉 */
        post: {
      body: { enabled?: boolean; supplierKind?: "agent_vendor" | "agent_proxy"; agentVendorOnly?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      upsert: {
        post: {
      body: { supplierId: string; name: string; supplierKind: "agent_vendor" | "agent_proxy"; enabled?: boolean; description?: string; platformUpstream: "direct" | "proxy_railway"; downstreamAccessModes: ("official" | "self_key")[]; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      delete: {
        post: {
      body: { supplierId: string }
      return: any
    }
      }
    }
    productLines: {
      find: {
        post: {
      body: { page?: number; pageSize?: number; supplierId?: string; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps"; withStats?: boolean }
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
      body: { supplierId?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      create: {
        post: {
      body: { supplierId: string; productLineKey: string; label: string; artifactStorage?: { type: "none" | "object_storage"; required: boolean; targetId?: string }; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      update: {
        post: {
      body: { productLineId: string; label?: string; enabled?: boolean; artifactStorage?: { type: "none" | "object_storage"; required: boolean; targetId?: string }; accessScope?: "private" | "all_apps" }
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
    protocols: {
      find: {
        post: {
      body: { page?: number; pageSize?: number; supplierId?: string; keyword?: string; enabled?: boolean; chatRuntimeEnabled?: boolean; method?: "POST" | "GET"; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      listBySupplier: {
        post: {
      body: { supplierId: string; enabledOnly?: boolean }
      return: any
    }
      }
      create: {
        post: {
      body: { protocolId: string; supplierId: string; name: string; baseUrl: string; path: string; chatRuntimeProtocol?: string; method?: "POST" | "GET"; docUrl?: string; description?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      update: {
        post: {
      body: { protocolId: string; supplierId?: string; name?: string; baseUrl?: string; path?: string; chatRuntimeProtocol?: string; method?: "POST" | "GET"; docUrl?: string; description?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      delete: {
        post: {
      body: { protocolId: string }
      return: any
    }
      }
      supplierOptions: {
        /** 协议管理筛选用供应商全量（key/label） */
        post: { return: any }
      }
      protocolOptions: {
        /** 按供应商加载接入协议选项（key/label） */
        post: {
      body: { supplierId: string; enabledOnly?: boolean }
      return: any
    }
      }
    }
    profiles: {
      find: {
        post: {
      body: { page?: number; pageSize?: number; referenceVendor?: string; family?: string; tag?: string; keyword?: string; status?: "active" | "deprecated"; inputType?: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; outputType?: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      listBrief: {
        post: {
      body: { enabledOnly?: boolean }
      return: any
    }
      }
      referenceVendorOptions: {
        /** 模型信息筛选用原厂供应商全量（key/label） */
        post: {
      body: { enabledOnly?: boolean }
      return: any
    }
      }
      create: {
        post: {
      body: { profileId: string; referenceVendor: string; name: string; family?: string; tags?: string[]; description?: string; capabilities: { inputTypes: ("text" | "image" | "audio" | "video" | "embedding" | "mesh_3d")[]; outputType: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; rateLimits?: { tpmPerMinute?: number; rpmPerMinute?: number; qpmPerMinute?: number; ipmPerMinute?: number; maxConcurrency?: number }; text?: { contextWindow?: number; maxInputTokens?: number; maxOutputTokens?: number; maxThinkingTokens?: number }; image?: { minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number; maxImagesPerRequest?: number; supportedAspectRatios?: string[]; supportsInpainting?: boolean }; video?: { supportedResolutions?: string[]; maxFps?: number; maxDurationSeconds?: number; minDurationSeconds?: number; supportedAspectRatios?: string[]; supportsImageToVideo?: boolean; supportsVideoExtend?: boolean }; mesh3d?: { supportsImageTo3d?: boolean; outputFormats?: string[]; maxPolygons?: number }; speech?: { mode: "tts" | "asr"; billingMode?: "token_io" | "inference_chars" | "inference_hour" | "realtime_duplex" }; embedding?: { contextWindow?: number; dimensions?: number; maxInputTokens?: number; maxBatchSize?: number; normalization?: "l2" | "none" }; webSearchDetail?: { maxResults?: number }; thinking?: boolean; structuredOutput?: boolean; contextCache?: boolean; onlineInference?: boolean; lowLatencyInference?: boolean; batchInference?: boolean; fineTuning?: boolean; toolUse?: boolean; webSearch?: boolean; knowledgeBase?: boolean; mcp?: boolean }; status?: "active" | "deprecated"; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      update: {
        post: {
      body: { profileId: string; referenceVendor?: string; name?: string; family?: string; tags?: string[]; description?: string; capabilities?: { inputTypes: ("text" | "image" | "audio" | "video" | "embedding" | "mesh_3d")[]; outputType: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; rateLimits?: { tpmPerMinute?: number; rpmPerMinute?: number; qpmPerMinute?: number; ipmPerMinute?: number; maxConcurrency?: number }; text?: { contextWindow?: number; maxInputTokens?: number; maxOutputTokens?: number; maxThinkingTokens?: number }; image?: { minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number; maxImagesPerRequest?: number; supportedAspectRatios?: string[]; supportsInpainting?: boolean }; video?: { supportedResolutions?: string[]; maxFps?: number; maxDurationSeconds?: number; minDurationSeconds?: number; supportedAspectRatios?: string[]; supportsImageToVideo?: boolean; supportsVideoExtend?: boolean }; mesh3d?: { supportsImageTo3d?: boolean; outputFormats?: string[]; maxPolygons?: number }; speech?: { mode: "tts" | "asr"; billingMode?: "token_io" | "inference_chars" | "inference_hour" | "realtime_duplex" }; embedding?: { contextWindow?: number; dimensions?: number; maxInputTokens?: number; maxBatchSize?: number; normalization?: "l2" | "none" }; webSearchDetail?: { maxResults?: number }; thinking?: boolean; structuredOutput?: boolean; contextCache?: boolean; onlineInference?: boolean; lowLatencyInference?: boolean; batchInference?: boolean; fineTuning?: boolean; toolUse?: boolean; webSearch?: boolean; knowledgeBase?: boolean; mcp?: boolean }; status?: "active" | "deprecated"; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      delete: {
        post: {
      body: { profileId: string }
      return: any
    }
      }
    }
    offerings: {
      supplierOptions: {
        /** 管理后台筛选用供应商全量（key/label） */
        post: { return: any }
      }
      profileOptions: {
        /** 管理后台筛选用模型信息全量（key/label） */
        post: { return: any }
      }
      modelOptions: {
        /** 管理后台筛选用计费标识全量（key/label/value，支持联动筛选） */
        post: {
      body: { supplierId?: string; profileId?: string; protocolId?: string; productLineId?: string; billingRouteKey?: string; tag?: string; enabled?: boolean }
      return: any
    }
      }
    }
    models: {
      find: {
        post: {
      body: { page?: number; pageSize?: number; profileId?: string; referenceVendor?: string; supplierId?: string; supplierKind?: "agent_vendor" | "agent_proxy"; protocolId?: string; tag?: string; productLineId?: string; billingRouteKey?: string; keyword?: string; enabled?: boolean; platformAvailable?: boolean; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      unconfigured: {
        post: {
      body: { supplierId?: string; supplierKind?: "agent_vendor" | "agent_proxy" }
      return: any
    }
      }
      create: {
        post: {
      body: { profileId: string; supplierId: string; productLineId: string; protocolId: string; providerModelId: string; name?: string; version?: string; status?: "active" | "deprecated"; enabled?: boolean; description?: string; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      update: {
        post: {
      body: { modelId: string; supplierId?: string; profileId?: string; productLineId?: string; protocolId?: string; providerModelId?: string; name?: string; version?: string; status?: "active" | "deprecated"; enabled?: boolean; description?: string; accessScope?: "private" | "all_apps" }
      return: any
    }
      }
      delete: {
        post: {
      body: { modelId: string }
      return: any
    }
      }
    }
    chat: {
      supplierOptions: {
        /** 获取下游应用对话模型设置可用的供应商（与 Ones 已启用 aiSupplier 列表一致） */
        post: { return: any }
      }
      modelOptions: {
        /** 获取下游应用可用的对话模型目录项（已启用 text_generation） */
        post: {
      body: { supplierIds?: string[] }
      return: any
    }
      }
      integrationExport: {
        /** 按 offeringModelId 生成 LLMConfig 片段与下游 API 说明，供 Ones 复制或调试 */
        post: {
      body: { offeringModelId: string }
      return: any
    }
      }
      reloadRuntime: {
        /** 目录或 Key 变更后，从 Mongo 重新编译 /agent/* 可用模型（无需重启进程） */
        post: { return: any }
      }
    }
    prompt: {
      supplierOptions: {
        /** Prompt 模块：筛选平台 Runtime 已就绪的文本模型供应商 */
        post: { return: any }
      }
      modelOptions: {
        /** Prompt 模块：从平台 Runtime 目录筛选文本模型（offering modelId + providerModelId） */
        post: {
      body: { supplierIds?: string[] }
      return: any
    }
      }
    }
  }
  billingCatalog: {
    suppliers: {
      options: {
        /** 筛选项、表单 Select 用供应商下拉 */
        post: {
      body: { enabled?: boolean; supplierKind?: "agent_vendor" | "agent_proxy"; agentVendorOnly?: boolean }
      return: any
    }
      }
    }
    models: {
      find: {
        post: {
      body: { page?: number; pageSize?: number; supplierId?: string; profileId?: string; protocolId?: string; tag?: string; keyword?: string; enabled?: boolean }
      return: any
    }
      }
    }
    billingEntries: {
      find: {
        /** 按 supplier+profile 聚合的价表列表 */
        post: {
      body: { page?: number; pageSize?: number; supplierId?: string; profileId?: string; productLine?: "" | "text" | "multimodal" | "image_gen" | "video_gen" | "mesh_3d" | "embedding" | "speech_tts" | "speech_voice_clone" | "speech_voice_design" | "speech_asr_file" | "speech_asr_stream" | "speech_si" | "speech_realtime_duplex"; keyword?: string; pricingConfigured?: boolean; billable?: boolean }
      return: any
    }
      }
      unconfigured: {
        post: {
      body: { supplierId?: string; productLine?: "" | "text" | "multimodal" | "image_gen" | "video_gen" | "mesh_3d" | "embedding" | "speech_tts" | "speech_voice_clone" | "speech_voice_design" | "speech_asr_file" | "speech_asr_stream" | "speech_si" | "speech_realtime_duplex"; keyword?: string }
      return: any
    }
      }
      findOne: {
        post: {
      body: { supplierId: string; profileId: string }
      return: any
    }
      }
      statuses: {
        post: {
      body: { identities?: { supplierId: string; profileId: string }[] }
      return: any
    }
      }
    }
    modelPricing: {
      delete: {
        post: {
      body: { supplierId: string; profileId: string }
      return: any
    }
      }
    }
    builtinServices: {
      options: {
        /** 只读内置服务与价目表 catalog */
        post: {
      body: { group?: "ai" | "storage" | "platform" }
      return: any
    }
      }
    }
    exchangeRate: {
      findOne: {
        post: { return: any }
      }
      update: {
        post: {
      body: { usdToCny: number }
      return: any
    }
      }
    }
  }
  embeddings: {
    create: {
      /** 将文本或图/视频多模态输入转换为向量（豆包 doubao-embedding-vision-250615），含计费 */
      post: {
      body: { model?: string; input?: string; inputs?: ({ type: "text"; text: string } | { type: "image_url"; image_url: { url: string } } | { type: "video_url"; video_url: { url: string } })[]; dimensions?: number; instructions?: string; subjectUserId?: string }
      return: any
    }
    }
    delete: {
      /** 删除向量生成任务记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询向量生成任务 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; input?: string; supplierId?: string; model?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 查询单条向量生成任务 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      status: {
        /** 获取向量任务状态下拉选项 */
        post: { return: any }
      }
    }
  }
  webSearch: {
    create: {
      /** 同步调用 Tavily / 智谱 / 豆包搜索并按次计费（不经队列） */
      post: {
      body: { provider: string; query: string; count?: number; engine?: string; recencyFilter?: string; domainFilter?: string; contentSize?: string; subjectUserId?: string }
      return: any
    }
    }
    delete: {
      /** 删除联网搜索任务记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    find: {
      /** 分页查询联网搜索记录 */
      post: {
      body: { current: number; pageSize: number; where: { id?: string; provider?: string; query?: string; status?: string } }
      return: any
    }
    }
    findOne: {
      /** 查询单条联网搜索记录 */
      post: {
      body: { id: string }
      return: any
    }
    }
    options: {
      provider: {
        /** 列出支持的联网搜索提供商 */
        post: { return: any }
      }
      engine: {
        /** 智谱 Web Search 引擎列表 */
        post: {
      body: { provider?: string }
      return: any
    }
      }
      status: {
        /** 成功/失败 */
        post: { return: any }
      }
    }
  }
  internal: {
    queue: {
      ai: {
        'image-sync': {
          /** 补偿 Seedream/Gemini 图片任务 processing 超时恢复和扣费失败记录 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'image-seedream-process': {
          /** 处理单个 Seedream 图片生成任务 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }
      return: any
    }
        }
        'image-gemini-process': {
          /** 处理单个 Gemini 图片生成任务 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }
      return: any
    }
        }
        'video-sync': {
          /** 补偿 Veo/Seedance 等视频任务 processing 超时恢复和扣费失败记录 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'video-veo-process': {
          /** 处理单个 Veo 视频生成任务 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }
      return: any
    }
        }
        'speech-sync': {
          /** 同步 TTS、ASR、声音克隆和槽位交付任务状态 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
      return: any
    }
        }
        'speech-si-process': {
          /** 处理单个语音转语音任务 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }
      return: any
    }
        }
        'billing-retry': {
          /** 补偿 AI 任务产物已就绪但扣费失败的记录 */
          post: {
      body: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }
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
  agent: {
    models: {
      /** 获取 Platform Agent 支持的模型列表（含定价信息） */
      get: (config?: RequestConfig) => RequestBuilder<any>
    }
    stream: {
      /** 发起流式 AI 对话请求（SSE），含计费 */
      post: (body?: { message?: string; images?: string[]; sessionId?: string; tools?: { name: string; description: string; parameters: { type: "object"; properties: Record<string, { type?: string; description?: string; properties?: Record<string, unknown>; items?: unknown; required?: string[]; enum?: unknown[]; default?: unknown }>; required?: string[]; description?: string } }[]; skillContents?: string[]; subjectUserId?: string; options?: { mode?: "agent" | "ask"; model?: string; enableWebSearch?: boolean; thinkingMode?: "enabled" | "disabled"; enabledTools?: string[]; autoRunConfig?: { mode?: "off" | "run-everything" | "approve-all" }; history?: ({ role: "user" | "assistant" | "system" | "tool"; content: string; tool_call_id?: string; tool_calls?: { id: string; type: "function"; function: { name: string; arguments: string } }[] })[]; serviceTier?: string; billingPlan?: "online_standard" | "online_low_latency" | "batch" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    complete: {
      /** 创建 Agent 非流式补全请求（含计费），使用 ai-chat-core 统一引擎 */
      post: (body: { model: string; max_tokens?: number; temperature?: number; messages: ({ role: "user" | "assistant" | "system"; content: string | unknown[] })[]; service_tier?: string; billing_plan?: "online_standard" | "online_low_latency" | "batch"; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    cancel: {
      /** 取消正在进行的对话请求 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    sessions: {
      /** 获取当前用户的所有会话 */
      get: (config?: RequestConfig) => RequestBuilder<any>
      /** 创建新的聊天会话 */
      post: (body?: { title?: string; model?: string; mode?: "agent" | "ask"; webSearchEnabled?: boolean; thinkingEnabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      ':id': {
        /** 更新会话信息 */
        put: (body?: { title?: string; model?: string; mode?: "agent" | "ask"; webSearchEnabled?: boolean; thinkingEnabled?: boolean; hidden?: boolean }, config?: RequestConfig) => RequestBuilder<any>
        /** 删除会话及其所有消息 */
        delete: (config?: RequestConfig) => RequestBuilder<any>
        messages: {
          /** 获取会话的所有消息 */
          get: (config?: RequestConfig) => RequestBuilder<any>
          /** 保存聊天消息 */
          post: (body: { id?: string; role: "user" | "assistant"; content: string; images?: string[]; model?: string; mode?: string; webSearchEnabled?: boolean; thinkingEnabled?: boolean; steps?: string; operationIds?: string }, config?: RequestConfig) => RequestBuilder<any>
          after: {
            ':id': {
              /** 用于分叉：删除指定消息之后的所有消息 */
              delete: (config?: RequestConfig) => RequestBuilder<any>
            }
          }
        }
      }
    }
    messages: {
      ':id': {
        /** 更新消息内容（支持 usage、duration、operationIds），含归属验证 */
        put: (body?: { content?: string; steps?: string; operationIds?: string; usage?: string; duration?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    settings: {
      /** 获取用户的 Platform Agent 设置 */
      get: (config?: RequestConfig) => RequestBuilder<any>
      /** 更新用户的 Platform Agent 设置 */
      put: (body: { key: string; value: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  models: {
    create: {
      /** 创建新模型配置 */
      post: (body: { id: string; name: string; model: string; provider: string; description: string; contextLength: number; architecture: { modality: string; tokenizer: string; instructType: string }; pricing: { prompt: string; completion: string; image: string; request: string }; topProvider: { contextLength: number; maxCompletionTokens: number; isModerated: number }; perRequestLimits: string; proxyRouteValue: string; status: "enabled" | "disabled"; proxyRoutes: { value: string; baseURL: string; mappingModel: string }[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除模型配置 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新模型配置 */
      post: (body: { id: string; name: string; model: string; provider: string; description: string; contextLength: number; architecture: { modality: string; tokenizer: string; instructType: string }; pricing: { prompt: string; completion: string; image: string; request: string }; topProvider: { contextLength: number; maxCompletionTokens: number; isModerated: number }; perRequestLimits: string; proxyRouteValue: string; status: "enabled" | "disabled"; proxyRoutes: { value: string; baseURL: string; mappingModel: string }[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询模型配置列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; provider?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询模型详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取模型下拉选项 */
      post: (body?: { providers?: string[] }, config?: RequestConfig) => RequestBuilder<any>
    }
    typesOptions: {
      /** 获取模型类型下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    modelProviderOptions: {
      /** 获取模型供应商下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    tagsOptions: {
      /** 获取模型标签下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  prompts: {
    create: {
      /** 创建新提示词 */
      post: (body: { name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除提示词 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新提示词内容 */
      post: (body: { id: string; name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询提示词列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; value?: string; version?: number; modelId?: string; providerId?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询提示词详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取提示词下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
    run: {
      /** 基于提示词模板进行 AI 补全（含计费） */
      post: (body: { promptId: string; promptVars: { key: string; value: unknown }[]; model: string; max_tokens?: number; temperature?: number; service_tier?: string; billing_plan?: "online_standard" | "online_low_latency" | "batch"; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
      models: {
        /** 获取指定提示词可用的模型列表 */
        post: (body: { promptId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  dashscope: {
    'compatible-mode': {
      v1: {
        chat: {
          completions: {
            /** 原样代理 DashScope compatible-mode /chat/completions，并统一加登录态、额度和计费 */
            post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
          }
        }
      }
    }
    api: {
      v1: {
        services: {
          aigc: {
            'text-generation': {
              generation: {
                /** 原样代理 DashScope 原生 text-generation，并统一加登录态、额度和计费 */
                post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
              }
            }
            'multimodal-generation': {
              generation: {
                /** 原样代理 DashScope 原生 multimodal-generation，并统一加登录态、额度和计费 */
                post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
              }
            }
          }
        }
      }
    }
  }
  deepseek: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 DeepSeek /chat/completions，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  openrouter: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 OpenRouter /chat/completions，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  openai: {
    v1: {
      responses: {
        /** 原样代理 OpenAI /responses，并统一加登录态、额度和计费 */
        post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
      }
      chat: {
        completions: {
          /** 原样代理 OpenAI /chat/completions，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
      images: {
        generations: {
          /** 原样代理 OpenAI /images/generations（DALL·E 按张 · GPT Image 按 token） */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
        edits: {
          /** 原样代理 OpenAI /images/edits（GPT Image 按 token · multipart） */
          post: (config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  anthropic: {
    v1: {
      messages: {
        /** 原样代理 Anthropic /messages，并统一加登录态、额度和计费 */
        post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  gemini: {
    v1beta: {
      models: {
        ':id': {
          /** 原样代理 Gemini /models/{model}:generateContent 等接口，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  glm: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 GLM /chat/completions，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  grok: {
    v1: {
      responses: {
        /** 通过 LLM Proxy 原样代理 Grok /responses，并统一加登录态、额度和计费 */
        post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
      }
      chat: {
        completions: {
          /** 通过 LLM Proxy 原样代理 Grok /chat/completions，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
      images: {
        generations: {
          /** 通过 LLM Proxy 原样代理 Grok /images/generations，并按张计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
      videos: {
        generations: {
          /** 通过 LLM Proxy 代理 Grok /videos/generations，提交任务不扣费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
        ':id': {
          /** 通过 LLM Proxy 转发 Grok /videos/{request_id}，视频生成成功后按秒扣费 */
          get: (config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  moonshot: {
    v1: {
      chat: {
        completions: {
          /** 原样代理 Moonshot /chat/completions，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  minimax: {
    anthropic: {
      v1: {
        messages: {
          /** 原样代理 MiniMax Anthropic /messages，并统一加登录态、额度和计费 */
          post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
        }
      }
    }
  }
  volcengine: {
    ark: {
      api: {
        v3: {
          responses: {
            /** 原样代理火山方舟原厂 /api/v3/responses，并统一加登录态、额度和计费 */
            post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
          }
          chat: {
            completions: {
              /** 原样代理火山方舟原厂 /api/v3/chat/completions，并统一加登录态、额度和计费 */
              post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
            }
          }
        }
        plan: {
          v3: {
            chat: {
              completions: {
                /** 平台暂未开放 Agent Plan 官方线路 */
                post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
              }
            }
          }
          v1: {
            messages: {
              /** 平台暂未开放 Agent Plan 官方线路 */
              post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
            }
          }
        }
        coding: {
          v3: {
            chat: {
              completions: {
                /** 平台暂未开放 Coding Plan 官方线路 */
                post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
              }
            }
          }
          v1: {
            messages: {
              /** 平台暂未开放 Coding Plan 官方线路 */
              post: (body?: Record<string, unknown>, config?: RequestConfig) => RequestBuilder<any>
            }
          }
        }
      }
    }
  }
  promptsHistory: {
    find: {
      /** 分页查询提示词历史记录 */
      post: (body: { current: number; pageSize: number; where: { promptId?: string; value?: string; version?: number } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询提示词历史详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取提示词历史版本下拉选项 */
      post: (body: { promptId: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    rollback: {
      /** 将提示词回滚到指定历史版本 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  promptTestData: {
    create: {
      /** 创建提示词测试数据 */
      post: (body: { name: string; value: string; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除提示词测试数据 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新提示词测试数据 */
      post: (body: { id: string; name: string; value: string; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询提示词测试数据列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; value?: string; modelId?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询提示词测试数据详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取提示词测试数据下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
    }
  }
  asr: {
    create: {
      /** 创建新的 ASR 任务 */
      post: (body: { audio: { url: string; format: "wav" | "mp3" }; request: { enableItn: boolean; enablePunc: boolean; enableDdc: boolean; enableSpeakerInfo: boolean; enableChannelSplit: boolean; showUtterances: boolean; vadSegment: boolean; context?: unknown }; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 ASR 任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询 ASR 任务列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询单条 ASR 任务详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 查询 ASR 任务处理状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取 ASR 任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  asrStream: {
    session: {
      create: {
        /** 创建会话并返回平台 WS 地址与一次性 ticket（客户端不持有火山密钥） */
        post: (body?: { subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      complete: {
        /** 提交识别时长并完成流式 ASR 扣费；durationMs=0 仅关闭会话不扣费 */
        post: (body: { id: string; durationMs: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    find: {
      /** 分页查询流式 ASR 计费会话 */
      post: (body: { current: number; pageSize: number; where: { id?: string; sessionId?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询流式 ASR 计费会话 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除流式 ASR 计费会话记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  tts: {
    create: {
      /** 创建新的 TTS 任务；默认 V3 单向流式，长文本需显式传 synthesisMode=longText */
      post: (body: { voiceKind: "official" | "clone" | "design"; voiceType: string; text: string; encoding?: "wav"; synthesisMode?: "unidirectional" | "longText"; subjectUserId?: string; explicitMark?: boolean }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 查询长文本 TTS 任务处理状态（仅 synthesisMode=longText） */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 TTS 任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询 TTS 任务列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; voiceKind?: "official" | "clone" | "design"; voiceType?: string; text?: string; status?: "running" | "success" | "failure" } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询 TTS 任务详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取 TTS 任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  si: {
    create: {
      /** 创建新的语音转语音任务（ASR → 翻译 → TTS） */
      post: (body: { audios: ({ audioFormat: "wav" | "mp3" | "ogg" | "m4a" | "aac" | "pcm"; audioUrl: string; text?: string })[]; voiceKind: "official" | "clone" | "design"; voiceType: string; targetLanguage: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    voiceTarget: {
      /** 根据所选音色返回支持的目标语言列表与默认值 */
      post: (body: { voiceKind: "official" | "clone" | "design"; voiceType: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 查询语音转语音任务当前状态与结果 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除语音转语音任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询语音转语音任务列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; speakerID?: string; detectedSourceLanguage?: string; targetLanguage?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询语音转语音任务详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  realtimeSpeech: {
    session: {
      create: {
        /** 创建实时语音交互会话（complete 时扣费） */
        post: (body?: { language?: string; modelType?: 0 | 1; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      complete: {
        /** 提交上游 usage 并完成实时语音扣费 */
        post: (body: { id: string; usage: { inputAudioTokens: number; outputTextTokens: number; outputAudioTokens: number; inputAudioCachedTokens?: number } }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    find: {
      /** 分页查询实时语音会话 */
      post: (body: { current: number; pageSize: number; where: { sessionId?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询实时语音会话详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  copyVoice: {
    create: {
      /** 选择已购买音色槽位创建声音复刻资产 */
      post: (body: { name: string; tags: string[]; voiceSlotId: string; description?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新声音复刻信息 */
      post: (body: { id: string; name: string; tags: string[]; description?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询声音复刻任务列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; name?: string; speakerID?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询声音复刻详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取声音复刻下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
      status: {
        /** 获取声音复刻状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
    status: {
      /** 查询声音复刻的训练状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
  }
  voiceSlots: {
    create: {
      /** 统一购买音色槽位，后续可绑定到声音复刻或音色设计 */
      post: (body: { name: string; tags: string[]; times: number; quantity?: number; description?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    renew: {
      /** 统一续费音色槽位 */
      post: (body: { id: string; times: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    refresh: {
      /** 从火山控制台同步槽位状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询统一音色槽位 */
      post: (body: { current: number; pageSize: number; where: { id?: string; name?: string; speakerID?: string; status?: string; usageType?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询音色槽位详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取未绑定且已交付的音色槽位选项 */
      post: (body?: { usageType?: "copyVoice" | "voiceDesign" }, config?: RequestConfig) => RequestBuilder<any>
      status: {
        /** 获取音色槽位状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  voiceDesign: {
    create: {
      /** 选择已购买音色槽位创建音色设计资产 */
      post: (body: { name: string; tags: string[]; voiceSlotId: string; description?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    design: {
      /** 基于文本/图片提示词设计音色并生成试听 */
      post: (body: { id: string; previewText: string; textPrompt?: string; language?: 0 | 1; imagePrompt?: { imageUrl?: string; imageBytes?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新音色设计名称、标签与描述 */
      post: (body: { id: string; name: string; tags: string[]; description?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询音色设计任务 */
      post: (body: { current: number; pageSize: number; where: { id?: string; name?: string; speakerID?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询音色设计详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 从上游刷新 SpeakerID 状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取音色设计下拉选项 */
      post: (config?: RequestConfig) => RequestBuilder<any>
      status: {
        /** 获取音色设计状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  voiceTypes: {
    create: {
      /** 创建新音色类型 */
      post: (body: { name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除音色类型 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    update: {
      /** 更新音色信息 */
      post: (body: { id: string; name: string; value: string; modelIds: string[]; promptTestDataIds: string[]; status: "enabled" | "disabled"; providers: string[]; description: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询音色类型列表 */
      post: (body: { current: number; pageSize: number; where: { name?: string; value?: string; version?: number; modelId?: string; providerId?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询音色详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      /** 获取音色下拉选项 */
      post: (body?: { voiceKind?: "official" | "clone" | "design"; category?: string; resourceId?: string; language?: string }, config?: RequestConfig) => RequestBuilder<any>
      categories: {
        /** 聚合 ListSpeakers 返回的分类列表 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  copyVoiceTrains: {
    create: {
      /** 创建新的声音复刻训练任务 */
      post: (body: { copyVoiceId: string; audio: { audioFormat: "wav" | "mp3" | "ogg" | "m4a" | "aac" | "pcm"; audioUrl: string; text?: string; extraParams?: { demoText?: string; enableAudioDenoise?: boolean; disableVolumeNormalization?: boolean } }; language: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询声音训练任务列表 */
      post: (body: { current: number; pageSize: number; where: { copyVoiceId?: string; language?: number; status?: number } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询声音训练任务详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取声音训练状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      language: {
        /** 获取声音训练语言下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  imageGeneration: {
    create: {
      /** 创建新的图片生成任务（火山方舟，后台异步处理） */
      post: (body: { model: string; prompt: string; sizeType?: "resolution" | "pixel"; size?: "1K" | "2K" | "3K" | "4K"; width?: number; height?: number; watermark?: boolean; outputFormat?: "png" | "jpeg"; referenceImageUrls?: string[]; sequentialImageGeneration?: "disabled" | "auto"; maxImages?: number; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    retry: {
      /** 将失败且无产出文件的图片生成任务重新入队处理 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除图片生成任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询图片生成任务列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询图片生成任务详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取图片生成任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      model: {
        /** 获取豆包 Seedream 图片模型下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  videoGeneration: {
    create: {
      /** 创建新的视频生成任务（提交不扣费，请轮询 /status） */
      post: (body: { model?: string; prompt: string; negativePrompt?: string; aspectRatio?: "16:9" | "9:16" | "1:1"; resolution?: "720p" | "1080p"; duration?: 4 | 6 | 8; personGeneration?: string; numberOfVideos?: number; seed?: number; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 查询 Veo 任务状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除视频生成任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询视频生成任务列表 */
      post: (body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询视频生成任务详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    refresh: {
      /** 刷新视频生成任务状态（不扣费） */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取视频生成任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      model: {
        /** 获取 Google Veo 视频模型下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
    progress: {
      ':id': {
        /** 通过 SSE 实时获取视频生成任务进度（需登录，仅任务创建者可访问） */
        get: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  seedanceVideoGeneration: {
    create: {
      /** 提交火山方舟 Seedance 异步视频任务 */
      post: (body: { model: string; content: unknown[]; ratio?: string; duration?: number; resolution?: string; watermark?: boolean; generate_audio?: boolean; seed?: number; service_tier?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 轮询火山方舟任务状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    refresh: {
      /** 轮询上游任务状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 Seedance 视频任务记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询 Seedance 视频任务 */
      post: (body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询单条 Seedance 视频任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取 Seedance 视频任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  mesh3dGeneration: {
    create: {
      /** 提交火山方舟 3D 异步生成任务 */
      post: (body: { model: string; content: unknown[]; subdivision_level?: string; file_format?: string; seed?: number; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 轮询火山方舟 3D 任务状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    refresh: {
      /** 轮询上游 3D 任务状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 3D 生成任务记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询 3D 生成任务 */
      post: (body: { current: number; pageSize: number; where: { id?: string; prompt?: string; status?: string; supplierId?: string; model?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询单条 3D 生成任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取 3D 生成任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  geminiImage: {
    create: {
      /** 经 LLM Proxy 异步生成 Gemini 图片（提交不扣费，请轮询 /status） */
      post: (body: { model?: string; prompt: string; negativePrompt?: string; aspectRatio?: string; numberOfImages?: number; personGeneration?: string; resolution?: string; referenceImageKey?: string; referenceImageMimeType?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    status: {
      /** 查询 Gemini 生图任务状态 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除 Gemini 图片生成任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询 Gemini 图片列表 */
      post: (body: { pageSize: number; current: number; where?: { id?: string; prompt?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 根据 ID 查询 Gemini 图片详情 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取 Gemini 图片状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      model: {
        /** 获取 Gemini 图片模型下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      aspectRatio: {
        /** 获取 Gemini 图片宽高比下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      resolution: {
        /** 获取 Gemini 图片分辨率下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  billing: {
    balance: {
      /** 查询用户积分余额 */
      post: (body?: { subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    estimate: {
      /** 根据 token 数量预估费用 */
      post: (body: { model: string; promptTokens: number; completionTokens: number }, config?: RequestConfig) => RequestBuilder<any>
    }
    usage: {
      stats: {
        /** 统计用户的 AI 使用情况 */
        post: (body?: { userId?: string; model?: string; supplierId?: string; profileId?: string; protocolId?: string; startTime?: string; endTime?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      find: {
        /** 查询用户的 AI 使用记录 */
        post: (body?: { userId?: string; model?: string; supplierId?: string; profileId?: string; protocolId?: string; billingRouteKey?: string; id?: string; requestId?: string; resourceId?: string; startTime?: string; endTime?: string; page?: number; pageSize?: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    trace: {
      resource: {
        /** 按 resourceId 查询用量与积分流水 */
        post: (body: { resourceId: string; serviceKey?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  modelCatalog: {
    suppliers: {
      find: {
        post: (body?: { page?: number; pageSize?: number; keyword?: string; enabled?: boolean; supplierKind?: "agent_vendor" | "agent_proxy"; agentVendorOnly?: boolean; platformUpstream?: "direct" | "proxy_railway"; downstreamAccessMode?: "official" | "self_key"; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      options: {
        /** 筛选项、表单 Select 用供应商下拉 */
        post: (body?: { enabled?: boolean; supplierKind?: "agent_vendor" | "agent_proxy"; agentVendorOnly?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      upsert: {
        post: (body: { supplierId: string; name: string; supplierKind: "agent_vendor" | "agent_proxy"; enabled?: boolean; description?: string; platformUpstream: "direct" | "proxy_railway"; downstreamAccessModes: ("official" | "self_key")[]; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        post: (body: { supplierId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    productLines: {
      find: {
        post: (body?: { page?: number; pageSize?: number; supplierId?: string; keyword?: string; enabled?: boolean; accessScope?: "private" | "all_apps"; withStats?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      findOne: {
        post: (body: { productLineId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      options: {
        /** 筛选项、表单 Select 用产品线下拉 */
        post: (body?: { supplierId?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      create: {
        post: (body: { supplierId: string; productLineKey: string; label: string; artifactStorage?: { type: "none" | "object_storage"; required: boolean; targetId?: string }; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        post: (body: { productLineId: string; label?: string; enabled?: boolean; artifactStorage?: { type: "none" | "object_storage"; required: boolean; targetId?: string }; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        post: (body: { productLineId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    protocols: {
      find: {
        post: (body?: { page?: number; pageSize?: number; supplierId?: string; keyword?: string; enabled?: boolean; chatRuntimeEnabled?: boolean; method?: "POST" | "GET"; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      listBySupplier: {
        post: (body: { supplierId: string; enabledOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      create: {
        post: (body: { protocolId: string; supplierId: string; name: string; baseUrl: string; path: string; chatRuntimeProtocol?: string; method?: "POST" | "GET"; docUrl?: string; description?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        post: (body: { protocolId: string; supplierId?: string; name?: string; baseUrl?: string; path?: string; chatRuntimeProtocol?: string; method?: "POST" | "GET"; docUrl?: string; description?: string; enabled?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        post: (body: { protocolId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      supplierOptions: {
        /** 协议管理筛选用供应商全量（key/label） */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      protocolOptions: {
        /** 按供应商加载接入协议选项（key/label） */
        post: (body: { supplierId: string; enabledOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    profiles: {
      find: {
        post: (body?: { page?: number; pageSize?: number; referenceVendor?: string; family?: string; tag?: string; keyword?: string; status?: "active" | "deprecated"; inputType?: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; outputType?: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      listBrief: {
        post: (body?: { enabledOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      referenceVendorOptions: {
        /** 模型信息筛选用原厂供应商全量（key/label） */
        post: (body?: { enabledOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      create: {
        post: (body: { profileId: string; referenceVendor: string; name: string; family?: string; tags?: string[]; description?: string; capabilities: { inputTypes: ("text" | "image" | "audio" | "video" | "embedding" | "mesh_3d")[]; outputType: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; rateLimits?: { tpmPerMinute?: number; rpmPerMinute?: number; qpmPerMinute?: number; ipmPerMinute?: number; maxConcurrency?: number }; text?: { contextWindow?: number; maxInputTokens?: number; maxOutputTokens?: number; maxThinkingTokens?: number }; image?: { minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number; maxImagesPerRequest?: number; supportedAspectRatios?: string[]; supportsInpainting?: boolean }; video?: { supportedResolutions?: string[]; maxFps?: number; maxDurationSeconds?: number; minDurationSeconds?: number; supportedAspectRatios?: string[]; supportsImageToVideo?: boolean; supportsVideoExtend?: boolean }; mesh3d?: { supportsImageTo3d?: boolean; outputFormats?: string[]; maxPolygons?: number }; speech?: { mode: "tts" | "asr"; billingMode?: "token_io" | "inference_chars" | "inference_hour" | "realtime_duplex" }; embedding?: { contextWindow?: number; dimensions?: number; maxInputTokens?: number; maxBatchSize?: number; normalization?: "l2" | "none" }; webSearchDetail?: { maxResults?: number }; thinking?: boolean; structuredOutput?: boolean; contextCache?: boolean; onlineInference?: boolean; lowLatencyInference?: boolean; batchInference?: boolean; fineTuning?: boolean; toolUse?: boolean; webSearch?: boolean; knowledgeBase?: boolean; mcp?: boolean }; status?: "active" | "deprecated"; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        post: (body: { profileId: string; referenceVendor?: string; name?: string; family?: string; tags?: string[]; description?: string; capabilities?: { inputTypes: ("text" | "image" | "audio" | "video" | "embedding" | "mesh_3d")[]; outputType: "text" | "image" | "audio" | "video" | "embedding" | "mesh_3d"; rateLimits?: { tpmPerMinute?: number; rpmPerMinute?: number; qpmPerMinute?: number; ipmPerMinute?: number; maxConcurrency?: number }; text?: { contextWindow?: number; maxInputTokens?: number; maxOutputTokens?: number; maxThinkingTokens?: number }; image?: { minWidth?: number; minHeight?: number; maxWidth?: number; maxHeight?: number; maxImagesPerRequest?: number; supportedAspectRatios?: string[]; supportsInpainting?: boolean }; video?: { supportedResolutions?: string[]; maxFps?: number; maxDurationSeconds?: number; minDurationSeconds?: number; supportedAspectRatios?: string[]; supportsImageToVideo?: boolean; supportsVideoExtend?: boolean }; mesh3d?: { supportsImageTo3d?: boolean; outputFormats?: string[]; maxPolygons?: number }; speech?: { mode: "tts" | "asr"; billingMode?: "token_io" | "inference_chars" | "inference_hour" | "realtime_duplex" }; embedding?: { contextWindow?: number; dimensions?: number; maxInputTokens?: number; maxBatchSize?: number; normalization?: "l2" | "none" }; webSearchDetail?: { maxResults?: number }; thinking?: boolean; structuredOutput?: boolean; contextCache?: boolean; onlineInference?: boolean; lowLatencyInference?: boolean; batchInference?: boolean; fineTuning?: boolean; toolUse?: boolean; webSearch?: boolean; knowledgeBase?: boolean; mcp?: boolean }; status?: "active" | "deprecated"; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        post: (body: { profileId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    offerings: {
      supplierOptions: {
        /** 管理后台筛选用供应商全量（key/label） */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      profileOptions: {
        /** 管理后台筛选用模型信息全量（key/label） */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      modelOptions: {
        /** 管理后台筛选用计费标识全量（key/label/value，支持联动筛选） */
        post: (body?: { supplierId?: string; profileId?: string; protocolId?: string; productLineId?: string; billingRouteKey?: string; tag?: string; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    models: {
      find: {
        post: (body?: { page?: number; pageSize?: number; profileId?: string; referenceVendor?: string; supplierId?: string; supplierKind?: "agent_vendor" | "agent_proxy"; protocolId?: string; tag?: string; productLineId?: string; billingRouteKey?: string; keyword?: string; enabled?: boolean; platformAvailable?: boolean; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      unconfigured: {
        post: (body?: { supplierId?: string; supplierKind?: "agent_vendor" | "agent_proxy" }, config?: RequestConfig) => RequestBuilder<any>
      }
      create: {
        post: (body: { profileId: string; supplierId: string; productLineId: string; protocolId: string; providerModelId: string; name?: string; version?: string; status?: "active" | "deprecated"; enabled?: boolean; description?: string; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        post: (body: { modelId: string; supplierId?: string; profileId?: string; productLineId?: string; protocolId?: string; providerModelId?: string; name?: string; version?: string; status?: "active" | "deprecated"; enabled?: boolean; description?: string; accessScope?: "private" | "all_apps" }, config?: RequestConfig) => RequestBuilder<any>
      }
      delete: {
        post: (body: { modelId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    chat: {
      supplierOptions: {
        /** 获取下游应用对话模型设置可用的供应商（与 Ones 已启用 aiSupplier 列表一致） */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      modelOptions: {
        /** 获取下游应用可用的对话模型目录项（已启用 text_generation） */
        post: (body?: { supplierIds?: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
      integrationExport: {
        /** 按 offeringModelId 生成 LLMConfig 片段与下游 API 说明，供 Ones 复制或调试 */
        post: (body: { offeringModelId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      reloadRuntime: {
        /** 目录或 Key 变更后，从 Mongo 重新编译 /agent/* 可用模型（无需重启进程） */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
    prompt: {
      supplierOptions: {
        /** Prompt 模块：筛选平台 Runtime 已就绪的文本模型供应商 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      modelOptions: {
        /** Prompt 模块：从平台 Runtime 目录筛选文本模型（offering modelId + providerModelId） */
        post: (body?: { supplierIds?: string[] }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  billingCatalog: {
    suppliers: {
      options: {
        /** 筛选项、表单 Select 用供应商下拉 */
        post: (body?: { enabled?: boolean; supplierKind?: "agent_vendor" | "agent_proxy"; agentVendorOnly?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    models: {
      find: {
        post: (body?: { page?: number; pageSize?: number; supplierId?: string; profileId?: string; protocolId?: string; tag?: string; keyword?: string; enabled?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    billingEntries: {
      find: {
        /** 按 supplier+profile 聚合的价表列表 */
        post: (body?: { page?: number; pageSize?: number; supplierId?: string; profileId?: string; productLine?: "" | "text" | "multimodal" | "image_gen" | "video_gen" | "mesh_3d" | "embedding" | "speech_tts" | "speech_voice_clone" | "speech_voice_design" | "speech_asr_file" | "speech_asr_stream" | "speech_si" | "speech_realtime_duplex"; keyword?: string; pricingConfigured?: boolean; billable?: boolean }, config?: RequestConfig) => RequestBuilder<any>
      }
      unconfigured: {
        post: (body?: { supplierId?: string; productLine?: "" | "text" | "multimodal" | "image_gen" | "video_gen" | "mesh_3d" | "embedding" | "speech_tts" | "speech_voice_clone" | "speech_voice_design" | "speech_asr_file" | "speech_asr_stream" | "speech_si" | "speech_realtime_duplex"; keyword?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      findOne: {
        post: (body: { supplierId: string; profileId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      statuses: {
        post: (body?: { identities?: { supplierId: string; profileId: string }[] }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    modelPricing: {
      delete: {
        post: (body: { supplierId: string; profileId: string }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    builtinServices: {
      options: {
        /** 只读内置服务与价目表 catalog */
        post: (body?: { group?: "ai" | "storage" | "platform" }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
    exchangeRate: {
      findOne: {
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      update: {
        post: (body: { usdToCny: number }, config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  embeddings: {
    create: {
      /** 将文本或图/视频多模态输入转换为向量（豆包 doubao-embedding-vision-250615），含计费 */
      post: (body?: { model?: string; input?: string; inputs?: ({ type: "text"; text: string } | { type: "image_url"; image_url: { url: string } } | { type: "video_url"; video_url: { url: string } })[]; dimensions?: number; instructions?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除向量生成任务记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询向量生成任务 */
      post: (body: { current: number; pageSize: number; where: { id?: string; input?: string; supplierId?: string; model?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询单条向量生成任务 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      status: {
        /** 获取向量任务状态下拉选项 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  webSearch: {
    create: {
      /** 同步调用 Tavily / 智谱 / 豆包搜索并按次计费（不经队列） */
      post: (body: { provider: string; query: string; count?: number; engine?: string; recencyFilter?: string; domainFilter?: string; contentSize?: string; subjectUserId?: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    delete: {
      /** 删除联网搜索任务记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    find: {
      /** 分页查询联网搜索记录 */
      post: (body: { current: number; pageSize: number; where: { id?: string; provider?: string; query?: string; status?: string } }, config?: RequestConfig) => RequestBuilder<any>
    }
    findOne: {
      /** 查询单条联网搜索记录 */
      post: (body: { id: string }, config?: RequestConfig) => RequestBuilder<any>
    }
    options: {
      provider: {
        /** 列出支持的联网搜索提供商 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
      engine: {
        /** 智谱 Web Search 引擎列表 */
        post: (body?: { provider?: string }, config?: RequestConfig) => RequestBuilder<any>
      }
      status: {
        /** 成功/失败 */
        post: (config?: RequestConfig) => RequestBuilder<any>
      }
    }
  }
  internal: {
    queue: {
      ai: {
        'image-sync': {
          /** 补偿 Seedream/Gemini 图片任务 processing 超时恢复和扣费失败记录 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'image-seedream-process': {
          /** 处理单个 Seedream 图片生成任务 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'image-gemini-process': {
          /** 处理单个 Gemini 图片生成任务 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'video-sync': {
          /** 补偿 Veo/Seedance 等视频任务 processing 超时恢复和扣费失败记录 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'video-veo-process': {
          /** 处理单个 Veo 视频生成任务 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'speech-sync': {
          /** 同步 TTS、ASR、声音克隆和槽位交付任务状态 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'speech-si-process': {
          /** 处理单个语音转语音任务 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { taskId: string } }, config?: RequestConfig) => RequestBuilder<any>
        }
        'billing-retry': {
          /** 补偿 AI 任务产物已就绪但扣费失败的记录 */
          post: (body?: { appId: string; queueKey: string; queueDefinitionId: string; taskRunId: string; queueServiceKey: string; context: { triggerSource: "manual" | "internal" | "scheduler" | "planner" | "retry"; actor: { type: "user" | "service" | "system" | "queue"; id?: string }; businessContext: { resourceType?: string; resourceId?: string; operation?: string }; traceContext: { requestId?: string; traceId?: string; parentTaskRunId?: string } } } & { payload: { scheduledAt?: string; source?: string; schedulerJobId?: string } }, config?: RequestConfig) => RequestBuilder<any>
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
