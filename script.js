// ===== AMBIENT TV DASHBOARD SCRIPT =====

class AmbientTVDashboard {
  constructor() {
    this.currentSection = 'Today';
    this.isScrolling = false;
    this.scrollTimeout = null;
    
    this.init();
  }

  init() {
    this.initFeatherIcons();
    this.initClock();
    this.initCarousel();
    this.initKeyboardNavigation();
    this.initAnimations();
    this.initWeather();
  }

  // Initialize Feather Icons
  initFeatherIcons() {
    feather.replace();
  }

  // Real-time clock with blinking colon
  initClock() {
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('date');

    const updateClock = () => {
      const now = new Date();
      
      // Format time
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const timeString = `${hours}<span class="colon">:</span>${minutes}`;
      
      // Format date
      const options = { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
      };
      const dateString = now.toLocaleDateString('en-US', options);
      
      clockElement.innerHTML = timeString;
      dateElement.textContent = dateString;
    };

    // Update immediately and then every second
    updateClock();
    setInterval(updateClock, 1000);
  }

  // Initialize carousel functionality (Simplified for hero layout)
  initCarousel() {
    const subCardsContainer = document.querySelector('.sub-cards-container');
    
    if (!subCardsContainer) return;

    // Mouse wheel horizontal scrolling for sub-cards only
    subCardsContainer.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      
      e.preventDefault();
      const scrollAmount = e.deltaY > 0 ? 200 : -200;
      subCardsContainer.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    });

    // Dummy scroll function for keyboard navigation compatibility
    this.scrollToSection = () => {};
  }

  // Update active section based on scroll position (Disabled for hero layout)
  updateActiveSection() {
    // Hero layout uses fixed "Today" heading
    return;
  }

  // Animate heading change with fade effect
  animateHeadingChange(heading, newText) {
    heading.style.opacity = '0';
    heading.style.transform = 'translateY(-4px)';
    
    setTimeout(() => {
      heading.textContent = newText;
      heading.style.opacity = '1';
      heading.style.transform = 'translateY(0)';
    }, 100);
  }

  // Keyboard navigation (Simplified for hero layout)
  initKeyboardNavigation() {
    // Focus management for hero and sub-cards
    const heroCard = document.querySelector('.hero-card');
    const subCards = document.querySelectorAll('.sub-card');
    
    if (heroCard) {
      heroCard.tabIndex = 0;
      heroCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.handleCardClick(heroCard);
        }
      });
      heroCard.addEventListener('click', () => {
        this.handleCardClick(heroCard);
      });
    }

    subCards.forEach((card, index) => {
      card.tabIndex = 0;
      
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.handleCardClick(card);
        }
      });

      card.addEventListener('click', () => {
        this.handleCardClick(card);
      });
    });
  }

  // Handle card selection/click
  handleCardClick(card) {
    // Add click animation
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);

    // Get card info
    const title = card.querySelector('.card-title')?.textContent;
    const meta = card.querySelector('.card-meta')?.textContent;
    
    console.log(`Card selected: ${title} (${meta})`);
    
    // Here you would typically navigate to the content
    // or trigger a modal/overlay
    this.showCardSelection(title, meta);
  }

  // Show card selection feedback
  showCardSelection(title, meta) {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      padding: 2rem 3rem;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      z-index: 1000;
      text-align: center;
      font-family: var(--font-sans);
      animation: fadeInScale 200ms ease-out;
    `;
    
    notification.innerHTML = `
      <h3 style="margin: 0 0 0.5rem 0; color: var(--color-text-heading); font-size: 1.5rem;">${title}</h3>
      <p style="margin: 0; color: var(--color-text-meta);">${meta}</p>
    `;

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInScale {
        from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
        to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove notification after 2 seconds
    setTimeout(() => {
      notification.style.animation = 'fadeInScale 200ms ease-out reverse';
      setTimeout(() => {
        document.body.removeChild(notification);
        document.head.removeChild(style);
      }, 200);
    }, 2000);
  }

  // Initialize loading animations for cards
  initAnimations() {
    const cards = document.querySelectorAll('.card');
    
    // Stagger card entrance animations
    cards.forEach((card, index) => {
      card.classList.add('loading');
      setTimeout(() => {
        card.classList.remove('loading');
      }, 100 + index * 50); // Stagger by 50ms each
    });

    // Parallax effect for backdrop
    let ticking = false;
    const updateParallax = () => {
      const carousel = document.getElementById('carousel');
      if (!carousel) return;
      
      const scrolled = carousel.scrollLeft;
      const rate = scrolled * -0.1; // Subtle parallax
      
      const backdrop = document.querySelector('.backdrop-image');
      if (backdrop) {
        backdrop.style.transform = `translateX(${rate}px)`;
      }
      
      ticking = false;
    };

    document.getElementById('carousel')?.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
  }

  // Initialize weather (mock data for demo)
  initWeather() {
    const weatherIcon = document.querySelector('.weather-icon');
    const temperature = document.querySelector('.temperature');
    
    // Simulate weather updates
    const weatherStates = [
      { icon: '☀️', temp: 72 },
      { icon: '⛅', temp: 68 },
      { icon: '🌤️', temp: 75 },
      { icon: '🌧️', temp: 65 }
    ];

    let currentWeatherIndex = 0;
    
    // Update weather every 30 seconds for demo
    setInterval(() => {
      currentWeatherIndex = (currentWeatherIndex + 1) % weatherStates.length;
      const weather = weatherStates[currentWeatherIndex];
      
      if (weatherIcon && temperature) {
        weatherIcon.style.opacity = '0';
        temperature.style.opacity = '0';
        
        setTimeout(() => {
          weatherIcon.textContent = weather.icon;
          temperature.textContent = `${weather.temp}°`;
          weatherIcon.style.opacity = '1';
          temperature.style.opacity = '1';
        }, 150);
      }
    }, 30000); // 30 seconds
  }
}

// ===== NAVIGATION RAIL INTERACTIONS =====
class NavigationRail {
  constructor() {
    this.init();
  }

  init() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        this.setActiveItem(item);
        this.handleNavigation(index);
      });

      // Keyboard support
      item.tabIndex = 0;
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });
  }

  setActiveItem(activeItem) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    activeItem.classList.add('active');
  }

  handleNavigation(index) {
    const sections = ['home', 'tv', 'music', 'settings'];
    const section = sections[index];
    
    console.log(`Navigating to: ${section}`);
    
    // Add visual feedback
    const activeItem = document.querySelector('.nav-item.active');
    if (activeItem) {
      activeItem.style.transform = 'scale(0.95)';
      setTimeout(() => {
        activeItem.style.transform = '';
      }, 100);
    }
  }
}

// ===== INITIALIZE DASHBOARD =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize main dashboard
  const dashboard = new AmbientTVDashboard();
  
  // Initialize navigation
  const navigation = new NavigationRail();
  
  // Global error handling
  window.addEventListener('error', (e) => {
    console.error('Dashboard error:', e.error);
  });
  
  // Performance monitoring
  if (window.requestIdleCallback) {
    requestIdleCallback(() => {
      console.log('Dashboard initialized and ready');
    });
  }
});

// ===== UTILITY FUNCTIONS =====

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/gh/iamdustan/smoothscroll@master/src/smoothscroll.js';
  document.head.appendChild(script);
}

// Debounce utility
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle utility
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
} 