import { socialProfileUrl } from "./socialProfileUrl";
import { isPremiumAtRequest } from "./premiumAtRequest";

export function visibleSocials(profile: Record<string, unknown>) {
  const platforms = ["instagram", "snapchat", "tiktok", "facebook", "youtube", "linkedin"] as const;
  const socialLinks = platforms
    .map(platform => ({ platform, url: socialProfileUrl(platform, profile[platform]) }))
    .filter((entry): entry is { platform: typeof platforms[number]; url: string } => entry.url !== null);
  const selected = socialLinks.find(entry => entry.platform === profile.selectedSocialNetwork);
  return isPremiumAtRequest(profile) ? socialLinks : selected ? [selected] : socialLinks.slice(0, 1);
}
