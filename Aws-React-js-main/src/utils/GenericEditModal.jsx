import React, { useState, useRef } from "react";
import styles from "../../src/components/Admin/Admin.module.css";
import { fieldConfigs, getEntityName } from "./fieldConfigs";
import { useNotification } from "../../src/contexts/NotificationContext";

const GenericEditModal = ({ entity, entityType, onClose, onUpdate }) => {
  const { showSuccess, showError } = useNotification();

  const [formData, setFormData] = useState(() => {
    const initialData = {};
    fieldConfigs[entityType].forEach((field) => {
      if (field.name.includes(".")) {
        const [parent, child] = field.name.split(".");
        initialData[field.name] = entity?.[parent]?.[child] || "";
      } else {
        initialData[field.name] = Array.isArray(entity?.[field.name])
          ? entity[field.name].join(", ")
          : entity?.[field.name] || "";
      }
    });
    return initialData;
  });

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(entity?.image || null);
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);

  // Map entity types to correct API endpoints
  const getApiEndpoint = (type) => {
    const endpointMap = {
      services: "services",
      portfolio: "portfolio",
      testimonials: "testimonial",
      team: "ourTeam",
    };
    return endpointMap[type] || type;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = new FormData();
      const apiEndpoint = getApiEndpoint(entityType);
      const token = localStorage.getItem("token"); // Get authentication token

      // Add all form data to FormData
      Object.keys(formData).forEach((key) => {
        const value = formData[key];

        // Find the field config to check if it's a tags type
        const fieldConfig = fieldConfigs[entityType].find(
          (field) => field.name === key
        );
        const isTagsField = fieldConfig?.type === "tags";

        if (isTagsField && value) {
          const arrayData = value
            .split(",")
            .map((item) => item.trim())
            .filter((item) => item !== "");

          // Append each tag individually so backend receives an array
          arrayData.forEach((item) => submitData.append(key, item));
        } else {
          submitData.append(key, value);
        }
      });

      // If new image is selected, append it
      if (selectedImage) {
        submitData.append("image", selectedImage);
      }

      // Handle nested fields
      fieldConfigs[entityType].forEach((field) => {
        if (field.name.includes(".")) {
          const [parent, child] = field.name.split(".");
          const nestedValue = formData[field.name];

          // Remove flat version and add nested version
          submitData.delete(field.name);
          submitData.append(`${parent}[${child}]`, nestedValue);
        }
      });

      // Create headers object
      const headers = {};

      // Add Authorization header if token exists
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      // Use the correct API endpoint with authentication headers
      const response = await fetch(`/api/${apiEndpoint}/${entity._id}`, {
        method: "PATCH",
        headers: headers, // Include authentication headers
        body: submitData,
      });

      if (!response.ok) {
        // Check if it's an authentication error
        if (response.status === 401) {
          throw new Error("Authentication failed. Please login again.");
        }
        throw new Error("Failed to update");
      }

      const responseData = await response.json();
      onUpdate(responseData);
      onClose();

      showSuccess(`${getEntityName(entityType)} updated successfully`);
    } catch (error) {
      console.error(`Error updating ${entityType}:`, error);
      showError(
        error.message || `Failed to update ${getEntityName(entityType)}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setFormData({
      ...formData,
      image: "", // Clear image field
    });
  };

  const renderField = (field) => {
    if (field.type === "image") {
      return (
        <div className={styles.imageUploadContainer}>
          <div className={styles.imagePreview}>
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className={styles.previewImage}
              />
            ) : (
              <div className={styles.noImagePreview}>No image</div>
            )}
          </div>
          <div className={styles.imageActions}>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              style={{ display: "none" }}
            />
            <button
              type="button"
              onClick={triggerFileInput}
              className={styles.uploadBtn}
            >
              Choose Image
            </button>
            {imagePreview && (
              <button
                type="button"
                onClick={removeImage}
                className={styles.removeBtn}
              >
                Remove
              </button>
            )}
          </div>
          {selectedImage && (
            <p className={styles.fileName}>{selectedImage.name}</p>
          )}
        </div>
      );
    }

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            id={field.name}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            rows="4"
            required={field.required}
          />
        );

      case "tags":
        return (
          <>
            <input
              type="text"
              id={field.name}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              required={field.required}
            />
            <div className={styles.tagsPreview}>
              {formData[field.name]?.split(",").map((tag, index) => {
                const trimmedTag = tag.trim();
                return trimmedTag ? (
                  <span key={index} className={styles.tagPreview}>
                    {trimmedTag}
                  </span>
                ) : null;
              })}
            </div>
            <small>{field.placeholder}</small>
          </>
        );

      case "number":
        return (
          <input
            type="number"
            id={field.name}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            required={field.required}
            min={field.min}
            max={field.max}
          />
        );

      default:
        return (
          <input
            type="text"
            id={field.name}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            required={field.required}
          />
        );
    }
  };
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={onClose}>
          ×
        </button>

        <h2>Edit {getEntityName(entityType)}</h2>

        <form onSubmit={handleSubmit} className={styles.serviceForm}>
          {fieldConfigs[entityType].map((field) => (
            <div key={field.name} className={styles.formGroup}>
              <label htmlFor={field.name}>
                {field.label} {field.required && "*"}
              </label>
              {renderField(field)}
            </div>
          ))}

          <div className={styles.formActions}>
            <button type="button" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" disabled={loading}>
              {loading ? "Updating..." : `Update ${getEntityName(entityType)}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GenericEditModal;
