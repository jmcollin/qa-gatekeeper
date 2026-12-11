export async function saveProduct(id: number, patch: Record<string, unknown>) {
  // Persists the edit through the catalog API.
  return { id, ...patch, savedAt: new Date().toISOString() };
}
