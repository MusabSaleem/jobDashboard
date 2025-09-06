import { 
  FaTiktok, 
  FaInstagram, 
  FaTwitter, 
  FaSnapchatGhost, 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcAmex 
} from "react-icons/fa";
import logo from '../assets/images/logo.png';
import appStore from '../assets/images/appStore.png';
import playStore from '../assets/images/playStore.png';

export default function Footer() {
  return (
    <footer className="bg-[#101a0f] text-white px-6 md:px-16 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Left Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-light leading-snug">
            Join us for an <br /> unforgettable experience
          </h2>
          <div className="mt-6">
                  <img src={logo} alt="The Groves Logo" className="h-20 w-auto" />
          </div>
        </div>

        {/* Middle Section */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold tracking-wide">LOCATION</h3>
            <p className="text-sm mt-1">
              Al-Hizam Park <br />
              Al-Semairi, Yanbu Al Bahr 46455 <br />
              Riyadh Saudi Arabia
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide">WORKING HOURS</h3>
            <p className="text-sm mt-1">
              Sun until Thurs: 4:00PM <br />
              Fri & Sat: 2:30PM
            </p>
            <p className="text-sm mt-2">
              Gates Close at: <br />
              Sat until Wed: 12:00AM <br />
              Thu & Fri: 12:30AM
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold tracking-wide">GUEST SERVICE CALL</h3>
            <p className="text-sm mt-1">
              cc@thegroves-sa.com <br />
              920001672 <br />
              +966556631309
            </p>
          </div>

          {/* App Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide">DOWNLOAD THE GROVES APP</h3>
            <div className="flex gap-4 mt-3 justify-center md:justify-start">
              <img src={appStore} alt="App Store" className="h-10" />
              <img src={playStore} alt="Google Play" className="h-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <div className="flex gap-6">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>

        <p>©2023 The Groves for Entertainment</p>

        <div className="flex gap-4 text-xl">
          <FaTiktok />
          <FaInstagram />
          <FaTwitter />
          <FaSnapchatGhost />
        </div>

        <div className="flex gap-2 text-2xl">
          <FaCcVisa />
          <FaCcMastercard />
          <FaCcAmex />
        </div>
      </div>
    </footer>
  );
}
