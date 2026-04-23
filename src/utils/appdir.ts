import { invoke } from '@tauri-apps/api'
import { sep } from '@tauri-apps/api/path'

let cachedInstallDir: string | null = null

/**
 * Returns the directory where the executable is located, with a trailing separator.
 * Used as the base data directory instead of AppData.
 */
export async function getAppDir(): Promise<string> {
  if (!cachedInstallDir) {
    cachedInstallDir = (await invoke('install_location')) as string
  }
  return cachedInstallDir + sep
}
