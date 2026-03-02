import { z } from 'zod';

export const CopilotChatRequestSchema = z.object({
  message: z.string().min(1).max(10000),
  context: z.string().optional(),
  model: z.enum([
    'gpt-4.1',
    'gpt-4o',
    'gpt-5',
    'gpt-5-mini',
    'o3-mini',
    'o4-mini',
    'claude-3.5-sonnet',
    'claude-3.7-sonnet',
    'claude-sonnet-4',
    'gemini-2.0-flash-001',
    'gemini-2.5-pro',
  ]).optional(),
  temperature: z.number().min(0).max(2).optional()
});

export const CopilotExplainRequestSchema = z.object({
  code: z.string().min(1),
  language: z.string().optional(),
  context: z.string().optional(),
  model: CopilotChatRequestSchema.shape.model,
});

export const CopilotSuggestRequestSchema = z.object({
  prompt: z.string().min(1),
  language: z.string().optional(),
  context: z.string().optional(),
  maxSuggestions: z.number().min(1).max(10).optional(),
  model: CopilotChatRequestSchema.shape.model,
});

export const CopilotReviewRequestSchema = z.object({
  code: z.string().min(1),
  language: z.string().optional(),
  reviewType: z.enum(['security', 'performance', 'style', 'general']).optional(),
  model: CopilotChatRequestSchema.shape.model,
});

export const CopilotEmbedRequestSchema = z.object({
  input: z.string().min(1).max(10000),
  model: z.enum(['text-embedding-3-small', 'text-embedding-ada-002']).optional(),
});

export type CopilotChatRequest = z.infer<typeof CopilotChatRequestSchema>;
export type CopilotExplainRequest = z.infer<typeof CopilotExplainRequestSchema>;
export type CopilotSuggestRequest = z.infer<typeof CopilotSuggestRequestSchema>;
export type CopilotReviewRequest = z.infer<typeof CopilotReviewRequestSchema>;
export type CopilotEmbedRequest = z.infer<typeof CopilotEmbedRequestSchema>;

export interface CopilotResponse {
  content: string;
  model?: string;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export interface GitHubConfig {
  token?: string;
  appId?: string;
  privateKeyPath?: string;
  installationId?: string;
  org?: string;
}

export interface ServerConfig {
  github: GitHubConfig;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  debug: boolean;
  maxRequestsPerMinute: number;
}