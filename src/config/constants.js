module.exports = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 500,

  // Authentication
  BCRYPT_SALT_ROUNDS: 12,
  ACCESS_TOKEN_TTL_SECONDS: 3600,
  VERIFY_EMAIL_TOKEN_TTL_SECONDS: 7200,
  REFRESH_TOKEN_TTL_DAYS: 7,

  ERROR_MESSAGES: {
    UNAUTHORIZED: 'Unauthorized',
    NOT_FOUND: 'Not found',
    INVALID_JSON: 'Invalid JSON format',
    DATABASE_ERROR: 'Database operation failed',
    INTERNAL_SERVER_ERROR: 'Internal server error'
  },

  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    BAD_REQUEST: 400,
    INTERNAL_SERVER_ERROR: 500
  },

  QUEUE_STATUS: {
    PENDING: 'pending',
    INPROGRESS: 'inprogress',
    COMPLETED: 'completed',
    FAILED: 'failed'
  }
};
