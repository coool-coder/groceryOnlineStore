import { BikeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { footerData } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-app-green text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* top  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <BikeIcon className="size-6 text-white" />
              <span className="text-xl font-semibold">
                {footerData.brand.name}
              </span>
            </Link>
            <p className="text-sm text-white/70 mb-4">
              {footerData.brand.description}
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4 mb-4">
              {footerData.brand.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-app-orange transition-colors duration-300">
                  <social.icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
          {/* Dynamic Sections */}
          {footerData.sections.map((section, index) => (
            <div key={index} className="mb-4">
              <h3 className="text-lg font-semibold mb-2">{section.title}</h3>
              <ul>
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex} className="mb-1">
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="text-sm text-white/70 hover:text-white">
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-white/70 hover:text-white">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase mb-4">Contact Us</h3>
            <ul>
              {footerData.contact.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <li
                    key={index}
                    className="flex gap-3 text-sm text-white/70 py-1.5">
                    <Icon className="size-4 text-white" /> {contact.text}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* bottom */}

       
      </div>
       <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white-50">{footerData.bottom.copyright}</p>
          <div className="flex gap-4">
            {footerData.bottom.links.map((link, index) => (
              <a key={index} href={link.href} className="text-xs text-white/50 hover:text-white/90">
                {link.label}
              </a>
            ))}
          </div>
        </div>
    </footer>
  );
};

export default Footer;
