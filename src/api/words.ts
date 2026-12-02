const API_URL = "https://word-api-pied.vercel.app"

export async function wordExists(word: string): Promise<boolean> {
  const response = await fetch(`${API_URL}/api/validate?word=${encodeURIComponent(word)}`)
  if (!response.ok) throw new Error(`La API respondió ${response.status}`)
  const data = (await response.json()) as { exists?: boolean }
  return data.exists === true
}
