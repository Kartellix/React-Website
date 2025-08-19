import React, { useState } from 'react';
import { NavigationItem } from '../types';
import { FaLinkedinIn, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  logo: string;
  navigation: NavigationItem[];
  ctaText: string;
  ctaLink: string;
}

export const Header: React.FC<HeaderProps> = ({ navigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-black bg-gradient-to-r backdrop-blur-md sticky top-0 z-50 transition-all duration-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white hover:text-accent-orange transition-colors duration-200 p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.external ? "_blank" : "_self"}
                rel={item.external ? "noreferrer noopener" : undefined}
                className="text-white text-sm lg:text-base font-montserrat font-medium hover:text-accent-pink transition-all duration-200 tracking-wider relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent-pink after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Logo - Centered on desktop, left-aligned on mobile */}
          <div className="flex-shrink-0 md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
            <div className="text-white font-montserrat font-bold text-lg sm:text-xl lg:text-2xl hover:text-accent-orange transition-colors duration-200">
              AI with Nivedan
            </div>
          </div>

          {/* Social Media Icons and Contact Button */}
          <div className="flex items-center space-x-3 sm:space-x-6 lg:space-x-10">
            {/* Social Icons - Hidden on small screens, shown on sm+ */}
            <div className="hidden sm:flex items-center space-x-3 lg:space-x-6 text-white text-base lg:text-lg">
              <a
                href="https://www.linkedin.com/in/nivedanrathi/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-orange transition-colors duration-200 p-1"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://x.com/nivedan_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-orange transition-colors duration-200 p-1"
              >
                <FaTwitter />
              </a>

              <a
                href="https://www.instagram.com/nivedan.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-orange transition-colors duration-200 p-1"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.youtube.com/@nivedan.ai25"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-orange transition-colors duration-200 p-1"
              >
                <FaYoutube />
              </a>
            </div>

            <a
              href="mailto:nivedan@futureandai.com?cc=team@futureandai.com"
              className="px-3 py-1.5 sm:px-4 sm:py-2 lg:px-6 lg:py-2 bg-accent-orange text-white font-montserrat font-medium text-sm sm:text-base rounded-full hover:bg-accent-orange/90 transition-all duration-200"
            >
              <span className="hidden sm:inline">Contact Me</span>
              <span className="sm:hidden">Contact</span>
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-4 pt-4">
              {navigation.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target={item.external ? "_blank" : "_self"}
                  rel={item.external ? "noreferrer noopener" : undefined}
                  className="text-white text-base font-montserrat font-medium hover:text-accent-pink transition-all duration-200 tracking-wider px-2 py-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              
              {/* Social Icons in Mobile Menu */}
              <div className="flex items-center space-x-6 text-white text-lg pt-4 px-2">
                <a
                  href="https://www.linkedin.com/in/nivedanrathi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-orange transition-colors duration-200"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://x.com/nivedan_ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-orange transition-colors duration-200"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://www.instagram.com/nivedan.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-orange transition-colors duration-200"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://www.youtube.com/@nivedan.ai25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-orange transition-colors duration-200"
                >
                  <FaYoutube />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
