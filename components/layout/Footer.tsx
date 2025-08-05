
import React from 'react';
import { BRAND, COPYRIGHT_INFO } from '../../constants';
import { GithubIcon, LinkedinIcon, XIcon, YoutubeIcon } from '../shared/icons/SocialIcons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-secondary-dark mt-12 py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href={BRAND.socialMedia.github} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><GithubIcon /></a>
          <a href={BRAND.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><LinkedinIcon /></a>
          <a href={BRAND.socialMedia.x} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><XIcon /></a>
          <a href={BRAND.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors"><YoutubeIcon /></a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} {BRAND.organizationLongName}. All Rights Reserved.</p>
        <p className="text-xs mt-2">{COPYRIGHT_INFO}</p>
      </div>
    </footer>
  );
};

export default Footer;
