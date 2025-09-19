import React, { useState, useEffect } from "react";
import styles from "./Admin.module.css";
import { useAuth } from "../../contexts/AuthContext";
import { FaEdit, FaTrash } from "react-icons/fa";
import GenericEditModal from "../../utils/GenericEditModal";
import { getEntityName, fieldConfigs } from "../../utils/fieldConfigs";
import GenericForm from "../../utils/GenericForm";
import { handleCreate } from "../../utils/HandleCreate";
import { handleDelete as apiHandleDelete } from "../../utils/HandleDelete";
import { useNotification } from "../../contexts/NotificationContext";
import { FaLinkedin, FaGithub, FaGlobe } from "react-icons/fa";
import {
  FaCode, // Services
  FaProjectDiagram, // Projects
  FaStar, // Testimonials
  FaEnvelope, //message
  FaSync,
  FaUsers,
} from "react-icons/fa";

// Move MessageDetailModal outside of the Admin component
const MessageDetailModal = ({
  selectedMessage,
  onClose,
  onStatusUpdate,
  onAddNote,
  updatingStatus,
}) => {
  const [newNote, setNewNote] = useState("");

  if (!selectedMessage) return null;

  const handleReply = () => {
    window.open(
      `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`,
      "_blank"
    );
    onStatusUpdate("replied");
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={onClose}>
          ×
        </button>

        <div className={styles.modalHeader}>
          <h3>Message Details</h3>
          <div className={styles.statusActions}>
            <select
              value={selectedMessage.status}
              onChange={(e) => onStatusUpdate(e.target.value)}
              disabled={updatingStatus}
              className={styles.statusSelect}
            >
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
              <option value="closed">Closed</option>
            </select>
            <button
              onClick={handleReply}
              className={styles.replyBtn}
              disabled={updatingStatus}
            >
              📧 Reply
            </button>
          </div>
        </div>

        <div className={styles.messageDetails}>
          <div className={styles.detailRow}>
            <strong>From:</strong> {selectedMessage.name} (
            {selectedMessage.email})
          </div>
          {selectedMessage.phone && (
            <div className={styles.detailRow}>
              <strong>Phone:</strong> {selectedMessage.phone}
            </div>
          )}
          <div className={styles.detailRow}>
            <strong>Subject:</strong> {selectedMessage.subject}
          </div>
          {selectedMessage.service && (
            <div className={styles.detailRow}>
              <strong>Service:</strong> {selectedMessage.service}
            </div>
          )}
          <div className={styles.detailRow}>
            <strong>Received:</strong>{" "}
            {new Date(selectedMessage.createdAt).toLocaleString()}
          </div>
        </div>

        <div className={styles.messageBody}>
          <h4>Message:</h4>
          <p>{selectedMessage.message}</p>
        </div>

        <div className={styles.notesSection}>
          <h4>Internal Notes:</h4>
          {selectedMessage.notes && selectedMessage.notes.length > 0 ? (
            <div className={styles.notesList}>
              {selectedMessage.notes.map((note, index) => (
                <div key={index} className={styles.noteItem}>
                  <p>{note.note}</p>
                  <small>
                    Added by {note.createdBy} on{" "}
                    {new Date(note.createdAt).toLocaleString()}
                  </small>
                </div>
              ))}
            </div>
          ) : (
            <p>No notes yet.</p>
          )}

          <div className={styles.addNote}>
            <textarea
              value={newNote}
              onChange={(e) => {
                e.stopPropagation();
                setNewNote(e.target.value);
              }}
              onKeyDown={(e) => e.stopPropagation()}
              placeholder="Add an internal note..."
              rows={3}
              disabled={updatingStatus}
            />
            <button
              onClick={() => {
                onAddNote(newNote);
                setNewNote("");
              }}
              disabled={updatingStatus || !newNote.trim()}
            >
              {updatingStatus ? "Adding..." : "Add Note"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function Admin() {
  const { showSuccess, showError, showWarning, showInfo } = useNotification();
  const { user, logout, isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState("dashboard");
  const [teamMembers, setTeamMembers] = useState([]);
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [messageCounts, setMessageCounts] = useState({
    new: 0,
    read: 0,
    replied: 0,
    closed: 0,
    total: 0,
  });
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Generic state for editing any entity
  const [editingEntity, setEditingEntity] = useState(null);
  const [editModalType, setEditModalType] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [creatingEntity, setCreatingEntity] = useState(false);
  const [currentEntityType, setCurrentEntityType] = useState("");

  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    entity: null,
    type: null,
    entityName: "",
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch all data in parallel for better performance
      const [servicesRes, projectsRes, testimonialsRes, teamRes, messagesRes] =
        await Promise.all([
          fetch("/api/services"),
          fetch("/api/portfolio"),
          fetch("/api/testimonial/"),
          fetch("/api/ourTeam"),
          fetch("/api/messages?status=new"), // Just get count for new messages
        ]);

      // Process services
      if (servicesRes.ok) {
        const servicesData = await servicesRes.json();
        setServices(
          servicesData.data?.items ||
            servicesData.items ||
            servicesData.data ||
            []
        );
      }

      // Process projects
      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        setProjects(
          projectsData.data?.items ||
            projectsData.items ||
            projectsData.data ||
            []
        );
      }

      // Process testimonials
      if (testimonialsRes.ok) {
        const testimonialsData = await testimonialsRes.json();
        setTestimonials(
          testimonialsData.data?.items ||
            testimonialsData.items ||
            testimonialsData.data ||
            []
        );
      }

      // Process team members
      if (teamRes.ok) {
        const teamData = await teamRes.json();
        setTeamMembers(
          teamData.data?.items || teamData.items || teamData.data || []
        );
      }

      // Process messages count
      if (messagesRes.ok) {
        const messagesData = await messagesRes.json();
        if (messagesData.counts) {
          setMessageCounts(messagesData.counts);
        }
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      showError(
        "Failed to fetch dashboard data. Please check console for details."
      );
    }
  };

  const fetchServices = async () => {
    try {
      const response = await fetch("/api/services");
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const result = await response.json();
      const servicesData =
        result.data?.items || result.items || result.data || result;

      // Ensure technologies is always an array
      const processedServices = servicesData.map((service) => ({
        ...service,
        technologies: Array.isArray(service.technologies)
          ? service.technologies
          : typeof service.technologies === "string"
          ? JSON.parse(service.technologies)
          : [],
      }));

      setServices(processedServices);
      setActiveView("allServices");
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error("Failed to fetch services:", error);
      showError("Failed to fetch services. Please check console for details.");
    }
  };

  const fetchTeam = async () => {
    try {
      const response = await fetch("/api/ourTeam");
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const result = await response.json();
      const teamData = result.data.items;
      setTeamMembers(teamData);
      setActiveView("allTeam");
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error("Failed to fetch team members:", error);
      showError(
        "Failed to fetch team members. Please check console for details."
      );
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await fetch("/api/portfolio");
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const result = await response.json();
      const projectsData = result.data.items;
      setProjects(projectsData);
      setActiveView("allProjects");
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      showError("Failed to fetch projects. Please check console for details.");
    }
  };

  const fetchTestimonials = async () => {
    try {
      const response = await fetch("/api/testimonial/");
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const result = await response.json();
      const testimonialsData = result.data.items;
      setTestimonials(testimonialsData);
      setActiveView("allTestimonials");
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error("Failed to fetch testimonials:", error);
      showError(
        "Failed to fetch testimonials. Please check console for details."
      );
    }
  };

  const fetchMessages = async (filter = "") => {
    setMessagesLoading(true);
    try {
      const queryString = filter ? `?status=${filter}` : "";
      const response = await fetch(`/api/messages${queryString}`);

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const result = await response.json();
      const messagesData = result.data.items;
      setMessages(messagesData);

      if (result.counts) {
        setMessageCounts(result.counts);
      }

      setActiveView("allMessages");
      setIsMobileMenuOpen(false);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
      showError("Failed to fetch messages. Please check console for details.");
    } finally {
      setMessagesLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    setUpdatingStatus(true);
    try {
      const response = await fetch(`/api/messages/${selectedMessage._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error("Failed to update status");

      const updatedMessage = await response.json();
      setSelectedMessage(updatedMessage.data.item);
      fetchMessages();
      showSuccess("Status updated successfully");
    } catch (error) {
      console.error("Error updating status:", error);
      showError("Failed to update status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAddNote = async (note) => {
    if (!note.trim()) return;

    setUpdatingStatus(true);
    try {
      const response = await fetch(`/api/messages/${selectedMessage._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ note: note }),
      });

      if (!response.ok) throw new Error("Failed to add note");

      const updatedMessage = await response.json();
      setSelectedMessage(updatedMessage.data.item);
      showSuccess("Note added successfully");
    } catch (error) {
      console.error("Error adding note:", error);
      showError("Failed to add note");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleFormSubmit = async (formData) => {
    setCreatingEntity(true);

    const result = await handleCreate(formData, currentEntityType);

    if (result.success) {
      // Update the appropriate state based on entity type
      switch (result.entityType) {
        case "services":
          setServices([...services, result.data]);
          break;
        case "portfolio":
          setProjects([...projects, result.data]);
          break;
        case "testimonials":
          setTestimonials([...testimonials, result.data]);
          break;
        case "team":
          setTeamMembers([...teamMembers, result.data]);
          break;
        default:
          console.warn("Unknown entity type:", result.entityType);
      }

      showSuccess(result.message);
      setActiveView("dashboard");
    } else {
      showError(result.message);
    }

    setCreatingEntity(false);
  };

  const handleNavigation = (view) => {
    setActiveView(view);
    setIsMobileMenuOpen(false);

    // Set the current entity type based on view
    if (view === "createService") {
      setCurrentEntityType("services");
    } else if (view === "createProject") {
      setCurrentEntityType("portfolio");
    } else if (view === "createTestimonial") {
      setCurrentEntityType("testimonials");
    } else if (view === "createTeam") {
      setCurrentEntityType("team");
    }
  };

  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setIsModalOpen(true);

    if (message.status === "new") {
      fetch(`/api/messages/${message._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: "read" }),
      })
        .then((response) => response.json())
        .then((data) => {
          setSelectedMessage(data.data.item);
          fetchMessages();
        })
        .catch((error) => {
          console.error("Error updating status:", error);
          showError("Failed to update message status");
        });
    }
  };

  const handleDeleteMessage = async (message) => {
    if (
      !window.confirm(
        `Are you sure you want to delete the message from ${message.name}?`
      )
    ) {
      return;
    }

    try {
      const response = await fetch(`/api/messages/${message._id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete message");

      setMessages(messages.filter((m) => m._id !== message._id));
      fetchMessages();
      showSuccess("Message deleted successfully");
    } catch (error) {
      console.error("Error deleting message:", error);
      showError("Failed to delete message");
    }
  };

  // Generic edit handler
  const handleEdit = (entity, type) => {
    setEditingEntity(entity);
    setEditModalType(type);
    setIsEditModalOpen(true);
  };

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      showSuccess(result.message);
      // Redirect to login page after successful logout
      navigate("/admin-login", { replace: true });
    } else {
      showError("Logout failed. Please try again.");
    }
  };

  // Generic update handler
  const handleUpdate = (responseData) => {
    const updatedEntity = responseData.data.data;

    switch (editModalType) {
      case "services":
        setServices(
          services.map((item) =>
            item._id === updatedEntity._id ? updatedEntity : item
          )
        );
        break;
      case "portfolio":
        setProjects(
          projects.map((item) =>
            item._id === updatedEntity._id ? updatedEntity : item
          )
        );
        break;
      case "testimonials":
        setTestimonials(
          testimonials.map((item) =>
            item._id === updatedEntity._id ? updatedEntity : item
          )
        );
      case "team":
        setTeamMembers(
          teamMembers.map((item) =>
            item._id === updatedEntity._id ? updatedEntity : item
          )
        );
        break;
      default:
        console.warn("Unknown entity type:", editModalType);
    }

    setEditingEntity(null);
    setEditModalType("");
    setIsEditModalOpen(false);
  };

  // Generic delete handler

  // Update your handleDelete function
  const handleDelete = async (entity, type) => {
    const entityName = getEntityName(type);

    // Show custom confirmation modal instead of window.confirm
    setDeleteConfirm({
      isOpen: true,
      entity,
      type,
      entityName,
    });
  };

  // Add the actual delete function that will be called after confirmation
  const confirmDelete = async () => {
    const { entity, type } = deleteConfirm;

    const result = await apiHandleDelete(entity, type);

    if (result.success) {
      // Update the appropriate state
      switch (result.entityType) {
        case "services":
          setServices(services.filter((item) => item._id !== result.entityId));
          break;
        case "portfolio":
          setProjects(projects.filter((item) => item._id !== result.entityId));
          break;
        case "testimonials":
          setTestimonials(
            testimonials.filter((item) => item._id !== result.entityId)
          );
          break;
        case "team":
          setTeamMembers(
            teamMembers.filter((item) => item._id !== result.entityId)
          );
          break;
        default:
          console.warn("Unknown entity type:", result.entityType);
      }
      showSuccess(result.message);
    } else if (!result.cancelled) {
      showError(result.message);
    }

    // Close the modal
    setDeleteConfirm({
      isOpen: false,
      entity: null,
      type: null,
      entityName: "",
    });
  };

  // Add this custom confirmation modal component
  const DeleteConfirmationModal = () => {
    if (!deleteConfirm.isOpen) return null;

    const handleConfirm = () => {
      confirmDelete();
    };

    const handleCancel = () => {
      setDeleteConfirm({
        isOpen: false,
        entity: null,
        type: null,
        entityName: "",
      });
    };

    return (
      <div className={styles.deleteModalOverlay} onClick={handleCancel}>
        <div
          className={styles.deleteModalContent}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.deleteModalHeader}>
            <div className={styles.deleteModalIcon}>
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className={styles.deleteModalTitle}>Confirm Deletion</h3>
            <p className={styles.deleteModalMessage}>
              Are you sure you want to delete this{" "}
              {deleteConfirm.entityName.toLowerCase()}? This action cannot be
              undone.
            </p>
          </div>

          <div className={styles.deleteModalActions}>
            <button
              onClick={handleCancel}
              className={styles.deleteCancelButton}
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className={styles.deleteConfirmButton}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Add this to your Admin return statement (where you have other modals)
  return (
    <div className={styles.container}>
      <aside
        className={`${styles.sidebar} ${isMobileMenuOpen ? styles.active : ""}`}
      >
        <div className={styles.logo}>Mohmad Murtaza</div>

        <button
          className={styles.menuToggle}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>

        <nav>
          <ul className={styles.navList}>
            <li>
              <a
                href="#dashboard"
                className={styles.navItem}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation("dashboard");
                }}
              >
                📊 <span>Dashboard</span>
              </a>
            </li>

            <li className={styles.dropdownWrapper}>
              <button className={styles.navItemBtn}>
                🛠️ <span>Services</span>
                <svg
                  className={styles.dropdownArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={styles.dropdownMenu}>
                <li>
                  <a
                    href="#create-service"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("createService");
                    }}
                  >
                    Create Service
                  </a>
                </li>
                <li>
                  <a
                    href="#all-services"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      fetchServices();
                    }}
                  >
                    Get All Services
                  </a>
                </li>
              </ul>
            </li>

            <li className={styles.dropdownWrapper}>
              <button className={styles.navItemBtn}>
                🖼️ <span>Portfolio</span>
                <svg
                  className={styles.dropdownArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={styles.dropdownMenu}>
                <li>
                  <a
                    href="#create-project"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("createProject");
                    }}
                  >
                    Create Project
                  </a>
                </li>
                <li>
                  <a
                    href="#all-projects"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      fetchProjects();
                    }}
                  >
                    Get All Projects
                  </a>
                </li>
              </ul>
            </li>

            <li className={styles.dropdownWrapper}>
              <button className={styles.navItemBtn}>
                ⭐ <span>Testimonials</span>
                <svg
                  className={styles.dropdownArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={styles.dropdownMenu}>
                <li>
                  <a
                    href="#create-testimonial"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("createTestimonial");
                    }}
                  >
                    Create Testimonial
                  </a>
                </li>
                <li>
                  <a
                    href="#all-testimonials"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      fetchTestimonials();
                    }}
                  >
                    All Testimonials
                  </a>
                </li>
              </ul>
            </li>

            <li className={styles.dropdownWrapper}>
              <button className={styles.navItemBtn}>
                👥 <span>Team</span>
                <svg
                  className={styles.dropdownArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={styles.dropdownMenu}>
                <li>
                  <a
                    href="#create-team"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("createTeam");
                    }}
                  >
                    Create Team Member
                  </a>
                </li>
                <li>
                  <a
                    href="#all-team"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      fetchTeam();
                      setActiveView("allTeam");
                    }}
                  >
                    Get All Team Members
                  </a>
                </li>
              </ul>
            </li>

            <li>
              <a
                href="#messages"
                className={styles.navItem}
                onClick={(e) => {
                  e.preventDefault();
                  fetchMessages();
                }}
              >
                ✉️ <span>Messages</span>
                {messageCounts.new > 0 && (
                  <span className={styles.navBadge}>{messageCounts.new}</span>
                )}
              </a>
            </li>

            <li className={styles.dropdownWrapper}>
              <button className={styles.navItemBtn}>
                ⚙️ <span>Settings</span>
                <svg
                  className={styles.dropdownArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <ul className={styles.dropdownMenu}>
                <li>
                  <a
                    href="#profile"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("profile");
                    }}
                  >
                    Profile
                  </a>
                </li>
                <li>
                  <a
                    href="#change-password"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("changePassword");
                    }}
                  >
                    Change Password
                  </a>
                </li>
                <li>
                  <a
                    href="#logout"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLogout();
                    }}
                  >
                    Logout
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </aside>

      <main className={styles.main}>
        <div className={styles.content}>
          {/* Dashboard*/}
          {activeView === "dashboard" && (
            <div className={styles.dashboard}>
              <div className={styles.dashboardHeader}>
                <div className={styles.headerRow}>
                  <div>
                    <h1>Dashboard Overview</h1>
                    <p>Welcome back! Here's a quick summary of your content.</p>
                  </div>
                  <button
                    className={styles.refreshButton}
                    onClick={fetchDashboardData}
                    title="Refresh dashboard data"
                  >
                    <FaSync />
                  </button>
                </div>
              </div>

              {/* Stats Cards */}
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <div
                    className={styles.statIcon}
                    style={{ background: "#3b82f6" }}
                  >
                    <FaCode />
                  </div>
                  <div className={styles.statContent}>
                    <h3>{services.length || 0}</h3>
                    <p>Services</p>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div
                    className={styles.statIcon}
                    style={{ background: "#10b981" }}
                  >
                    <FaProjectDiagram />
                  </div>
                  <div className={styles.statContent}>
                    <h3>{projects.length || 0}</h3>
                    <p>Projects</p>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div
                    className={styles.statIcon}
                    style={{ background: "#f59e0b" }}
                  >
                    <FaStar />
                  </div>
                  <div className={styles.statContent}>
                    <h3>{testimonials.length || 0}</h3>
                    <p>Testimonials</p>
                  </div>
                </div>

                <div className={styles.statCard}>
                  <div
                    className={styles.statIcon}
                    style={{ background: "#8b5cf6" }}
                  >
                    <FaUsers />
                  </div>
                  <div className={styles.statContent}>
                    <h3>{teamMembers.length || 0}</h3>
                    <p>Team Members</p>
                  </div>
                </div>
              </div>

              {/* Quick Overview Section */}
              <div className={styles.overviewSection}>
                <h2>Content Overview</h2>
                <div className={styles.overviewGrid}>
                  <div className={styles.overviewCard}>
                    <h3>Recent Services</h3>
                    <div className={styles.overviewList}>
                      {services.slice(0, 3).map((service) => (
                        <div key={service._id} className={styles.overviewItem}>
                          <img
                            src={service.image}
                            alt={service.title}
                            className={styles.overviewImage}
                          />
                          <span>{service.title}</span>
                        </div>
                      ))}
                      {services.length === 0 && (
                        <p className={styles.noItems}>No services yet</p>
                      )}
                    </div>
                  </div>

                  <div className={styles.overviewCard}>
                    <h3>Recent Projects</h3>
                    <div className={styles.overviewList}>
                      {projects.slice(0, 3).map((project) => (
                        <div key={project._id} className={styles.overviewItem}>
                          <img
                            src={project.image}
                            alt={project.serviceTitle}
                            className={styles.overviewImage}
                          />
                          <span>{project.serviceTitle}</span>
                        </div>
                      ))}
                      {projects.length === 0 && (
                        <p className={styles.noItems}>No projects yet</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services */}
          {activeView === "allServices" && (
            <div>
              <h2>All Services</h2>
              {services.length === 0 ? (
                <p>No services found.</p>
              ) : (
                <div className={styles.tableContainer}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Technologies</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((service) => (
                        <tr key={service._id}>
                          <td>
                            {service.image ? (
                              <img
                                src={service.image}
                                alt={service.title}
                                className={styles.adminImage}
                              />
                            ) : (
                              <div className={styles.noImage}>No Image</div>
                            )}
                          </td>
                          <td>{service.title}</td>
                          <td>{service.description}</td>
                          <td>
                            {service.technologies &&
                            service.technologies.length > 0 ? (
                              <div className={styles.expertiseTags}>
                                {service.technologies.map((tech, index) => (
                                  <span key={index} className={styles.tag}>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className={styles.noExpertise}>
                                No technologies listed
                              </span>
                            )}
                          </td>
                          <td>
                            <button
                              className={styles.actionBtn}
                              title="Edit"
                              onClick={() => handleEdit(service, "services")}
                            >
                              <FaEdit />
                            </button>
                            <button
                              className={styles.actionBtn}
                              title="Delete"
                              onClick={() => handleDelete(service, "services")}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeView === "createService" && (
            <GenericForm
              formTitle="Create New Service"
              formDescription="Add a new service to your offerings"
              formFields={fieldConfigs.services}
              onSubmit={handleFormSubmit}
              onCancel={() => setActiveView("dashboard")}
              isSubmitting={creatingEntity && currentEntityType === "services"}
              submitButtonText="Create Service"
            />
          )}

          {/* Projects */}
          {activeView === "allProjects" && (
            <div>
              <h2>All Projects</h2>
              {projects.length === 0 ? (
                <p>No projects found.</p>
              ) : (
                <div className={styles.tableContainer}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Service Title</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((project) => (
                        <tr key={project._id}>
                          <td>
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.serviceTitle}
                                className={styles.adminImage}
                              />
                            ) : (
                              <div className={styles.noImage}>No Image</div>
                            )}
                          </td>
                          <td>{project.serviceTitle}</td>
                          <td>{project.category}</td>
                          <td>{project.description}</td>
                          <td>
                            <button
                              className={styles.actionBtn}
                              title="Edit"
                              onClick={() => handleEdit(project, "portfolio")}
                            >
                              <FaEdit />
                            </button>
                            <button
                              className={styles.actionBtn}
                              title="Delete"
                              onClick={() => handleDelete(project, "portfolio")}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeView === "createProject" && (
            <GenericForm
              formTitle="Create New Project"
              formDescription="Add a new project to your portfolio"
              formFields={fieldConfigs.portfolio}
              onSubmit={handleFormSubmit}
              onCancel={() => setActiveView("dashboard")}
              isSubmitting={creatingEntity && currentEntityType === "portfolio"}
              submitButtonText="Create Project"
            />
          )}

          {/* Testimonials */}
          {activeView === "allTestimonials" && (
            <div>
              <h2>All Testimonials</h2>
              {testimonials.length === 0 ? (
                <p>No testimonials found.</p>
              ) : (
                <div className={styles.tableContainer}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Company</th>
                        <th>Message</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testimonials.map((testimonial) => (
                        <tr key={testimonial._id}>
                          <td>
                            {testimonial.image ? (
                              <img
                                src={testimonial.image}
                                alt={testimonial.Name}
                                className={styles.adminImage}
                              />
                            ) : (
                              <div className={styles.noImage}>No Image</div>
                            )}
                          </td>
                          <td>{testimonial.Name}</td>
                          <td>{testimonial.company}</td>
                          <td>{testimonial.message}</td>
                          <td>{testimonial.rating}/5</td>
                          <td>
                            <button
                              className={styles.actionBtn}
                              title="Edit"
                              onClick={() =>
                                handleEdit(testimonial, "testimonials")
                              }
                            >
                              <FaEdit />
                            </button>
                            <button
                              className={styles.actionBtn}
                              title="Delete"
                              onClick={() =>
                                handleDelete(testimonial, "testimonials")
                              }
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeView === "createTestimonial" && (
            <GenericForm
              formTitle="Create New Testimonial"
              formDescription="Add a new client testimonial"
              formFields={fieldConfigs.testimonials}
              onSubmit={handleFormSubmit}
              onCancel={() => setActiveView("dashboard")}
              isSubmitting={
                creatingEntity && currentEntityType === "testimonials"
              }
              submitButtonText="Create Testimonial"
            />
          )}

          {/* ourTeam */}

          {activeView === "allTeam" && (
            <div>
              <h2>All Team Members</h2>
              {teamMembers.length === 0 ? (
                <p>No team members found.</p>
              ) : (
                <div className={styles.tableContainer}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Title</th>
                        <th>Expertise</th>
                        <th>Social Links</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamMembers.map((member) => (
                        <tr key={member._id}>
                          <td>
                            {member.image ? (
                              <img
                                src={member.image}
                                alt={member.name}
                                className={styles.adminImage}
                              />
                            ) : (
                              <div className={styles.noImage}>No Image</div>
                            )}
                          </td>
                          <td>{member.name}</td>
                          <td>{member.title}</td>
                          <td>
                            {member.expertise && member.expertise.length > 0 ? (
                              <div className={styles.expertiseTags}>
                                {member.expertise.map((skill, index) => (
                                  <span key={index} className={styles.tag}>
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className={styles.noExpertise}>
                                No expertise listed
                              </span>
                            )}
                          </td>
                          <td>
                            <div className={styles.socialLinks}>
                              {member.links?.linkedin && (
                                <a
                                  href={member.links.linkedin}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.socialLink}
                                  title="LinkedIn"
                                >
                                  <FaLinkedin />
                                </a>
                              )}
                              {member.links?.github && (
                                <a
                                  href={member.links.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.socialLink}
                                  title="GitHub"
                                >
                                  <FaGithub />
                                </a>
                              )}
                              {member.links?.portfolio && (
                                <a
                                  href={member.links.portfolio}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.socialLink}
                                  title="Portfolio"
                                >
                                  <FaGlobe />
                                </a>
                              )}
                              {!member.links?.linkedin &&
                                !member.links?.github &&
                                !member.links?.portfolio && (
                                  <span className={styles.noLinks}>
                                    No links
                                  </span>
                                )}
                            </div>
                          </td>
                          <td>
                            <button
                              className={styles.actionBtn}
                              title="Edit"
                              onClick={() => handleEdit(member, "team")}
                            >
                              <FaEdit />
                            </button>
                            <button
                              className={styles.actionBtn}
                              title="Delete"
                              onClick={() => handleDelete(member, "team")}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeView === "createTeam" && (
            <GenericForm
              formTitle="Create New Team Member"
              formDescription="Add a new team member to your profile"
              formFields={fieldConfigs.team}
              onSubmit={handleFormSubmit}
              onCancel={() => setActiveView("dashboard")}
              isSubmitting={creatingEntity && currentEntityType === "team"}
              submitButtonText="Create Team Member"
            />
          )}
          {/* Messages */}

          {activeView === "allMessages" && (
            <div>
              <div className={styles.sectionHeader}>
                <h2>Service Requests & Messages</h2>

                <div className={styles.filterBar}>
                  <button
                    className={`${styles.filterBtn} ${styles.filterAll}`}
                    onClick={() => fetchMessages()}
                  >
                    All ({messageCounts.total})
                  </button>
                  <button
                    className={`${styles.filterBtn} ${styles.filterNew}`}
                    onClick={() => fetchMessages("new")}
                  >
                    New ({messageCounts.new})
                  </button>
                  <button
                    className={`${styles.filterBtn} ${styles.filterRead}`}
                    onClick={() => fetchMessages("read")}
                  >
                    Read ({messageCounts.read})
                  </button>
                  <button
                    className={`${styles.filterBtn} ${styles.filterReplied}`}
                    onClick={() => fetchMessages("replied")}
                  >
                    Replied ({messageCounts.replied})
                  </button>
                  <button
                    className={`${styles.filterBtn} ${styles.filterClosed}`}
                    onClick={() => fetchMessages("closed")}
                  >
                    Closed ({messageCounts.closed})
                  </button>
                </div>
              </div>

              {messagesLoading ? (
                <p>Loading messages...</p>
              ) : messages.length === 0 ? (
                <p>No messages found.</p>
              ) : (
                <div className={styles.tableContainer}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Status</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Subject</th>
                        <th>Service</th>
                        <th>Received</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {messages.map((message) => (
                        <tr
                          key={message._id}
                          className={
                            message.status === "new" ? styles.newMessage : ""
                          }
                        >
                          <td>
                            <span
                              className={`${styles.statusBadge} ${
                                styles[message.status]
                              }`}
                            >
                              {message.status}
                            </span>
                          </td>
                          <td>{message.name}</td>
                          <td>{message.email}</td>
                          <td>{message.subject}</td>
                          <td>{message.service || "N/A"}</td>
                          <td>
                            {new Date(message.createdAt).toLocaleDateString()}
                          </td>
                          <td>
                            <button
                              className={styles.actionBtn}
                              title="View Details"
                              onClick={() => handleViewMessage(message)}
                            >
                              👁️
                            </button>
                            <button
                              className={styles.actionBtn}
                              title="Delete"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteMessage(message);
                              }}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {isModalOpen && (
        <MessageDetailModal
          selectedMessage={selectedMessage}
          onClose={() => setIsModalOpen(false)}
          onStatusUpdate={handleStatusUpdate}
          onAddNote={handleAddNote}
          updatingStatus={updatingStatus}
        />
      )}

      {isEditModalOpen && (
        <GenericEditModal
          entity={editingEntity}
          entityType={editModalType}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingEntity(null);
            setEditModalType("");
          }}
          onUpdate={handleUpdate}
          getEntityName={getEntityName} // ✅ Pass the function
        />
      )}

      {deleteConfirm.isOpen && <DeleteConfirmationModal />}
    </div>
  );
}

export default Admin;
