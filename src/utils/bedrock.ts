import { siteConfig } from "@config/site"

const DEFAULT_SKIN_ID = "MHF_Steve";

const isBedrockPlayer = (playername: string | null | undefined): boolean =>
  siteConfig.bedrock.enabled &&
  !!playername &&
  playername.startsWith(siteConfig.bedrock.prefix);

const getSkinId = (playername: string | null | undefined, uuid: string | null | undefined): string =>
  isBedrockPlayer(playername) ? DEFAULT_SKIN_ID : playername || uuid || DEFAULT_SKIN_ID;

const bedrockPrefixRegex = new RegExp(`^${siteConfig.bedrock.prefix}`);

export { getSkinId, isBedrockPlayer, bedrockPrefixRegex, DEFAULT_SKIN_ID }
