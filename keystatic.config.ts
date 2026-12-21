import { config, fields, collection, singleton } from "@keystatic/core";

const useGithub =
  process.env.NODE_ENV === "production" &&
  Boolean(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
      process.env.KEYSTATIC_SECRET
  );
const githubOwner = process.env.NEXT_PUBLIC_GITHUB_OWNER || "YOUR_GITHUB_USERNAME";
const githubRepo = process.env.NEXT_PUBLIC_GITHUB_REPO || "YOUR_REPO_NAME";

export default config({
  storage: useGithub
    ? {
        kind: "github",
        repo: `${githubOwner}/${githubRepo}`,
      }
    : {
        kind: "local",
      },
  ui: {
    brand: {
      name: "THE TIMELINE",
    },
  },
  singletons: {
    site: singleton({
      label: "Site Settings",
      path: "content/site",
      format: { data: "json" },
      schema: {
        name: fields.text({ label: "Name", defaultValue: "AJAY GUPTA" }),
        city: fields.text({ label: "City", defaultValue: "KATHMANDU" }),
        email: fields.text({ label: "Email", defaultValue: "g870jay@gamil.com" }),
        whatsapp: fields.text({ label: "WhatsApp Number", defaultValue: "9800000011" }),
        tagline: fields.text({
          label: "Hero Tagline",
          defaultValue: "I build. I cut. I design. I grow.",
        }),
        aboutPhoto: fields.image({
          label: "About Photo",
          directory: "public/images/about",
          publicPath: "/images/about",
        }),
        aboutStatement: fields.text({
          label: "About Statement (word-by-word reveal)",
          multiline: true,
        }),
        aboutBio: fields.text({
          label: "About Short Bio",
          multiline: true,
        }),
        showreelUrl: fields.text({
          label: "Showreel Video Link (YouTube, Vimeo, Drive, or .mp4)",
        }),
        tools: fields.array(fields.text({ label: "Tool" }), {
          label: "Tools Marquee",
          itemLabel: (props) => props.value || "Tool",
        }),
        socials: fields.array(
          fields.object({
            label: fields.text({ label: "Platform" }),
            url: fields.text({ label: "URL" }),
          }),
          {
            label: "Social Links",
            itemLabel: (props) => props.fields.label.value || "Social",
          }
        ),
        testimonials: fields.array(
          fields.object({
            quote: fields.text({ label: "Quote", multiline: true }),
            author: fields.text({ label: "Author" }),
            role: fields.text({ label: "Role / Company" }),
          }),
          {
            label: "Testimonials (hidden on site while empty)",
            itemLabel: (props) => props.fields.author.value || "Testimonial",
          }
        ),
      },
    }),
  },
  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({
          name: { label: "Title" },
        }),
        track: fields.select({
          label: "Track",
          options: [
            { label: "Dev (#3D7BFF)", value: "dev" },
            { label: "Edit (#FF4533)", value: "edit" },
            { label: "Design (#C8FF3D)", value: "design" },
            { label: "Growth / Marketing (#A66BFF)", value: "marketing" },
          ],
          defaultValue: "dev",
        }),
        thumbnail: fields.image({
          label: "Thumbnail",
          directory: "public/images/projects",
          publicPath: "/images/projects",
        }),
        description: fields.text({
          label: "Description",
          multiline: true,
        }),
        role: fields.text({ label: "My Role" }),
        result: fields.text({ label: "Result" }),
        liveUrl: fields.text({ label: "Live Link" }),
        githubUrl: fields.text({ label: "GitHub Link" }),
        videoUrl: fields.text({
          label: "Video Link (YouTube, Vimeo, or Google Drive)",
        }),
        gallery: fields.array(
          fields.image({
            label: "Image",
            directory: "public/images/projects/gallery",
            publicPath: "/images/projects/gallery",
          }),
          {
            label: "Gallery",
            itemLabel: () => "Gallery Image",
          }
        ),
        featured: fields.checkbox({
          label: "Featured",
          defaultValue: false,
        }),
        year: fields.text({
          label: "Year",
          defaultValue: "2026",
        }),
        clientLabel: fields.text({
          label: "Client / Label",
          defaultValue: "",
        }),
      },
    }),
  },
});
