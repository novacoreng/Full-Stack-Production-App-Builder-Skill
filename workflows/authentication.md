# Authentication
Implement secure sessions/tokens, signup, login, logout, recovery, OTP/social auth where specified, session expiry, authorization, role/permission enforcement, and abuse protections. Validate authorization at backend boundaries.

## Required email verification flow when email/password signup is enabled
Follow `workflows/secure-email-verification-cross-device.md` end-to-end. Verification uses expiring, single-use tokens and `/auth/confirm`, branded email, protected resend, and a non-authenticating pending-registration status check approximately every five seconds to update the original signup device after cross-device confirmation. Never transfer credentials or sessions between devices. Require explicit sign-in after verification and validate database permissions and redirects before deployment.

## Mandatory anti-clone and account lockout review
Apply `workflows/anti-clone-account-lockout.md` in every build and applicable post-phase regression. Enforce server-side sensitive logic, entitlements and prompts, secret and source-map protection, protected-route authorization, rate and row limits, and production artifact inspection. For password authentication enforce the 3rd/15-minute, 6th/30-minute, 7th/reset-required account lockout and 25 requests per IP per rolling 15 minutes, with verified recovery and session revocation. Mandatory failures or unverified controls block acceptance.
