import Image from 'next/image';
import Link from 'next/link';
import { FaGithub,} from 'react-icons/fa'; // Import icons

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-400 py-16">
      <div className="container mx-auto px-6">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr] gap-12 pb-10 border-b border-gray-700">
          {/* About Section */}
          <div className="md:pr-8 text-center md:text-left">
            <Link
              href="/"
              className="text-2xl font-bold text-white mb-4 inline-block">
              <div className="flex gap-3">
                <Image
                  src="/logo.jpg"
                  alt="JalYukt Logo"
                  width={32}
                  height={32}
                />
                <span>JalYukt</span>
              </div>
            </Link>
            <p>
              JalYukt is a digital initiative empowering Gram Panchayats to
              monitor and maintain rural water systems through transparency,
              analytics, and predictive insights. <br /> <br /> <br /> 
              <span>Developed by Team Lorem Ipsum </span> <br />
              <span>Smart India Hackathon 2025</span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium mb-5 text-lg text-center md:text-left">
              Quick Links
            </h4>
            <ul className="space-y-3 text-center md:text-left">
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  About Project
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Transparency Dashboard
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Download App
                </Link>
              </li>
            </ul>
          </div>

          {/* Developer & Community */}
          <div>
            <h4 className="text-white font-medium mb-5 text-lg text-center md:text-left">
              Developer & Community
            </h4>
            <ul className="space-y-3 text-center md:text-left">
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Github Repository
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Project Wiki / ReadMe
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  Figma Design File
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white hover:underline">
                  SIH Official Website
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-center pt-8 text-sm">
          &copy; 2025 JalYukt | Built by Team Lorem Ipsum | Smart India
          Hackathon
        </p>
      </div>
    </footer>
  );
};

export default Footer;
