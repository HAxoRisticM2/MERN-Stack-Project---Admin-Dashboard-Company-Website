// import React from "react";

// import styles from "./Team.module.css";
// import { teamData } from "../../data";
// import TeamCard from "../TeamCard/TeamCard";

// function Team() {
//   return (
//     <section id="team" className={styles.team}>
//       <div className={styles.container}>
//         <div className={styles.sectionHeader}>
//           <h2>
//             Meet Our Team <span className={styles.sectionEmoji}></span>
//           </h2>
//           <p>The brilliant minds behind our innovative solutions</p>
//         </div>
//         <div className={styles.teamGrid}>
//           {teamData.map((member) => (
//             <TeamCard
//               key={member.id}
//               name={member.name}
//               role={member.role}
//               expertise={member.expertise}
//               avatar={member.avatar}
//               social={member.social}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Team;
import React, { useState, useEffect } from "react";
import styles from "./Team.module.css";
import TeamCard from "../TeamCard/TeamCard";
import { teamAPI } from "../../services/teamAPI"; // Import API

function Team() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch team from backend
  const fetchTeam = async () => {
    try {
      console.log("🔄 Fetching team from backend...");
      const response = await teamAPI.getAll();
      console.log("✅ Team received:", response.data);

      // Get team from the correct path
      setTeam(response.data.data.items);
    } catch (err) {
      console.error("❌ Error fetching team:", err);
      setError("Failed to load team. Please check if backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when component loads
  useEffect(() => {
    fetchTeam();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <section id="team" className={styles.team}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Meet Our Team</h2>
            <p>Loading team members...</p>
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
      <section id="team" className={styles.team}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Meet Our Team</h2>
            <p style={{ color: "red" }}>{error}</p>
          </div>
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <button
              onClick={fetchTeam}
              style={{ padding: "10px 20px", marginTop: "10px" }}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="team" className={styles.team}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2>
            Meet Our Team <span className={styles.sectionEmoji}></span>
          </h2>
          <p>The brilliant minds behind our innovative solutions</p>
        </div>
        <div className={styles.teamGrid}>
          {team.map((member) => (
            <TeamCard
              key={member._id} // Changed to _id
              name={member.name}
              role={member.title} // Backend uses 'title', frontend expects 'role'
              expertise={member.expertise}
              avatar={member.image} // Backend uses 'image', frontend expects 'avatar'
              social={member.links} // Backend uses 'links', frontend expects 'social'
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
