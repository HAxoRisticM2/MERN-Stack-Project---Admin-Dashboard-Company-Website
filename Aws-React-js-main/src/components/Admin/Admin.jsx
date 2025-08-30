// // import React, { useState, useEffect, useRef } from "react";
// // import styles from "./Admin.module.css";

// // function Admin() {
// //   const [UsermenuOpen, setUsersMenuOpen] = useState(false);
// //   const [SettingMenuOpen, setSettingMenuOpen] = useState(false);
// //   const sidebarRef = useRef(null);

// //   const toggleUsersMenu = () => {
// //     setUsersMenuOpen(!UsermenuOpen);
// //     setSettingMenuOpen(false);
// //   };

// //   const toggleSettingMenu = () => {
// //     setSettingMenuOpen(!SettingMenuOpen);
// //     setUsersMenuOpen(false);
// //   };

// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
// //         setUsersMenuOpen(false);
// //         setSettingMenuOpen(false);
// //       }
// //     };

// //     document.addEventListener("mousedown", handleClickOutside);
// //     return () => {
// //       document.removeEventListener("mousedown", handleClickOutside);
// //     };
// //   }, []);

// //   return (
// //     <div className={styles.container}>
// //       {/* Sidebar */}
// //       <aside className={styles.sidebar}>
// //         <div className={styles.logo}>Mohmad Murtaza</div>
// //         <nav>
// //           <ul ref={sidebarRef} className={styles.navList}>
// //             <li>
// //               <a href="#" className={styles.navItem}>
// //                 📊 <span>Dashboard</span>
// //               </a>
// //             </li>
// //             <li className={styles.dropdownWrapper}>
// //               <button className={styles.navItemBtn} onClick={toggleUsersMenu}>
// //                 👥 <span>Services</span>
// //               </button>
// //               {UsermenuOpen && (
// //                 <ul className={styles.dropdownMenu}>
// //                   <li>
// //                     <a href="#" className={styles.dropdownItem}>
// //                       Create service
// //                     </a>
// //                   </li>
// //                   <li>
// //                     <a href="#" className={styles.dropdownItem}>
// //                       Get all services
// //                     </a>
// //                   </li>
// //                   <li></li>
// //                 </ul>
// //               )}
// //             </li>
// //             <li className={styles.dropdownWrapper}>
// //               <button className={styles.navItemBtn} onClick={toggleSettingMenu}>
// //                 📦 <span>Settings</span>
// //               </button>
// //               {SettingMenuOpen && (
// //                 <ul className={styles.dropdownMenu}>
// //                   <li>
// //                     <a href="#" className={styles.dropdownItem}>
// //                       Create Setting
// //                     </a>
// //                   </li>
// //                   <li>
// //                     <a href="#" className={styles.dropdownItem}>
// //                       Update Setting
// //                     </a>
// //                   </li>
// //                   <li>
// //                     <a href="#" className={styles.dropdownItem}>
// //                       Delete Setting
// //                     </a>
// //                   </li>
// //                 </ul>
// //               )}
// //             </li>
// //           </ul>
// //         </nav>
// //       </aside>

// //       {/* Main Content */}
// //       <main className={styles.main}>
// //         <header className={styles.header}>
// //           <input
// //             type="text"
// //             placeholder="Quick finding..."
// //             className={styles.search}
// //           />
// //           <div className={styles.headerRight}>
// //             <button className={styles.notification}>
// //               🔔<span className={styles.notificationBadge}>9</span>
// //             </button>
// //             <img
// //               src="https://i.pravatar.cc/40"
// //               alt="profile"
// //               className={styles.profile}
// //             />
// //           </div>
// //         </header>
// //       </main>
// //     </div>
// //   );
// // }

// // export default Admin;
// import React from "react";
// import styles from "./Admin.module.css";

// function Admin() {
//   // All state and effect logic for dropdowns has been removed

