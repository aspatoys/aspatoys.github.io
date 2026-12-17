export type ReleaseInfo = {
  tag: string;
  displayVersion: string;
  publishedDate: string;
  releaseUrl: string;
  cnbReleaseUrl: string;
};

export type EcosystemReleases = {
  toysWindows: ReleaseInfo;
  cesiumLoader: ReleaseInfo;
  toysAndroid: ReleaseInfo;
};

const FALLBACK_RELEASES: EcosystemReleases = {
  toysWindows: {
    tag: "v3.2.1",
    displayVersion: "v3.2.1",
    publishedDate: "2026-12-16",
    releaseUrl:
      "https://github.com/higashitaniyume/AstralParty.Toys/releases/latest",
    cnbReleaseUrl:
      "https://cnb.cool/aspatoys/AstralParty.Toys/-/releases/latest",
  },
  cesiumLoader: {
    tag: "modloader-4.4.7",
    displayVersion: "v4.4.7",
    publishedDate: "2026-12-16",
    releaseUrl:
      "https://github.com/higashitaniyume/CesiumLoader/releases/latest",
    cnbReleaseUrl: "https://cnb.cool/aspatoys/CesiumLoader/-/releases/latest",
  },
  toysAndroid: {
    tag: "v2.2.0",
    displayVersion: "v2.2.0",
    publishedDate: "2026-12-16",
    releaseUrl:
      "https://github.com/aspatoys/AstralParty.Toys.Android/releases/latest",
    cnbReleaseUrl:
      "https://cnb.cool/aspatoys/AstralParty.Toys.Android/-/releases/latest",
  },
};

function formatDisplayVersion(tag: string): string {
  const cleaned = tag.replace(/^modloader-/, "");
  return cleaned.startsWith("v") ? cleaned : `v${cleaned}`;
}

async function fetchRepoRelease(
  repo: string,
  fallback: ReleaseInfo
): Promise<ReleaseInfo> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "aspatoys-site-build",
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(
      `https://api.github.com/repos/${repo}/releases/latest`,
      {
        headers,
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      return fallback;
    }

    const data = (await res.json()) as {
      tag_name?: string;
      published_at?: string;
      html_url?: string;
    };

    if (!data.tag_name) {
      return fallback;
    }

    return {
      tag: data.tag_name,
      displayVersion: formatDisplayVersion(data.tag_name),
      publishedDate: data.published_at
        ? data.published_at.slice(0, 10)
        : fallback.publishedDate,
      releaseUrl: data.html_url || fallback.releaseUrl,
      cnbReleaseUrl: fallback.cnbReleaseUrl,
    };
  } catch {
    return fallback;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getEcosystemReleases(): Promise<EcosystemReleases> {
  const [toysWindows, cesiumLoader, toysAndroid] = await Promise.all([
    fetchRepoRelease(
      "higashitaniyume/AstralParty.Toys",
      FALLBACK_RELEASES.toysWindows
    ),
    fetchRepoRelease(
      "higashitaniyume/CesiumLoader",
      FALLBACK_RELEASES.cesiumLoader
    ),
    fetchRepoRelease(
      "aspatoys/AstralParty.Toys.Android",
      FALLBACK_RELEASES.toysAndroid
    ),
  ]);

  return {
    toysWindows,
    cesiumLoader,
    toysAndroid,
  };
}
