import { Response } from 'express';
import { IMeta } from '../types/pagination.types';
import { logger } from './logger';

type IApiResponse<T> = {
  success: boolean;
  statusCode: number;
  message?: string;
  meta?: IMeta;
  data?: T;
};

const sendResponse = <T>(res: Response, data: IApiResponse<T>): void => {
  res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    meta: data.meta,
    data: data.data,
  });
};

export default sendResponse;
