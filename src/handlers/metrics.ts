import { Request, Response } from 'express'
import { MetricsResponse } from '../models/metricsResponse.ts'
import { TBooksServices } from '../providers/booksServices.ts'



interface GetMetricsQuery {
  author?: string
}

const metricsHandler = (booksServices: TBooksServices) => {

  const get = async (req: Request<{}, {}, {}, GetMetricsQuery>, res: Response<MetricsResponse>) => {
    const { author } = req.query
    const response = await booksServices.GetMetrics(author ?? '');
    res.status(200).json(response)
  }

  return {
    get,
  }
}

export default metricsHandler
