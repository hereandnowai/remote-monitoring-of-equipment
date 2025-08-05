
import React from 'react';
import { BRAND } from '../../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-secondary-dark shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href={BRAND.website} target="_blank" rel="noopener noreferrer" className="flex-shrink-0">
              <img className="h-12" src={BRAND.logo.title} alt={BRAND.organizationShortName} />
            </a>
            <div className="hidden md:block ml-6">
               <h1 className="text-xl font-bold text-gray-100 tracking-wider">Remote Equipment Monitoring System</h1>
               <p className="text-sm text-brand-primary font-light">{BRAND.slogan}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
