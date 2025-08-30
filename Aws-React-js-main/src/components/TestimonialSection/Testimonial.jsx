// import React, { useRef, useState, useEffect } from "react";
// import styles from "./Testimonial.module.css";
// import { testimonialData } from "../../data";
// import TestimonialCard from "../TestimonialCard/TeastimonialCard";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// function Testimonial() {
//   const swiperRef = useRef(null);
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);

//   // ✅ Detect screen size changes
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 640);
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const validTestimonials = testimonialData.filter(
//     (testimonial) => testimonial.text && testimonial.name
//   );

//   const firstThreeTestimonials = validTestimonials.slice(0, 3);

//   const nextTestimonial = () => {
//     swiperRef.current?.swiper.slideNext();
//   };

//   const prevTestimonial = () => {
//     swiperRef.current?.swiper.slidePrev();
//   };

//   if (firstThreeTestimonials.length === 0) {
//     return <div className={styles.container}>No testimonials available</div>;
//   }

//   return (
//     <section id="testimonials" className={styles.testimonials}>
//       <div className={styles.container}>
//         <div className={styles["section-header"]}>
//           <h2>
//             What Our Clients Say{" "}
//             <span className={styles["section-emoji"]}></span>
//           </h2>
//           <p>Hear from our satisfied clients about their success stories</p>
//         </div>

//         <div className={styles["testimonials-slider"]}>
//           <Swiper
//             ref={swiperRef}
//             spaceBetween={30}
//             modules={[Pagination, Autoplay, Navigation]}
//             pagination={{
//               clickable: true,
//               el: `.${styles["custom-pagination"]}`,
//             }}
//             navigation={{
//               nextEl: `.${styles["testimonial-nav"]}.${styles.next}`,
//               prevEl: `.${styles["testimonial-nav"]}.${styles.prev}`,
//             }}
//             autoplay={{
//               delay: 3000,
//               disableOnInteraction: false,
//               pauseOnMouseEnter: false,
//             }}
//             loop={true}
//             breakpoints={{
//               0: { slidesPerView: 1 },
//               640: { slidesPerView: 2 },
//               1024: { slidesPerView: 1 },
//             }}
//           >
//             {isMobile
//               ? validTestimonials.map((testimonial) => (
//                   <SwiperSlide key={testimonial.id}>
//                     <TestimonialCard {...testimonial} />
//                   </SwiperSlide>
//                 ))
//               : [1, 2, 3].map((_, index) => (
//                   <SwiperSlide key={`slide-${index}`}>
//                     <div className={styles["testimonial-group"]}>
//                       {firstThreeTestimonials.map((testimonial) => (
//                         <TestimonialCard
//                           key={testimonial.id}
//                           {...testimonial}
//                         />
//                       ))}
//                     </div>
//                   </SwiperSlide>
//                 ))}
//           </Swiper>
//           <div className={styles["custom-pagination"]}></div>
//         </div>

//         <div className={styles["testimonials-navigation"]}>
//           <button
//             className={`${styles["testimonial-nav"]} ${styles.prev}`}
//             onClick={prevTestimonial}
//           >
//             ◄
//           </button>
//           <button
//             className={`${styles["testimonial-nav"]} ${styles.next}`}
//             onClick={nextTestimonial}
//           >
//             ►
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Testimonial;
import React, { useRef, useState, useEffect } from "react";
import styles from "./Testimonial.module.css";
import TestimonialCard from "../TestimonialCard/TeastimonialCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { testimonialAPI } from "../../services/testimonialAPI"; // Import API

function Testimonial() {
  const swiperRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  const [testimonials, setTestimonials] = useState([]); // Replace hardcoded data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch testimonials from backend
  const fetchTestimonials = async () => {
    try {
      console.log("🔄 Fetching testimonials from backend...");
      const response = await testimonialAPI.getAll();
      console.log("✅ Testimonials received:", response.data);

      // Get testimonials from the correct path
      setTestimonials(response.data.data.items);
    } catch (err) {
      console.error("❌ Error fetching testimonials:", err);
      setError(
        "Failed to load testimonials. Please check if backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when component loads
  useEffect(() => {
    fetchTestimonials();
  }, []);

  // ✅ Detect screen size changes
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Filter valid testimonials (now from backend)
  const validTestimonials = testimonials.filter(
    (testimonial) => testimonial.message && testimonial.Name // Backend uses message and Name
  );

  const firstThreeTestimonials = validTestimonials.slice(0, 3);

  const nextTestimonial = () => {
    swiperRef.current?.swiper.slideNext();
  };

  const prevTestimonial = () => {
    swiperRef.current?.swiper.slidePrev();
  };

  // Show loading state
  if (loading) {
    return (
      <section id="testimonials" className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles["section-header"]}>
            <h2>What Our Clients Say</h2>
            <p>Loading testimonials from database...</p>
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
      <section id="testimonials" className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles["section-header"]}>
            <h2>What Our Clients Say</h2>
            <p style={{ color: "red" }}>{error}</p>
          </div>
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <button
              onClick={fetchTestimonials}
              style={{ padding: "10px 20px", marginTop: "10px" }}
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (validTestimonials.length === 0) {
    return (
      <section id="testimonials" className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles["section-header"]}>
            <h2>What Our Clients Say</h2>
            <p>No testimonials available yet</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles["section-header"]}>
          <h2>
            What Our Clients Say{" "}
            <span className={styles["section-emoji"]}></span>
          </h2>
          <p>Hear from our satisfied clients about their success stories</p>
        </div>

        <div className={styles["testimonials-slider"]}>
          <Swiper
            ref={swiperRef}
            spaceBetween={30}
            modules={[Pagination, Autoplay, Navigation]}
            pagination={{
              clickable: true,
              el: `.${styles["custom-pagination"]}`,
            }}
            navigation={{
              nextEl: `.${styles["testimonial-nav"]}.${styles.next}`,
              prevEl: `.${styles["testimonial-nav"]}.${styles.prev}`,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
            loop={true}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 1 },
            }}
          >
            {isMobile
              ? validTestimonials.map((testimonial) => (
                  <SwiperSlide key={testimonial._id}>
                    {" "}
                    {/* Changed to _id */}
                    <TestimonialCard
                      name={testimonial.Name} // Backend uses Name (capital N)
                      company={testimonial.company}
                      text={testimonial.message} // Backend uses message
                      image={testimonial.image} // Backend uses image
                      rating={5} // Default rating since your model doesn't have it
                      avatar={testimonial.avatar} // Fallback
                    />
                  </SwiperSlide>
                ))
              : [1, 2, 3].map((_, index) => (
                  <SwiperSlide key={`slide-${index}`}>
                    <div className={styles["testimonial-group"]}>
                      {firstThreeTestimonials.map((testimonial) => (
                        <TestimonialCard
                          key={testimonial._id} // Changed to _id
                          name={testimonial.Name} // Backend uses Name
                          company={testimonial.company}
                          text={testimonial.message} // Backend uses message
                          image={testimonial.image} // Backend uses image
                          rating={5} // Default rating
                          avatar={testimonial.avatar} // Fallback
                        />
                      ))}
                    </div>
                  </SwiperSlide>
                ))}
          </Swiper>
          <div className={styles["custom-pagination"]}></div>
        </div>

        <div className={styles["testimonials-navigation"]}>
          <button
            className={`${styles["testimonial-nav"]} ${styles.prev}`}
            onClick={prevTestimonial}
          >
            ◄
          </button>
          <button
            className={`${styles["testimonial-nav"]} ${styles.next}`}
            onClick={nextTestimonial}
          >
            ►
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
