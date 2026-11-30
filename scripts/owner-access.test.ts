import { describe, expect, test } from 'bun:test';
import { isOwnerEmail } from '../src/lib/owner';

describe('platform owner access', () => {
  test('andam@outlook.com is always recognised as the owner', () => {
    expect(isOwnerEmail('andam@outlook.com')).toBe(true);
    expect(isOwnerEmail('  ANDAM@OUTLOOK.COM  ')).toBe(true);
  });

  test('other or missing email addresses do not receive owner access', () => {
    expect(isOwnerEmail('viewer@example.com')).toBe(false);
    expect(isOwnerEmail('andam@outlook.com.other.example')).toBe(false);
    expect(isOwnerEmail('')).toBe(false);
    expect(isOwnerEmail(null)).toBe(false);
    expect(isOwnerEmail(undefined)).toBe(false);
  });
});
