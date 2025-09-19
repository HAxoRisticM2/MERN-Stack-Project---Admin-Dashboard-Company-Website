// fieldConfigs.js
export const fieldConfigs = {
  services: [
    { name: "image", label: "Image", type: "image", required: true },
    {
      name: "title",
      type: "text",
      label: "Service Title",
      placeholder: "Enter service title",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
      label: "Description",
      required: true,
    },
    {
      name: "technologies",
      label: "Technologies",
      type: "tags", // 👈 THIS is the important part
      placeholder: "e.g. React, Node.js, MongoDB, Express",
      helpText: "Separate technologies with commas",
      required: true,
    },
  ],

  portfolio: [
    { name: "image", label: "Image", type: "image", required: true },
    {
      name: "serviceTitle",
      type: "text",
      label: "Project Title",
      required: true,
    },
    { name: "category", type: "text", label: "Category", required: true },
    {
      name: "description",
      type: "textarea",
      label: "Description",
      required: true,
    },
    {
      name: "technologies",
      type: "tags",
      label: "Technologies",
      placeholder: "React, Node.js, MongoDB",
      required: true,
    },
  ],

  testimonials: [
    { name: "image", label: "Profile Image", type: "image" },
    { name: "Name", type: "text", label: "Client Name", required: true },
    { name: "company", type: "text", label: "Company", required: true },
    { name: "message", type: "textarea", label: "Testimonial", required: true },
    {
      name: "rating",
      type: "number",
      label: "Rating (1-5)",
      min: 1,
      max: 5,
      required: true,
    },
  ],

  team: [
    { name: "image", label: "Profile Image", type: "image", required: true },
    { name: "name", type: "text", label: "Full Name", required: true },
    { name: "title", type: "text", label: "Job Title", required: true },
    {
      name: "expertise",
      type: "tags",
      label: "Areas of Expertise",
      placeholder: "AI, Cloud, MERN",
      required: true,
    },
    { name: "links.linkedin", type: "text", label: "LinkedIn URL" },
    { name: "links.github", type: "text", label: "GitHub URL" },
    { name: "links.portfolio", type: "text", label: "Portfolio URL" },
  ],
};

export const getEntityName = (entityType) => {
  const names = {
    services: "Service",
    portfolio: "Project",
    testimonials: "Testimonial",
    team: "Team Member",
  };
  return names[entityType] || entityType;
};
