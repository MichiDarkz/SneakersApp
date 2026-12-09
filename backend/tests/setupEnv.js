"use strict";
process.env.PORT = '4001';
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'file:./test.db';
process.env.JWT_SECRET = 'test_secret';
process.env.JWT_EXPIRES_IN = '1h';
process.env.RESET_TOKEN_EXPIRES_MINUTES = '15';
