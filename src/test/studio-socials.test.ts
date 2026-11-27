// @vitest-environment node
import { expect, it } from "vitest";
import { studioSocialLinks } from "../lib/studio-details";

it.each([
  ["Facebook", "https://www.facebook.com/wollongongpodcaststudio/"],
  ["Instagram", "https://www.instagram.com/wollongong_podcast_studio/"],
  ["LinkedIn", "https://www.linkedin.com/company/144199047/"],
  ["TikTok", "https://www.tiktok.com/@wollongongpodcaststudio"],
  ["YouTube", "https://www.youtube.com/@WollongongsPodcastMedia"],
  ["Pinterest", "https://www.pinterest.com/Wollongong_Podcast_Studio/"],
  ["X (Twitter)", "https://x.com/podcaststudio95"],
])("uses the supplied %s studio profile with a public LinkedIn destination", (name, url) => {
  expect(studioSocialLinks.find(link => link.name === name)?.url).toBe(url);
});