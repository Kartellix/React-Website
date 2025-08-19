import React, { useState } from 'react';

interface AboutSectionProps {
  title: string;
  name: string;
  role: string;
  description: string;
  profileImage: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ 
  title, 
  name, 
  role, 
  description,
  profileImage
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const newDescription = `A rare blend of technical virtuosity and strategic vision, Nivedan Rathi transforms how enterprises harness AI's potential. From IIT Bombay to pioneering AI-driven quality control at Agrix Labs, and scaling Meesho during its hypergrowth phase, his journey reflects breakthrough innovation at every turn.

Today, he's the strategic counsel behind AI transformation for industry titans like Kishore Biyani, architecting frameworks that integrate AI into organizational DNA.`; 

const hiddenContent = `His acclaimed masterclass at NTU Singapore on "The New Value & Skill Stack in the Post-AI World" stands testament to his ability to decode AI's business impact with precision and foresight.

Beyond his 70+ global keynotes, Nivedan leads the "AI Powered Entrepreneurs" community and designs next-generation AI curriculum, pursuing one mission: unlocking unprecedented value at the intersection of human creativity and artificial intelligence.

For leaders seeking to transform AI complexity into competitive advantage, Nivedan brings battle-tested expertise in crafting actionable strategies that deliver measurable impact.`;

  return (
    <section className="bg-gradient-to-b from-primary-50 to-white py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-4 sm:space-y-5 animate-fade-in order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-montserrat font-bold text-primary-500 animate-slide-up">
              {title}
            </h2>
            
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
                {name}
              </h1>
              <span className="font-montserrat font-semibold text-base sm:text-lg">{role}</span>
            </div>

            <div className="prose prose-gray max-w-none">
              <div className="text-primary-700 text-base sm:text-lg leading-relaxed font-montserrat">
                <p className="mb-4 whitespace-pre-line">
                  {newDescription}
                  {!isExpanded && (
                    <button
                      onClick={() => setIsExpanded(true)}
                      className="ml-2 text-accent-orange hover:text-accent-pink transition-colors duration-200 font-semibold underline"
                    >
                      read more...
                    </button>
                  )}
                </p>
                {isExpanded && (
                  <div className="animate-fade-in">
                    <p className="whitespace-pre-line mb-4">
                      {hiddenContent}
                    </p>
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="text-accent-orange hover:text-accent-pink transition-colors duration-200 font-semibold underline"
                    >
                      read less...
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative animate-scale-in max-w-sm mx-auto lg:mx-0 order-1 lg:order-2">
            <div className="bg-gradient-to-br from-accent-orange/20 to-accent-pink/20 rounded-3xl p-4 sm:p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
              <img 
                src={profileImage}
                alt={name}
                className="w-full h-auto object-cover rounded-2xl"
              />
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-12 h-12 sm:w-20 sm:h-20 bg-gradient-to-r from-accent-orange to-accent-pink rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-10 h-10 sm:w-16 sm:h-16 bg-gradient-to-r from-accent-pink to-primary-500 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};