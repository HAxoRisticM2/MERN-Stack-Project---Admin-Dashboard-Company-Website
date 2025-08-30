// import React from "react";
// import styles from "./TeamCard.module.css";

// function TeamCard({ name, role, expertise, avatar, social }) {
//   return (
//     <div className={styles.teamCard}>
//       <div className={styles.teamAvatar}>{avatar}</div>
//       <h3>{name}</h3>
//       <p className={styles.teamPosition}>{role}</p>
//       <p>{expertise}</p>
//       <div className={styles.teamSocial}>
//         {Object.entries(social).map(([platform, url]) => (
//           <a
//             key={platform}
//             href={url}
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             {platform}
//           </a>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default TeamCard;
import React from "react";
import styles from "./TeamCard.module.css";

function TeamCard({ name, role, expertise, avatar, social }) {
  return (
    <div className={styles.teamCard}>
      <div className={styles.teamAvatar}>
        {avatar && avatar.startsWith("http") ? (
          // Show image if it's a URL
          <img
            src={avatar}
            alt={name}
            className={styles.avatarImage}
            onError={(e) => {
              console.error("❌ Team image failed to load:", avatar);
              e.target.style.display = "none";
            }}
          />
        ) : (
          // Show fallback avatar (emoji/icon)
          <span className={styles.avatarFallback}>{avatar || "👤"}</span>
        )}
      </div>
      <h3>{name}</h3>
      <p className={styles.teamPosition}>{role}</p>

      {/* Display expertise array */}
      {expertise && expertise.length > 0 && (
        <div className={styles.expertise}>
          {expertise.map((skill, index) => (
            <span key={index} className={styles.skillTag}>
              {skill}
            </span>
          ))}
        </div>
      )}

      {/* Display social links */}
      {social && (
        <div className={styles.teamSocial}>
          {Object.entries(social).map(
            ([platform, url]) =>
              url && (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {platform}
                </a>
              )
          )}
        </div>
      )}
    </div>
  );
}

export default TeamCard;
