const ZeptoBanners = () => {
  return (
    <section className="pb-6 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row gap-4">
          
          {/* Left Banner */}
          <div className="w-full md:w-1/2 rounded-2xl bg-[#F6EDFF] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group cursor-pointer">
            <div className="z-10 relative">
              <h3 className="text-[#6D28D9] font-bold text-lg tracking-wider uppercase mb-6">ALL NEW SPARE.IN EXPERIENCE</h3>
              
              <div className="flex gap-4 mb-8">
                <div className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#8B5CF6] rounded text-white flex items-center justify-center font-bold text-xl shadow-inner">S</div>
                  <div>
                    <p className="text-xl font-extrabold text-[#3B0060]">₹0 FEES</p>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FFB800] rounded-full text-white flex items-center justify-center font-bold text-xl shadow-inner border-[3px] border-white ring-1 ring-gray-100">₹</div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold leading-tight">EVERYDAY</p>
                    <p className="text-sm font-extrabold text-[#3B0060] leading-tight">LOWEST PRICES*</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-[13px] font-bold text-[#10B981]">
                <div className="flex items-center gap-1"><span className="bg-[#10B981] text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">✓</span> ₹0 Handling Fee</div>
                <div className="flex items-center gap-1"><span className="bg-[#10B981] text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">✓</span> ₹0 Delivery Fee*</div>
                <div className="flex items-center gap-1"><span className="bg-[#10B981] text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">✓</span> ₹0 Rain & Surge Fee</div>
              </div>
            </div>
            {/* Background elements to mimic the Zepto bags */}
            <div className="absolute right-[-20px] bottom-[-20px] opacity-10 blur-xl">
               <div className="w-64 h-64 bg-[#6D28D9] rounded-full"></div>
            </div>
          </div>

          {/* Right Banner */}
          <div className="w-full md:w-1/2 rounded-2xl bg-[#1E2A4F] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group cursor-pointer">
            <div className="z-10 relative w-2/3">
              <h2 className="text-3xl font-extrabold mb-3">Garage Corner</h2>
              <p className="text-sm font-medium text-gray-200 mb-8 leading-relaxed">
                Get premium tools, fresheners & more in Minutes this summer with Spare.in!
              </p>
              <button className="bg-white text-gray-900 font-extrabold px-6 py-2.5 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                Order now
              </button>
            </div>
            
            {/* Background Image / Items */}
            <div className="absolute right-0 bottom-0 w-1/2 h-full">
              <img 
                src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=300&q=80" 
                alt="Garage Tools" 
                className="w-full h-full object-cover rounded-br-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E2A4F] to-transparent"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ZeptoBanners;
