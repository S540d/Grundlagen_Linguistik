export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/tools": "tools" });
  eleventyConfig.ignores.add("src/tools/**");
  eleventyConfig.addPassthroughCopy({ "src/data": "data" });
  eleventyConfig.ignores.add("src/data/**");

  return {
    pathPrefix: "/Grundlagen_Linguistik/",
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
  };
}