//   return (
//     <div className={styles.container}>
//       {/* Sidebar */}
//       <aside className={styles.sidebar}>
//         <div className={styles.logo}>Mohmad Murtaza</div>
//         <nav>
//           <ul className={styles.navList}>
//             {/* Dashboard */}
//             <li>
//               <a href="#dashboard" className={styles.navItem}>
//                 📊 <span>Dashboard</span>
//               </a>
//             </li>
//             {/* Services */}
//             <li className={styles.dropdownWrapper}>
//               <button className={styles.navItemBtn}>
//                 🛠️ <span>Services</span>
//                 <svg
//                   className={styles.dropdownArrow}
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M6 9L12 15L18 9"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//               </button>
//               <ul className={styles.dropdownMenu}>
//                 <li>
//                   <a href="#create-service" className={styles.dropdownItem}>
//                     Create Service
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#all-services" className={styles.dropdownItem}>
//                     All Services
//                   </a>
//                 </li>
//               </ul>
//             </li>
//             {/* Portfolio  */}
//             <li className={styles.dropdownWrapper}>
//               <button className={styles.navItemBtn}>
//                 🖼️ <span>Portfolio</span>
//                 <svg
//                   className={styles.dropdownArrow}
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M6 9L12 15L18 9"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//               </button>
//               <ul className={styles.dropdownMenu}>
//                 <li>
//                   <a href="#projects" className={styles.dropdownItem}>
//                     create Project
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#skills" className={styles.dropdownItem}>
//                     get project
//                   </a>
//                 </li>
//               </ul>
//             </li>
//             {/* testimonial */}
//             <li className={styles.dropdownWrapper}>
//               <button className={styles.navItemBtn}>
//                 ⭐ <span>Testimonials</span>
//                 <svg
//                   className={styles.dropdownArrow}
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M6 9L12 15L18 9"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//               </button>
//               <ul className={styles.dropdownMenu}>
//                 <li>
//                   <a href="#create-service" className={styles.dropdownItem}>
//                     Create Testimonial
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#all-services" className={styles.dropdownItem}>
//                     All Testimonial
//                   </a>
//                 </li>
//               </ul>
//             </li>
//             {/* Team */}
//             <li className={styles.dropdownWrapper}>
//               <button className={styles.navItemBtn}>
//                 👥 <span>Team</span>
//                 <svg
//                   className={styles.dropdownArrow}
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M6 9L12 15L18 9"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//               </button>
//               <ul className={styles.dropdownMenu}>
//                 <li>
//                   <a href="#create-service" className={styles.dropdownItem}>
//                     Create User
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#all-services" className={styles.dropdownItem}>
//                     All users
//                   </a>
//                 </li>
//               </ul>
//             </li>
//             {/* Inquiries */}
//             <li>
//               <a href="#messages" className={styles.navItem}>
//                 ✉️ <span>Messages</span>
//                 {/* Optional: Add a small badge here later for unread messages */}
//                 {/* <span className={styles.navBadge}>3</span> */}
//               </a>
//             </li>

//             {/* Settings */}
//             <li className={styles.dropdownWrapper}>
//               <button className={styles.navItemBtn}>
//                 ⚙️ <span>Settings</span>
//                 <svg
//                   className={styles.dropdownArrow}
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     d="M6 9L12 15L18 9"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   />
//                 </svg>
//               </button>
//               <ul className={styles.dropdownMenu}>
//                 <li>
//                   <a href="#profile" className={styles.dropdownItem}>
//                     Profile
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#change-password" className={styles.dropdownItem}>
//                     Change Password
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#logout" className={styles.dropdownItem}>
//                     Logout
//                   </a>
//                 </li>
//               </ul>
//             </li>
//           </ul>
//         </nav>
//       </aside>

//       {/* Main Content remains the same */}
//       <main className={styles.main}>
//         <header className={styles.header}>
//           <input
//             type="text"
//             placeholder="Quick finding..."
//             className={styles.search}
//           />
//           <div className={styles.headerRight}>
//             <button className={styles.notification}>
//               🔔<span className={styles.notificationBadge}>9</span>
//             </button>
//             <img
//               src="https://i.pravatar.cc/40"
//               alt="profile"
//               className={styles.profile}
//             />
//           </div>
//         </header>
//       </main>
//     </div>
//   );
// }

