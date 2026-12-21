export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css/*");
  eleventyConfig.addPassthroughCopy("src/images/*");
  eleventyConfig.addPassthroughCopy("src/video/*");
  eleventyConfig.addPassthroughCopy("src/js/*");
  eleventyConfig.addPassthroughCopy("src/app.webmanifest");
};