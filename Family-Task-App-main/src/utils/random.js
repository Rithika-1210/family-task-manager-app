export function generateRoomCode(prefix = 'FAM') {
  const part = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(2, 8)
  return `${prefix}-${part}`
}
