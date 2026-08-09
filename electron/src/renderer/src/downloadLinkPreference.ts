export type DownloadAppButtonEnvironment = Readonly<{
  alwaysShow: boolean;
  runtimePlatform: string;
}>;

export function shouldShowDownloadAppButton({
  alwaysShow,
  runtimePlatform
}: DownloadAppButtonEnvironment): boolean {
  return alwaysShow || runtimePlatform === "web";
}
