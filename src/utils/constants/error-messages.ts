/**
 * Centralized Error Messages
 * All error messages are managed here for consistency and easy maintenance
 */

export const ERROR_MESSAGES = {
  // General
  GENERAL: {
    INTERNAL_SERVER_ERROR: 'Internal server error',
    BAD_REQUEST: 'Bad request',
    NOT_FOUND: 'Resource not found',
    FORBIDDEN: 'Access forbidden',
    CONFLICT: 'Resource conflict',
  },
} as const;

/**
 * Helper function to get formatted error message
 * @param message - Error message key or custom message
 * @returns Formatted error message
 */
export function getErrorMessage(message: string): string {
  // If message already properly formatted, return as is
  if (message.charAt(0) === message.charAt(0).toUpperCase() && message.includes(' ')) {
    return message;
  }

  // Convert camelCase or snake_case to Title Case
  return message
    .replace(/([A-Z])/g, ' $1') // Add space before capitals
    .replace(/[_-]/g, ' ') // Replace underscores and hyphens with spaces
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
    .trim();
}

/**
 * Type for error message paths
 */
export type ErrorMessagePath = keyof typeof ERROR_MESSAGES.GENERAL;
