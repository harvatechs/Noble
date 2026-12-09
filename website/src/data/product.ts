export type ReleaseStatus = 'confirmed' | 'unconfirmed' | 'unavailable';

export interface ProductMetadata {
  name: string;
  shortName: string;
  tagline: string;
  ownerDisplayName: string;
  platform: string;
  version: string;
  releaseStatus: ReleaseStatus;
  releaseDate: string;
  apkFileName: string;
  apkSizeLabel: string;
  minAndroidLabel: string;
  abisLabel: string;
  license: string;
  urls: {
    repo: string;
    releasesIndex: string;
    releaseTag: string;
    directApk: string;
    buildingLadybird: string;
    contributing: string;
    issues: string;
    license: string;
    security: string;
    ladybirdUpstream: string;
  };
}

export const PRODUCT: ProductMetadata = {
  name: 'Noble Browser',
  shortName: 'Noble',
  tagline: 'A fresh engine for a quieter web.',
  ownerDisplayName: 'HarvaTechs',
  platform: 'Android',
  version: 'v1.0.0-alpha',
  releaseStatus: 'confirmed',
  releaseDate: '2026-12-06',
  apkFileName: 'Noble-Browser-v1.0.0-alpha.apk',
  apkSizeLabel: '4.9 MB',
  minAndroidLabel: 'Android 9+ (API 28)',
  abisLabel: 'arm64-v8a · x86_64',
  license: 'MPL-2.0',
  urls: {
    repo: 'https://github.com/harvatechs/Noble',
    releasesIndex: 'https://github.com/harvatechs/Noble/releases',
    releaseTag: 'https://github.com/harvatechs/Noble/releases/tag/v1.0.0-alpha',
    directApk:
      'https://github.com/harvatechs/Noble/releases/download/v1.0.0-alpha/Noble-Browser-v1.0.0-alpha.apk',
    buildingLadybird: 'https://github.com/harvatechs/Noble/blob/main/docs/BUILDING_LADYBIRD.md',
    contributing: 'https://github.com/harvatechs/Noble/blob/main/CONTRIBUTING.md',
    issues: 'https://github.com/harvatechs/Noble/issues',
    license: 'https://github.com/harvatechs/Noble/blob/main/LICENSE',
    security: 'https://github.com/harvatechs/Noble/blob/main/SECURITY.md',
    ladybirdUpstream: 'https://ladybird.org/',
  },
};
