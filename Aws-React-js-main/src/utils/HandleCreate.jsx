import { getEntityName, fieldConfigs } from "./fieldConfigs";

// Define endpoint mappings
const endpointMappings = {
  services: "services",
  portfolio: "portfolio",
  testimonials: "testimonial", // Map plural to singular
  team: "ourTeam",
};

export const handleCreate = async (formData, type) => {
  const entityName = getEntityName(type);
  const endpoint = endpointMappings[type]; // Use the mapping

  if (!endpoint) {
    console.error(`No endpoint mapping found for type: ${type}`);
    return {
      success: false,
      error: new Error(`Invalid entity type: ${type}`),
      entityType: type,
      message: `Failed to create ${entityName}. Invalid type.`,
    };
  }

  try {
    const data = new FormData();
    const token = localStorage.getItem("token"); // Get the authentication token

    // Process form data for API
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null && formData[key] !== undefined) {
        // Handle tags fields (technologies, expertise, etc.)
        const fieldConfig = fieldConfigs[type]?.find(
          (field) => field.name === key
        );
        const isTagsField = fieldConfig?.type === "tags";

        if (isTagsField && formData[key]) {
          // Convert comma-separated string to array
          const tagsArray = formData[key]
            .split(",")
            .map((item) => item.trim())
            .filter((item) => item !== "");

          // Append each tag individually
          tagsArray.forEach((tag) => {
            data.append(key, tag);
          });
        }
        // Handle arrays (if already arrays)
        else if (Array.isArray(formData[key])) {
          formData[key].forEach((item) => {
            data.append(key, item);
          });
        }
        // Handle nested objects (like links)
        else if (
          typeof formData[key] === "object" &&
          formData[key] !== null &&
          !(formData[key] instanceof File)
        ) {
          Object.keys(formData[key]).forEach((subKey) => {
            if (formData[key][subKey]) {
              data.append(`${key}[${subKey}]`, formData[key][subKey]);
            }
          });
        }
        // Handle regular fields and files
        else {
          data.append(key, formData[key]);
        }
      }
    });

    // Create headers object
    const headers = {};

    // Add Authorization header if token exists
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`/api/${endpoint}`, {
      method: "POST",
      headers: headers, // Include headers with auth token
      body: data,
    });

    if (!response.ok) {
      // Check if it's an authentication error
      if (response.status === 401) {
        throw new Error(`Authentication failed. Please login again.`);
      }
      throw new Error(`Failed to create ${entityName}`);
    }

    const result = await response.json();
    const newEntity = result.data?.item || result.data || result;

    return {
      success: true,
      data: newEntity,
      entityType: type,
      message: `${entityName} created successfully!`,
    };
  } catch (error) {
    console.error(`Error creating ${entityName}:`, error);
    return {
      success: false,
      error,
      entityType: type,
      message:
        error.message || `Failed to create ${entityName}. Please try again.`,
    };
  }
};
