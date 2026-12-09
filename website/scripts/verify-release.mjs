const RELEASE_API = 'https://api.github.com/repos/harvatechs/Noble/releases/tags/v1.0.0-alpha';
const EXPECTED_ASSET = 'Noble-Browser-v1.0.0-alpha.apk';

async function main() {
  try {
    const res = await fetch(RELEASE_API, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'noble-website-verify-release',
      },
    });
    if (!res.ok) {
      console.error(`verify-release: GitHub API returned ${res.status}`);
      process.exit(1);
    }
    const data = await res.json();
    const asset = (data.assets || []).find((a) => a.name === EXPECTED_ASSET);
    if (!asset) {
      console.error(
        `verify-release: Expected asset ${EXPECTED_ASSET} not found in release ${data.tag_name}`,
      );
      process.exit(1);
    }
    console.log(
      JSON.stringify(
        {
          verifiedAt: new Date().toISOString(),
          tag: data.tag_name,
          assetName: asset.name,
          sizeBytes: asset.size,
          downloadUrl: asset.browser_download_url,
        },
        null,
        2,
      ),
    );
  } catch (err) {
    console.error('verify-release: Network or verification error:', err.message);
    process.exit(1);
  }
}

main();
