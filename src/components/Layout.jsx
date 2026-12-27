import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Spinner from './Spinner';
import Topbar from './Topbar';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Hide spinner after mount/navigation
    const spinner = document.getElementById('spinner');
    if (spinner) {
      spinner.classList.remove('show');
    }

    // Re-initialize WOW.js animations on route change
    if (window.WOW) {
      new window.WOW().init();
    }

    // Re-initialize Owl Carousel and CounterUp if jQuery is loaded
    const $ = window.jQuery;
    if ($) {
      if ($('.header-carousel').length && $.fn.owlCarousel) {
        $('.header-carousel').owlCarousel({
          items: 1,
          autoplay: true,
          smartSpeed: 2000,
          center: false,
          dots: false,
          loop: true,
          margin: 0,
          nav: true,
          navText: [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>',
          ],
        });
      }

      if ($('.project-carousel').length && $.fn.owlCarousel) {
        $('.project-carousel').owlCarousel({
          autoplay: true,
          smartSpeed: 1000,
          center: false,
          dots: true,
          loop: true,
          margin: 25,
          nav: false,
          responsiveClass: true,
          responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 2 },
          },
        });
      }

      if ($('.testimonial-carousel').length && $.fn.owlCarousel) {
        $('.testimonial-carousel').owlCarousel({
          autoplay: true,
          smartSpeed: 1500,
          center: false,
          dots: true,
          loop: true,
          margin: 25,
          nav: true,
          navText: [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>',
          ],
          responsiveClass: true,
          responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 2 },
          },
        });
      }

      if ($('[data-toggle="counter-up"]').length && $.fn.counterUp) {
        $('[data-toggle="counter-up"]').counterUp({
          delay: 5,
          time: 2000,
        });
      }
    }
  }, [pathname]);

  return (
    <>
      <Spinner />
      <Topbar />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
