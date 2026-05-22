// Deploy functionality removed
export const deployToNetlify = async (): Promise<void> => {};
export const deployToVercel = async (): Promise<void> => {};
export const getRealDeployStatus = async (): Promise<null> => null;

export type DeployPlatform = "vercel" | "netlify" | "github";
export type ProgressCallback = (progress: {
  step: string;
  log: string;
  done: boolean;
  url?: string;
}) => void;

export function getPlatformStatuses() {
  return [];
}

export async function validateToken(_platform: string, _token: string) {
  return { valid: false, username: "", error: "Deploy feature removed." };
}

export async function deployToPlatform(
  _platform: DeployPlatform,
  _token: string,
  _files: Record<string, string>,
  _onProgress: ProgressCallback,
): Promise<{ url: string }> {
  throw new Error("Deploy feature removed.");
}
