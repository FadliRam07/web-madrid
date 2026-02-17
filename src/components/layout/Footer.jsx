import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-madridDark border-t border-madridGold py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-6 mb-6">
          {[{icon: FaFacebook, color: '#1877F2'}, 
            {icon: FaTwitter, color: '#1DA1F2'}, 
            {icon: FaInstagram, color: '#E4405F'}, 
            {icon: FaYoutube, color: '#FF0000'}].map((social, index) => (
            <a 
              key={index} 
              href="#" 
              className="text-2xl hover:opacity-80 transition-opacity"
              style={{color: social.color}}
            >
              <social.icon />
            </a>
          ))}
        </div>
        <p className="text-gray-400 mb-1">© 2026 Madridistas Fanbase. All rights reserved.</p>
        <p className="text-gray-500 text-sm">
          This is a fan site and is not officially affiliated with Real Madrid CF.
        </p>
      </div>
    </footer>
  )
}

export default Footer