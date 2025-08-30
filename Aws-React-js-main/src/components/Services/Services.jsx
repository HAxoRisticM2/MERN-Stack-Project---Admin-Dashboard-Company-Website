// import React from "react";
// import "./Services.css";
// import { services } from "../../data";

// const Services = () => {
//   return (
//     <section id="services" className="services">
//       <div className="container">
//         <div className="section-header">
//           <h2>
//             Our Services <span className="section-emoji"></span>
//           </h2>
//           <p>Innovative solutions designed to propel your business forward</p>
//         </div>

//         <div className="services-grid" id="servicesGrid">
//           {services.map((service) => (
//             <div key={service.id} className="service-card">
//               <div className="service-icon material-icons">{service.icon}</div>
//               <h3>{service.title}</h3>
//               <p>{service.description}</p>
//               <div className="technologies">
//                 {service.technologies.map((tech, index) => (
//                   <span key={index} className="tech-tag">
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
// export default Services;
import React, { useState, useEffect } from "react";
import "./Services.css";
import { serviceAPI } from "../../services/serviceAPI";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch services from backend
  const fetchServices = async () => {
    try {
      console.log("🔄 Fetching services from backend...");
      const response = await serviceAPI.getAll();
      console.log("✅ Services received:", response.data);

      // Get services from the correct path
      setServices(response.data.data.items);
    } catch (err) {
      console.error("❌ Error fetching services:", err);
      setError("Failed to load services. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when component loads
  useEffect(() => {
    fetchServices();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Loading services from database...</p>
          </div>
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p>🔄 Connecting to backend...</p>
          </div>
        </div>
      </section>
    );
  }

  // Show error state
  if (error) {
    return (
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p style={{ color: "red" }}>{error}</p>
          </div>
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p>⚠️ Please make sure your backend is running on port 4000</p>
            <button
              onClick={fetchServices}
              style={{ padding: "10px 20px", marginTop: "10px" }}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Show services from backend
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>
            Our Services <span className="section-emoji"></span>
          </h2>
          <p>Innovative solutions designed to propel your business forward</p>
        </div>

        <div className="services-grid" id="servicesGrid">
          {services.map((service) => (
            <div key={service._id} className="service-card">
              {/* SERVICE IMAGE (instead of icon) */}
              {service.image && (
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-img"
                  />
                </div>
              )}

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              {/* Technologies tags */}
              {service.technologies && service.technologies.length > 0 && (
                <div className="technologies">
                  {service.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
