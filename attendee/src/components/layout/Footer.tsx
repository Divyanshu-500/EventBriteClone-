import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1e0a3c] text-gray-300">
      {/* Main footer links */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Use Eventbrite */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Use Eventbrite</h3>
            <ul className="space-y-2">
              {['Create Events', 'Pricing', 'Event Marketing Platform', 'Eventbrite Mobile Ticket App', 'Eventbrite Check-In App', 'Eventbrite App Marketplace', 'Event Registration Software', 'Community Guidelines', 'FAQs', 'Sitemap'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Events */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Plan Events</h3>
            <ul className="space-y-2">
              {['Sell Tickets Online', 'Performing Arts Ticketing Software', 'Sell Concert Tickets Online', 'Event Payment System', 'Solutions for Professional Services', 'Event Management Software', 'Halloween Party Planning', 'Virtual Events Platform', 'QR Codes for Event Check-In', 'Post your event online'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Find Events */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Find Events</h3>
            <ul className="space-y-2">
              {['New Orleans Food & Drink Events', 'San Francisco Holiday Events', 'Tulum Music Events', 'Denver Hobby Events', 'Atlanta Pop Music Events', 'New York Events', 'Chicago Events', 'Events in Dallas Today', 'Los Angeles Events', 'Washington Events'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Connect With Us</h3>
            <ul className="space-y-2">
              {['Contact Support', 'Contact Sales'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">Also find us on:</p>
              <p className="text-xs text-gray-400">TikTok</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <p className="text-xs text-gray-500">© 2026 Eventbrite</p>
            <div className="flex flex-wrap gap-3">
              {['How It Works', 'Pricing', 'Contact Support', 'About', 'Blog', 'Help', 'Careers', 'Press', 'Impact', 'Investors', 'Security', 'Developers', 'Status'].map((item, i) => (
                <React.Fragment key={item}>
                  <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">{item}</a>
                  {i < 12 && <span className="text-gray-600 text-xs">·</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            {['Terms', 'Privacy', 'Accessibility', 'Cookies', 'Manage Cookie Preferences', 'Do Not Sell My Personal Information'].map((item, i) => (
              <React.Fragment key={item}>
                <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">{item}</a>
                {i < 5 && <span className="text-gray-600 text-xs">·</span>}
              </React.Fragment>
            ))}
            <span className="ml-auto text-xs text-gray-400 cursor-pointer hover:text-white flex items-center gap-1">
              <span>🌐</span> United States
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
