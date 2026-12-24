import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="fixed inset-0 bg-[#08111f] flex items-center justify-center z-[9999]">

      <div className="text-center">

        <motion.h1
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="text-5xl md:text-6xl font-extrabold"
        >
          <span className="text-white">Khushi</span>
          <span className="text-violet-500"> Portfolio</span>
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "220px" }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="h-1 bg-violet-500 rounded-full mx-auto mt-8"
        />

      </div>

    </div>
  );
}

export default Loader;