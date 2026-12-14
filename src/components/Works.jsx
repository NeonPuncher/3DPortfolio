import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { projects } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';

const ProjectCard = ({ index, name, description, tags, images, isExpanded, onClick, isBelowExpanded }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false); // Track hover state

  // Auto-slide effect
  useEffect(() => {
    let interval;
    if (isExpanded) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 3000); // Change image every 3 seconds
    }
    return () => clearInterval(interval); // Clear the interval on unmount or isExpanded change
  }, [isExpanded, images.length]);

  return (
    <motion.div
      onClick={() => onClick(index)}
      initial={{ scale: 1, opacity: 1 }}
      animate={{
        scale: isExpanded ? 1 : 1,
        opacity: isExpanded || !isBelowExpanded ? 1 : 0.7,
        width: isExpanded ? "100%" : "300px",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`cursor-pointer ${isExpanded ? "z-10" : ""}`}
      style={{
        gridColumn: isExpanded ? "auto" : "auto",
      }}
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        disabled={isExpanded} // Disable tilt if expanded
        className={`${isHovered ? "bg-background p-5 rounded-2xl w-full " : "bg-tertiary p-5 rounded-2xl w-full"}` }
        onMouseEnter={() => setIsHovered(true)} // Set hover state
        onMouseLeave={() => setIsHovered(false)} // Reset hover state
      >
        <div
          className={`relative overflow-hidden w-full ${isExpanded ? "h-[500px]" : "h-[230px]"}`} // Image height changes when expanded
        >
          <motion.div
            className="flex w-full h-full"
            initial={false}
            animate={{
              x: `-${currentImageIndex * 100}%`,
            }}
            transition={{
              type: "spring",
              stiffness: 50,
              damping: 20,
            }}
            style={{ display: "flex" }}
          >
            {images.map((image, i) => (
              <img
                key={i}
                src={image}
                alt={`${name} image ${i}`}
                className="w-full h-full object-cover flex-shrink-0"
                style={{ width: "100%", height: "100%" }}
              />
            ))}
          </motion.div>

          {isExpanded && (
            <div className="absolute inset-0 flex justify-between items-center px-4">
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent parent click
                  setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
                }}
                className="bg-black bg-opacity-50 text-white p-2 rounded-full"
              >
                &#8249;
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent parent click
                  setCurrentImageIndex((prev) => (prev + 1) % images.length);
                }}
                className="bg-black bg-opacity-50 text-white p-2 rounded-full"
              >
                &#8250;
              </button>
            </div>
          )}
        </div>
        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};


const Works = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleCardClick = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Projects</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          As a 3D artist, my approach to projects is deeply rooted in understanding and realizing
          the vision of my clients. From the initial concept discussions to the final render,
          I prioritize clear communication and collaboration, ensuring that every detail reflects
          the client's wishes. By combining technical expertise with creative intuition,
          I strive to deliver results that not only meet but exceed their aspirations.
          In every project, my goal is to pair the precision of 3D design with the personalized
          touch that fulfills the unique desires of each client, ultimately creating a both professional
          and creative outcome.
        </motion.p>
      </div>

      <div
        className={`mt-20 grid gap-7`}
        style={{
          gridTemplateColumns: expandedIndex === null ? "repeat(auto-fit, minmax(360px, 1fr))" : "1fr",
        }}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            {...project}
            images={project.images} // Pass an array of images
            isExpanded={expandedIndex === index}
            isBelowExpanded={expandedIndex !== null && index !== expandedIndex}
            onClick={handleCardClick}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");