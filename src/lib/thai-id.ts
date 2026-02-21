export function generateThaiID(): string {
  let id = '';
  // The first digit represents the type of person. It is typically 1-8.
  // Using 1-8 to ensure it looks like a realistic ID.
  const firstDigit = Math.floor(Math.random() * 8) + 1;
  id += firstDigit.toString();

  // Generate the next 11 digits randomly
  for (let i = 1; i < 12; i++) {
    id += Math.floor(Math.random() * 10).toString();
  }

  // Calculate the checksum for the 13th digit
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(id.charAt(i), 10) * (13 - i);
  }

  const checksum = (11 - (sum % 11)) % 10;
  id += checksum.toString();

  return id;
}

export function formatThaiID(id: string): string {
  if (id.length !== 13) return id;
  // Format: X-XXXX-XXXXX-XX-X
  return `${id.slice(0, 1)}-${id.slice(1, 5)}-${id.slice(5, 10)}-${id.slice(10, 12)}-${id.slice(12)}`;
}
