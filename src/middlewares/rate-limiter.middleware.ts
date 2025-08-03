import rateLimit from 'express-rate-limit';
import { AppError } from '@/utils/error';
import { logger } from '@/utils/logger';

export const apiLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100,
	standardHeaders: true, 
	legacyHeaders: false, 
    message: 'Too many requests from this IP, please try again after 15 minutes.',
    handler: (req, res, next, options) => {
        logger.warn(`Rate limit exceeded for ${req.ip}: ${options.message}`);
        next(new AppError(options.message, options.statusCode));
    }
});

export const authLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 10,
	standardHeaders: true,
	legacyHeaders: false,
    message: 'Too many login/register attempts from this IP, please try again after 15 minutes.',
    handler: (req, res, next, options) => {
        logger.warn(`Auth rate limit exceeded for ${req.ip}: ${options.message}`);
        next(new AppError(options.message, options.statusCode));
    }
});