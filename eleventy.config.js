import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css/*");
  eleventyConfig.addPassthroughCopy("src/images/*");
  eleventyConfig.addPassthroughCopy("src/videos/webm/*");
  eleventyConfig.addPassthroughCopy("src/videos/mp4/*");
  eleventyConfig.addPassthroughCopy("src/js/*");
  eleventyConfig.addPassthroughCopy("src/app.webmanifest");
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);
};