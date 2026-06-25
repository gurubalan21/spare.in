import { motion } from 'framer-motion';
// The image will be imported from assets once the user places it there.
// For now, we'll try to import it, but provide a fallback if it doesn't exist yet.
import founderImg from '../assets/founder.jpg';

const AboutFounder = () => {
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#1E2A78] to-[#0A1142] rounded-3xl overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row items-center">
            
            {/* Image Side */}
            <div className="w-full md:w-2/5 p-8 flex justify-center">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-[#00C8FF] to-[#FB641B] shadow-[0_0_30px_rgba(0,200,255,0.3)]"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  {/* We use an img tag pointing to the asset. We can handle errors gracefully with an onError if needed */}
                  <img 
                    src={founderImg} 
                    alt="Founder of Spare.in" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://ui-avatars.com/api/?name=Founder&background=0D8ABC&color=fff&size=512";
                    }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Text Side */}
            <div className="w-full md:w-3/5 p-8 md:p-12 text-white">
              <div className="mb-2 text-[#00C8FF] font-semibold tracking-wider text-sm">
                MEET THE FOUNDER
              </div>
              <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">
                Driven by Passion for <br/> <span className="text-[#00C8FF]">Automobiles</span>
              </h2>
              <div className="w-16 h-1 bg-[#FB641B] mb-6 rounded-full"></div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                "Our mission is to make high-quality, genuine spare parts accessible to every mechanic and enthusiast across India. We believe in transparency, speed, and uncompromising quality."
              </p>
              <div className="flex items-center gap-4 mt-8">
                <div>
                  <h4 className="font-bold text-xl text-white uppercase tracking-wider">GURU BALAN E</h4>
                  <p className="text-[#00C8FF] text-sm font-medium">Founder & CEO, Spare.in</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFounder;
