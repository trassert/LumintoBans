import { getSkinId, DEFAULT_SKIN_ID } from "@/utils/bedrock";

const SKIN_RENDERER = "https://nmsr.nickac.dev";

type SkinRender = "face" | "fullbody" | "bust";

const getSkinUrl = (render: SkinRender, id: string) =>
  `${SKIN_RENDERER}/${render}/${encodeURIComponent(id)}`;

// Flat, square face render, used for avatars and OpenGraph previews.
export const getSkinFaceUrl = (
  name: string | null | undefined,
  uuid: string | null | undefined
) => getSkinUrl("face", getSkinId(name, uuid));

export const getSkinBodyUrl = (
  name: string | null | undefined,
  uuid: string | null | undefined
) => getSkinUrl("fullbody", getSkinId(name, uuid));

export const getSkinBustUrl = (
  name: string | null | undefined,
  uuid: string | null | undefined
) => getSkinUrl("bust", getSkinId(name, uuid));

export const getDefaultSkinUrl = (render: SkinRender) =>
  getSkinUrl(render, DEFAULT_SKIN_ID);
