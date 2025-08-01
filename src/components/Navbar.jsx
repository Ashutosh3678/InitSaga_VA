import { useState, useEffect, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

// Memoize the navbar to prevent unnecessary re-renders
const Navbar = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  const navigation = [
    { name: 'Home', section: 'hero', href: '/Home', icon: 'ri-home-line' },
    { name: 'FAQS', href: '/faq', icon: 'ri-slideshow-line' },
    { name: 'Events', href: '/events', icon: 'ri-calendar-event-line' },
    { name: 'Team', href: '/team', icon: 'ri-team-line' },
    // { name: 'Sponsors', href: '/sponsors', icon: 'ri-money-dollar-circle-line' },
    // { name: 'Conference', href: '/conference', icon: 'ri-slideshow-line' },
    { name: 'Contact', href: '#contact', icon: 'ri-mail-line' },
  ];

  // Handle scroll to hide/show navbar for better mobile performance
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const threshold = 10;
      const isScrollingDown = prevScrollPos < currentScrollPos;
      const isScrollingUp = prevScrollPos > currentScrollPos + 5;

      // On mobile, hide navbar when scrolling down to save rendering performance
      if (window.innerWidth <= 768) {
        // Check if scrolling down more than threshold
        if (isScrollingDown && currentScrollPos > threshold) {
          setVisible(false);
        } else if (isScrollingUp) {
          setVisible(true);
        }
      } else {
        // On desktop always show navbar
        setVisible(true);
      }

      setPrevScrollPos(currentScrollPos);
    };

    // Use passive event listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const handleScrollToContact = (event) => {
    event.preventDefault();
    if (window.location.pathname !== '/Home') {
      navigate('/Home');
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  const handleNavigation = (href, event) => {
    event.preventDefault();
    navigate(href);
    window.scrollTo(0, 0);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav
  className={`hidden md:flex fixed left-6 top-1/2 z-[1000]`}
  style={{
    transform: 'translateY(-50%)', // Ensures proper centering
  }}
>
  <div className="backdrop-blur-lg bg-black/20 border border-pink-500/30 rounded-2xl transition-all duration-500 ease-in-out hover:bg-black/30">
    <div className="flex flex-col items-center gap-3 py-3">
      {navigation.map((item, index) => (
        <Link
          key={item.name}
          to={item.name === 'Contact' ? '#' : item.href}
          onClick={(e) => item.name === 'Contact' ? handleScrollToContact(e) : handleNavigation(item.href, e)}
          style={{
            transitionDelay: `${index * 50}ms`,
            transform: 'translateZ(0)', // Force GPU acceleration
          }}
          className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 
            transition-all duration-500 ease-in-out will-change-transform
            hover:text-pink-400 hover:bg-pink-500/10 hover:scale-105
            ${!isOpen && 'justify-center'} group relative`}
        >
          <i className={`${item.icon} text-2xl transition-transform px-[3px] duration-500 ease-in-out group-hover:scale-110`}></i>
          {isOpen ? (
            <span className="text-base font-medium transition-opacity duration-500 ease-in-out">
              {item.name}
            </span>
          ) : (
            <span className="absolute left-full ml-3 px-3 py-2 bg-black/80 text-pink-400 text-base rounded-lg 
              opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out 
              transform translate-x-2 group-hover:translate-x-0
              whitespace-nowrap shadow-lg will-change-transform">
              {item.name}
            </span>
          )}
        </Link>
      ))}
    </div>
  </div>
</nav>

      {/* Mobile Navigation - only render when visible for better performance */}
      <div 
        className={`md:hidden fixed top-4 right-4 z-[1000] transition-transform duration-300 will-change-transform ${
          visible ? 'translate-y-0' : '-translate-y-16'
        }`}
        style={{
          transform: 'translateZ(0)' // Force GPU acceleration
        }}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg bg-black/20 backdrop-blur-lg border border-pink-500/30"
        >
          {isOpen ? (
            <XMarkIcon className="h-6 w-6 text-pink-400" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-pink-400" />
          )}
        </button>

        {isOpen && (
          <div 
            className="fixed inset-0 bg-black/95 backdrop-blur-lg z-[999]"
            style={{
              transform: 'translateZ(0)' // Force GPU acceleration
            }}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-black/20 backdrop-blur-lg border border-pink-500/30 hover:bg-pink-500/10"
            >
              <XMarkIcon className="h-6 w-6 text-pink-400" />
            </button>
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.name === 'Contact' ? '#' : item.href}
                  onClick={(e) => item.name === 'Contact' ? handleScrollToContact(e) : handleNavigation(item.href, e)}
                  className="flex items-center space-x-4 text-gray-300 hover:text-pink-400 transition-colors duration-300"
                >
                  <i className={`${item.icon} text-2xl`}></i>
                  <span className="text-xl font-medium">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
});

export default Navbar;