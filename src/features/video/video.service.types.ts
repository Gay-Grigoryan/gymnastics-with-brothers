export interface GetSignedStreamInput {
  videoKey: string;
  filePath: string;
}

export interface GetSignedPreviewUrlInput {
  videoKey: string;
}

export interface StreamFromUrlInput {
  url: string;
}
