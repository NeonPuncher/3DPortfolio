import { motion } from "framer-motion"
import { Tilt } from 'react-tilt';
import { styles } from "../styles"
import { SectionWrapper } from "../hoc"
import { fadeIn, textVariant } from "../utils/motion"
import { artwork } from "../constants"

const Artwork = () => {

    const ArtworkCard = ({ index, name, image}) => (
        <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
        <Tilt options={{max: 45, scale: 1, speed: 450}} className="bg-tertiary p-5 rounded-2xl sm:w-[260px] w-full">
          <div className="relative w-[220px] h-[220px]">
            <img src={image} alt={name} className="w-full h-full object-cover rounded-2xl"/>
          </div>
        </Tilt>
      </motion.div>
    )

    return (
        <>
        <motion.div variants={textVariant()}> 
            <p className={styles.sectionSubText}>Personal Showcase</p>
            <h2 className={styles.sectionHeadText}>3D Renders</h2>
        </motion.div>
        <div className='mt-20 flex flex-wrap gap-7 justify-center items-center'>
            {artwork.map((project, index) => (
            <ArtworkCard key={`project-${index}`} index={index} {...project} />
        ))}
        </div>
        </>
      )
}


export default SectionWrapper(Artwork,"projects");