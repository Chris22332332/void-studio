import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface http_header {
    value: string;
    name: string;
}
export interface ValidateResult {
    username: string;
    valid: boolean;
    error: string;
}
export interface RollbackResult {
    message: string;
    success: boolean;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface DeployResult {
    url: string;
    status: string;
    deploymentId: string;
    logs: string;
    error: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface UserSettings {
    settingsJson: string;
    apiKeysJson: string;
    updatedAt: bigint;
}
export interface UserProfile {
    linkedAt: bigint;
    provider: string;
    displayName: string;
    email: string;
    avatarUrl: string;
    principalId: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface backendInterface {
    deleteUserData(): Promise<void>;
    deployFilesToNetlify(siteName: string, netlifyToken: string, indexHtml: string, cssContent: string, jsContent: string): Promise<DeployResult>;
    deployToNetlify(siteName: string, netlifyToken: string): Promise<DeployResult>;
    deployToVercel(projectName: string, vercelToken: string): Promise<DeployResult>;
    fetchPageContent(pageUrl: string): Promise<string>;
    getBraveApiKey(): Promise<string>;
    getDeployStatus(platform: string, deploymentId: string, token: string): Promise<DeployResult>;
    getUserProfile(): Promise<UserProfile | null>;
    getUserSettings(): Promise<UserSettings | null>;
    imageSearch(searchQuery: string): Promise<string>;
    rollbackDeployment(platform: string, deploymentId: string, token: string): Promise<RollbackResult>;
    saveUserProfile(profile: UserProfile): Promise<void>;
    saveUserSettings(settingsJson: string, apiKeysJson: string): Promise<void>;
    setBraveApiKey(key: string): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    validateApiToken(platform: string, token: string): Promise<ValidateResult>;
    webSearch(searchQuery: string): Promise<string>;
}
