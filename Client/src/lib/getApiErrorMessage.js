
export const getApiErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {

  if (!error) {
    return fallback;
  }

  // Network error: request could not reach the server
  if (error.status === "FETCH_ERROR") {
    return "Unable to connect to the server. Please check your internet connection.";
  }

  // Request timeout
  if (error.status === "TIMEOUT_ERROR") {
    return "Request timed out. Please try again.";
  }

  // Invalid response from server
  if (error.status === "PARSING_ERROR") {
    return "The server returned an invalid response. Please try again later.";
  }

  // Backend explicitly identifies the error
  if (error.data?.errorType === "DATABASE_ERROR") {
    return "Database is temporarily unavailable. Please try again later.";
  }

  if (error.data?.errorType === "SERVER_ERROR") {
    return "Internal server error. Please try again later.";
  }

  // Backend-provided message
  if (error.data?.message) {
    return error.data.message;
  }

  // HTTP errors without a backend message
  if (typeof error.status === "number") {

    if (error.status === 401) {
      return "Unauthorized. Please check your credentials.";
    }

    if (error.status === 403) {
      return "You don't have permission to perform this action.";
    }

    if (error.status === 404) {
      return "Requested resource was not found.";
    }

    if (error.status === 409) {
      return "This information already exists.";
    }

    if (error.status >= 500) {
      return "Server is currently unavailable. Please try again later.";
    }

    return `Request failed (${error.status}). Please try again.`;
  }

  return fallback;
};