// export default Admin;
import React, { useState } from "react";
import styles from "./Admin.module.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function Admin() {
  const [activeView, setActiveView] = useState("dashboard");
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Mobile menu state

  const fetchServices = async () => {
    try {
      const response = await fetch("/api/services");
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const result = await response.json();
      const servicesData = result.data.items;
      setServices(servicesData);
      setActiveView("allServices");
      setIsMobileMenuOpen(false); // Close menu after navigation
    } catch (error) {
      console.error("Failed to fetch services:", error);
      alert("Failed to fetch services. Check console for details.");
    }
  };
  //projects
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
      alert("Failed to fetch projects. Check console for details.");
    }
  };
  //testimonials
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
      alert("Failed to fetch testimonials. Check console for details.");
    }
  };
  // Function to handle navigation and close mobile menu
  const handleNavigation = (view) => {
    setActiveView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className={styles.container}>
      {/* Sidebar with conditional mobile class */}
      <aside
        className={`${styles.sidebar} ${isMobileMenuOpen ? styles.active : ""}`}
      >
        <div className={styles.logo}>Mohmad Murtaza</div>

        {/* Mobile menu toggle button */}
        <button
          className={styles.menuToggle}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button>

        <nav>
          <ul className={styles.navList}>
            {/* Dashboard */}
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

            {/* Services */}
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

            {/* Portfolio */}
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
                      fetchProjects(); // Changed from handleNavigation("allProjects")
                    }}
                  >
                    Get All Projects
                  </a>
                </li>
              </ul>
            </li>

            {/* Testimonials */}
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

            {/* Team */}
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
                    href="#create-user"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("createUser");
                    }}
                  >
                    Create User
                  </a>
                </li>
                <li>
                  <a
                    href="#all-users"
                    className={styles.dropdownItem}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigation("allUsers");
                    }}
                  >
                    All Users
                  </a>
                </li>
              </ul>
            </li>

            {/* Messages */}
            <li>
              <a
                href="#messages"
                className={styles.navItem}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation("messages");
                }}
              >
                ✉️ <span>Messages</span>
              </a>
            </li>

            {/* Settings */}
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
                      handleNavigation("logout");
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

      {/* Main Content */}
      <main className={styles.main}>
        <header className={styles.header}>
          <input
            type="text"
            placeholder="Quick finding..."
            className={styles.search}
          />
          <div className={styles.headerRight}>
            <button className={styles.notification}>
              🔔<span className={styles.notificationBadge}>9</span>
            </button>
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className={styles.profile}
            />
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className={styles.content}>
          {activeView === "dashboard" && (
            <div>
              <h2>Dashboard Overview</h2>
              <p>
                Welcome to your admin panel. Select a section from the sidebar
                to manage content.
              </p>
            </div>
          )}
          {/* services view */}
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
                        <th>Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((service) => (
                        <tr key={service._id}>
                          <td>{service.title}</td>
                          <td>{service.description}</td>
                          <td>
                            <button className={styles.actionBtn} title="Edit">
                              <FaEdit />
                            </button>
                            <button className={styles.actionBtn} title="Delete">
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

          {/* Add other views here as you build them */}

          {activeView === "createService" && (
            <div>
              <h2>Create New Service</h2>
              <p>Create service form will go here.</p>
            </div>
          )}
          {/* portfolio view */}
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
                        <th>Service Title</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((project) => (
                        <tr key={project._id}>
                          <td>{project.serviceTitle}</td>
                          <td>{project.category}</td>
                          <td>{project.description}</td>
                          <td>
                            <button className={styles.actionBtn} title="Edit">
                              <FaEdit />
                            </button>
                            <button className={styles.actionBtn} title="Delete">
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
          {/* testimonial view */}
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
                          <td>{testimonial.Name}</td>
                          <td>{testimonial.company}</td>
                          <td>{testimonial.message}</td>
                          <td>{testimonial.rating}/5</td>
                          <td>
                            <button className={styles.actionBtn} title="Edit">
                              <FaEdit />
                            </button>
                            <button className={styles.actionBtn} title="Delete">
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
    </div>
  );
}

export default Admin;
