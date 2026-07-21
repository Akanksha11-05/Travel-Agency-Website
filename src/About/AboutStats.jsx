import React from 'react'
import { motion } from "framer-motion";
const AboutStats = () => {
  return (
   <div>
     <section className="pb-24">
           <div className="max-w-7xl mx-auto px-6">
   
             <div className="grid md:grid-cols-3 gap-8">
   
               {[
                 {
                   number: "50+",
                   title: "Destinations",
                   desc: "Explore breathtaking locations worldwide.",
                 },
                 {
                   number: "10K+",
                   title: "Happy Travelers",
                   desc: "Creating unforgettable travel memories.",
                 },
                 {
                   number: "5+",
                   title: "Years Experience",
                   desc: "Trusted by thousands of explorers.",
                 },
               ].map((item, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, y: 80 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: index * 0.2 }}
                   viewport={{ once: true }}
                   whileHover={{ y: -10 }}
                   className="rounded-3xl bg-white shadow-xl border border-slate-100 p-10 text-center"
                 >
                   <h2 className="text-5xl font-bold text-cyan-600">
                     {item.number}
                   </h2>
   
                   <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                     {item.title}
                   </h3>
   
                   <p className="mt-3 text-slate-500 leading-7">
                     {item.desc}
                   </p>
                 </motion.div>
               ))}
   
             </div>
   
           </div>
         </section>
   </div>
      
  )
}

export default AboutStats