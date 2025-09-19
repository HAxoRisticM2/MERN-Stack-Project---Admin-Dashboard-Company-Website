import { getEntityName } from "./fieldConfigs";

export const handleDelete = async (entity, type) => {
  // Map frontend types to backend endpoints
  const endpointMap = {
    services: "services",
    portfolio: "portfolio",
    testimonials: "testimonial",
    team: "ourTeam",
  };

  const endpoint = endpointMap[type] || type;
  const entityName = getEntityName(type);

  try {
    const token = localStorage.getItem("token"); // Get the authentication token

    // Create headers object
    const headers = {};

    // Add Authorization header if token exists
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`/api/${endpoint}/${entity._id}`, {
      method: "DELETE",
      headers: headers, // Include headers with auth token
    });

    if (!response.ok) {
      // Check if it's an authentication error
      if (response.status === 401) {
        throw new Error(`Authentication failed. Please login again.`);
      }
      throw new Error("Failed to delete");
    }

    return {
      success: true,
      entityId: entity._id,
      entityType: type,
      message: `${entityName} deleted successfully`,
    };
  } catch (error) {
    console.error(`Error deleting ${type}:`, error);
    return {
      success: false,
      error,
      entityType: type,
      message: error.message || `Failed to delete ${entityName}`,
    };
  }
};
