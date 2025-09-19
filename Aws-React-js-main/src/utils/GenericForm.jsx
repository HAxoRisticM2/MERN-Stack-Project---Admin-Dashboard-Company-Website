import React, { useState } from "react";
import styles from "../../src/components/Admin/Admin.module.css";
const GenericForm = ({
  formTitle,
  formDescription,
  formFields,
  initialData: propInitialData,
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitButtonText = "Create",
}) => {
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState(() => {
    const initialData = propInitialData || {};

    // Initialize nested objects based on formFields
    formFields.forEach((field) => {
      if (field.name.includes(".")) {
        const [parent, child] = field.name.split(".");
        if (!initialData[parent]) {
          initialData[parent] = {};
        }
        initialData[parent][child] = initialData?.[parent]?.[child] || "";
      } else {
        initialData[field.name] = initialData?.[field.name] || "";
      }
    });

    return initialData;
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Handle nested objects (like links.linkedin, links.github, etc.)
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
      });

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className={styles.createForm}>
      <div className={styles.formHeader}>
        <h2>{formTitle}</h2>
        <p>{formDescription}</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formBody}>
          {formFields.map((field) => {
            if (
              field.type === "text" ||
              field.type === "url" ||
              field.type === "email" ||
              field.type === "number"
            ) {
              // Get the correct value for nested or flat fields
              let fieldValue = "";
              if (field.name.includes(".")) {
                const [parent, child] = field.name.split(".");
                fieldValue = formData[parent]?.[child] || "";
              } else {
                fieldValue = formData[field.name] || "";
              }

              return (
                <div key={field.name} className={styles.formGroup}>
                  <label htmlFor={field.name}>
                    {field.label}
                    {field.required && " *"}
                  </label>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={fieldValue}
                    onChange={handleInputChange}
                    required={field.required}
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                  />
                </div>
              );
            }

            if (
              field.type === "text" ||
              field.type === "url" ||
              field.type === "email"
            ) {
              let fieldValue = "";

              if (field.name.includes(".")) {
                const [parent, child] = field.name.split(".");
                fieldValue = formData[parent]?.[child] || "";
              } else {
                fieldValue = formData[field.name] || "";
              }

              return (
                <div key={field.name} className={styles.formGroup}>
                  <label htmlFor={field.name}>
                    {field.label}
                    {field.required && " *"}
                  </label>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={fieldValue}
                    onChange={handleInputChange}
                    required={field.required}
                    placeholder={field.placeholder}
                  />
                </div>
              );
            }

            if (field.type === "textarea") {
              return (
                <div key={field.name} className={styles.formGroup}>
                  <label htmlFor={field.name}>
                    {field.label}
                    {field.required && " *"}
                  </label>
                  <textarea
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleInputChange}
                    rows={field.rows || 4}
                    required={field.required}
                    placeholder={field.placeholder}
                  ></textarea>
                </div>
              );
            }

            // TAGS FIELD TYPE - FIXED
            if (field.type === "tags") {
              const tagsValue = formData[field.name] || "";

              return (
                <div key={field.name} className={styles.formGroup}>
                  <label htmlFor={field.name}>
                    {field.label}
                    {field.required && " *"}
                  </label>
                  <input
                    type="text"
                    id={field.name}
                    name={field.name}
                    value={tagsValue}
                    onChange={handleInputChange}
                    required={field.required}
                    placeholder={field.placeholder}
                  />
                  <div className={styles.tagsPreview}>
                    {tagsValue.split(",").map((tag, index) => {
                      const trimmedTag = tag.trim();
                      return trimmedTag ? (
                        <span key={index} className={styles.tagPreview}>
                          {trimmedTag}
                        </span>
                      ) : null;
                    })}
                  </div>
                  <small className={styles.helpText}>
                    {field.helpText ||
                      "Separate with commas (e.g., React, Node.js, MongoDB)"}
                  </small>
                </div>
              );
            }

            if (field.type === "image") {
              return (
                <div key={field.name} className={styles.formGroup}>
                  <label htmlFor={field.name}>
                    {field.label}
                    {field.required && " *"}
                  </label>
                  <input
                    type="file"
                    id={field.name}
                    name={field.name}
                    onChange={handleImageUpload}
                    accept="image/*"
                    required={field.required && !imagePreview}
                  />
                  {imagePreview && (
                    <div className={styles.imagePreview}>
                      <img src={imagePreview} alt="Preview" />
                    </div>
                  )}
                </div>
              );
            }

            return null;
          })}
        </div>

        <div className={styles.formActions}>
          <button type="button" onClick={onCancel} className={styles.cancelBtn}>
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={styles.submitBtn}
          >
            {isSubmitting ? "Processing..." : submitButtonText}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GenericForm;
