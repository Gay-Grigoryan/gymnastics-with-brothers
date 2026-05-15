import { AUTH_EXCEPTION_CODE_PREFIX, InternalException } from "@/utils/exceptions";

export class WrongOrExpiredTokenException extends InternalException {
  constructor() {
    super("Wrong or expired token", AUTH_EXCEPTION_CODE_PREFIX + 7);
  }
}

export class TokenRefreshFailedException extends InternalException {
  constructor() {
    super("Failed to refresh token", AUTH_EXCEPTION_CODE_PREFIX + 8);
  }
}

export class WrongOrExpiredRefreshTokenException extends InternalException {
  constructor() {
    super("Wrong refresh token", AUTH_EXCEPTION_CODE_PREFIX + 9);
  }
}

export class FacebookMissingEmailException extends InternalException {
  constructor() {
    super("No email associated with this Facebook account!", AUTH_EXCEPTION_CODE_PREFIX + 10);
  }
}

export class AdminNotFoundException extends InternalException {
  constructor() {
    super("No admin found with this email!", AUTH_EXCEPTION_CODE_PREFIX + 11);
  }
}

export class InvalidPasswordException extends InternalException {
  constructor() {
    super("Invalid password is provided!", AUTH_EXCEPTION_CODE_PREFIX + 12);
  }
}

export class TooManyFailedLoginAttemptsException extends InternalException {
  constructor() {
    super("Too many failed login attempts. Account is temporarily locked.", AUTH_EXCEPTION_CODE_PREFIX + 13);
  }
}

export class AdminLoginFailedException extends InternalException {
  constructor() {
    super("Admin login failed due to an internal error", AUTH_EXCEPTION_CODE_PREFIX + 14);
  }
}

export class LogOutFailedException extends InternalException {
  constructor() {
    super("Logout failed due to an internal error.", AUTH_EXCEPTION_CODE_PREFIX + 15);
  }
}

export class OAuthTokenExchangeFailedException extends InternalException {
  constructor() {
    super("OAuth token exchange failed.", AUTH_EXCEPTION_CODE_PREFIX + 16);
  }
}

export class WrongOrExpiredExchangeTokenException extends InternalException {
  constructor() {
    super("Wrong or expired exchange token.", AUTH_EXCEPTION_CODE_PREFIX + 17);
  }
}
