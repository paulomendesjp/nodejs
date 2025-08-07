import { Request, Response } from 'express';

export class ChallengeController {
  public hello = (req: Request, res: Response): void => {
    res.status(200).json({
      success: true,
      message: 'Hello from Node.js Challenge!',
      timestamp: new Date().toISOString()
    });
  };


  public status = (req: Request, res: Response): void => {
    res.status(200).json({
      success: true,
      message: 'Node.js application is running',
      version: process.version,
      platform: process.platform,
      architecture: process.arch,
      memory: process.memoryUsage(),
      timestamp: new Date().toISOString()
    });
  };
}
