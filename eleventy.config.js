export default function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css/*");
  eleventyConfig.addPassthroughCopy("src/images/*");
  eleventyConfig.addPassthroughCopy("src/js/*");
};