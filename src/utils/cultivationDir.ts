import { invoke } from '@tauri-apps/api'

let cachedDir: string | null = null

/**
 * Returns the absolute path to the directory where Cultivation stores its
 * configuration and data. The directory lives next to the running executable,
 * so the same data travels with the program when the install folder is
 * moved. The returned string uses forward slashes and does NOT include a
 * trailing slash.
 */
export async function getCultivationDir(): Promise<string> {
  if (cachedDir !== null) return cachedDir

  const dir = (await invoke('get_cultivation_dir')) as string
  cachedDir = dir.replace(/\\/g, '/').replace(/\/$/, '')
  return cachedDir
}
