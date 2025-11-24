import type { NextApiRequest, NextApiResponse } from "next";

type Data =
  | {
      previewImageUrl: string;
      metadataUri: string;
      canMint: boolean;
    }
  | { error: string };

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST is allowed" });
  }

  const { avatarUrl } = req.body || {};

  if (!avatarUrl || typeof avatarUrl !== "string") {
    return res
      .status(400)
      .json({ error: "avatarUrl alanı zorunlu ve string olmalı" });
  }

  // Şimdilik sadece test (dummy).
  // Sonra buraya AI + IPFS + kontrat logic gelecek.
  const dummyPreview =
    "https://picsum.photos/seed/pengu-" + encodeURIComponent(avatarUrl) + "/512";
  const dummyMetadataUri = "ipfs://QmPenguDummyHashForTesting";

  return res.status(200).json({
    previewImageUrl: dummyPreview,
    metadataUri: dummyMetadataUri,
    canMint: true
  });
}
