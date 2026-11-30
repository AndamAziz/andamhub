/**
 * Platform owners always have full access. Keep this helper free of backend
 * imports so the account rule can be checked without credentials or network.
 */
const OWNER_EMAILS = ['andam@outlook.com'];

export function isOwnerEmail(email: string | null | undefined): boolean {
  return !!email && OWNER_EMAILS.includes(email.trim().toLowerCase());
}
