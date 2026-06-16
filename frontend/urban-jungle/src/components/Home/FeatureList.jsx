import React from 'react';

// Component nhận props 'features' là một mảng chứa các object (icon, title, desc)
const FeatureList = ({ features }) => {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12 bg-white py-20 border-b border-gray-100 font-roboto">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center group cursor-default">
              
              {/* Phần Icon */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-md bg-[#ECF4D6] text-[#1A1A1A] transition-transform duration-300 group-hover:scale-110">
                {feature.icon}
              </div>
              
              {/* Phần Tiêu đề */}
              <h3 className="mb-2 text-lg font-bold text-[#1A1A1A]">
                {feature.title}
              </h3>
              
              {/* Phần Mô tả */}
              <p className="text-sm text-gray-500 font-light">
                {feature.desc}
              </p>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default FeatureList;