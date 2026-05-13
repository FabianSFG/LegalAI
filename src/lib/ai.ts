import { supabase } from './supabase'

export interface GenerateContractParams {
  brief: string
  type: string
  jurisdiction: string
  tone: string
}

export interface AnalysisResult {
  riskScore: number
  summary: string
  issues: Array<{
    severity: 'high' | 'medium' | 'low'
    category: string
    description: string
  }>
  scores: {
    liability: number
    payment: number
    ip: number
    termination: number
  }
}

export interface CompareResult {
  summary: string
  changes: Array<{
    type: 'addition' | 'deletion' | 'modification'
    clauseName: string
    detail: string
  }>
}

async function callEdgeFunction<T>(
  fnName: string,
  payload: Record<string, unknown>
): Promise<T> {
  const { data, error } = await supabase.functions.invoke(fnName, {
    body: payload,
  })
  if (error) throw new Error(error.message)
  return data as T
}

export async function generateContract(
  params: GenerateContractParams
): Promise<string> {
  return callEdgeFunction<string>('generate-contract', params as unknown as Record<string, unknown>)
}

export async function analyzeContract(content: string): Promise<AnalysisResult> {
  return callEdgeFunction<AnalysisResult>('analyze-contract', { content })
}

export async function compareContracts(
  versionA: string,
  versionB: string
): Promise<CompareResult> {
  return callEdgeFunction<CompareResult>('compare-contracts', {
    versionA,
    versionB,
  })
}

export async function customizeClause(
  clause: string,
  instructions: string
): Promise<string> {
  return callEdgeFunction<string>('customize-clause', { clause, instructions })
}

export async function askAI(
  contract: string,
  question: string
): Promise<string> {
  return callEdgeFunction<string>('ask-ai', { contract, question })
}
