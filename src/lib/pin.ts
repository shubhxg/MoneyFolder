/** Hashes a PIN. The salt and format match earlier versions so existing PINs keep working. */
export async function hashPin(pin: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`mf:${pin}`));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const PIN_LENGTH = 4;
