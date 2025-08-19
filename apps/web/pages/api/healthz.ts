import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    status: 'healthy',
    service: 'sunaai-lab-frontend',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
}
