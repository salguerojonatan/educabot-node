import { MetricsResponse } from "../models/metricsResponse"

export type TBooksServices = {
  GetMetrics: (author: string) => MetricsResponse
}