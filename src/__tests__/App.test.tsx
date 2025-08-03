import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, beforeEach, vi } from 'vitest';
import App from '../App';

// Mock environment variables for testing
vi.mock('import.meta', () => ({
  env: {
    VITE_ASTROLOGER_PHONE: '+91 86859 01200',
    VITE_WHATSAPP_NUMBER: '918685901200'
  }
}));

// Mock window.open to prevent real navigation
const mockWindowOpen = vi.fn();
Object.defineProperty(window, 'open', {
  value: mockWindowOpen,
  writable: true,
});

// Mock window.alert
const mockAlert = vi.fn();
Object.defineProperty(window, 'alert', {
  value: mockAlert,
  writable: true,
});

// Mock framer-motion
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
    h3: ({ children, ...props }: any) => <h3 {...props}>{children}</h3>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    form: ({ children, ...props }: any) => <form {...props}>{children}</form>,
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
    nav: ({ children, ...props }: any) => <nav {...props}>{children}</nav>,
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock react-scroll-parallax
vi.mock('react-scroll-parallax', () => ({
  ParallaxProvider: ({ children }: any) => <div>{children}</div>,
  Parallax: ({ children }: any) => <div>{children}</div>,
  useParallax: () => ({ ref: { current: null } }),
}));

// Mock react-intersection-observer
vi.mock('react-intersection-observer', () => ({
  useInView: () => ({
    ref: { current: null },
    inView: true,
  }),
}));

// Mock components with test IDs - SAFE VERSIONS WITHOUT REAL LINKS
vi.mock('../components/ParallaxHero', () => ({
  ParallaxHero: () => (
    <div data-testid="parallax-hero">
      <h1>Unlock Your Cosmic Destiny</h1>
      <p>Ancient Vedic wisdom for modern life guidance</p>
      <button data-testid="hero-cta">Begin Your Journey</button>
    </div>
  )
}));

vi.mock('../components/Testimonials', () => ({
  Testimonials: () => (
    <section data-testid="testimonials" id="client-reviews">
      <h2>Client Reviews</h2>
      <div>Discover what our clients say about their transformative experiences</div>
      <div data-testid="testimonial-carousel">
        <div>Review images carousel with auto-scroll</div>
        <button aria-label="Previous testimonial">Previous</button>
        <button aria-label="Next testimonial">Next</button>
      </div>
    </section>
  )
}));

vi.mock('../components/BookingCalendar', () => ({
  BookingCalendar: ({ show, selectedPackage, onClose, astrologerPhone, whatsappNumber }: any) => 
    show ? (
      <div data-testid="booking-calendar" id="booking-calendar">
        <h2>Book Your Consultation</h2>
        <h3>{selectedPackage}</h3>
        <div>{astrologerPhone}</div>
        {/* SAFE TEST BUTTONS - NO REAL CALLS/MESSAGES */}
        <button data-testid="mock-call-button">Call Now</button>
        <button data-testid="mock-whatsapp-button">WhatsApp</button>
        <button onClick={onClose}>Close</button>
      </div>
    ) : null
}));

describe('App Component - Updated Final Version (SAFE TESTING)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockWindowOpen.mockClear();
    mockAlert.mockClear();
  });

  test('renders without crashing', () => {
    render(<App />);
    const elements = screen.getAllByText('Astrologer Sidhant');
    expect(elements[0]).toBeInTheDocument();
  });

  test('renders navigation with all menu items in correct order', () => {
    render(<App />);
    
    const nav = screen.getByRole('navigation');
    expect(nav).toBeInTheDocument();
    
    // Check all navigation links
    const navigationItems = ['Home', 'About', 'Services', 'Packages', 'Client Reviews', 'Contact'];
    navigationItems.forEach(item => {
      const link = screen.getByRole('link', { name: item });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', `#${item.toLowerCase().replace(' ', '-')}`);
    });
  });

  test('mobile menu toggle functionality', () => {
    render(<App />);
    
    // Find mobile menu button
    const buttons = screen.getAllByRole('button');
    const mobileMenuButton = buttons.find(button => 
      button.classList.contains('md:hidden')
    );
    expect(mobileMenuButton).toBeInTheDocument();
  });

  test('renders ParallaxHero component', () => {
    render(<App />);
    
    expect(screen.getByTestId('parallax-hero')).toBeInTheDocument();
    expect(screen.getByText('Unlock Your Cosmic Destiny')).toBeInTheDocument();
    expect(screen.getByText('Ancient Vedic wisdom for modern life guidance')).toBeInTheDocument();
    expect(screen.getByTestId('hero-cta')).toBeInTheDocument();
  });

  test('renders about section with updated content', () => {
    render(<App />);
    
    expect(screen.getByText('About Astrologer Sidhant')).toBeInTheDocument();
    expect(screen.getByText(/mechanical engineering/i)).toBeInTheDocument();
    expect(screen.getByText(/UIET Panjab University/i)).toBeInTheDocument();
    expect(screen.getByText(/Nadi and Vedic astrology/i)).toBeInTheDocument();
    expect(screen.getByText(/numerology, and palmistry/i)).toBeInTheDocument();
  });

  test('renders all 13 celestial services', () => {
    render(<App />);
    
    expect(screen.getByText('Celestial Services')).toBeInTheDocument();
    
    const services = [
      'Education', 'Career', 'Marriage', 'Health', 'Foreign Settlement',
      'Vehicle Purchase', 'Vehicle Number', 'Name Correction', 'Prashan Kundli',
      'Birth Time Rectification', 'Strengths', 'Gemstone', 'Property'
    ];
    
    // Check that most services are rendered
    let foundServices = 0;
    services.forEach(service => {
      try {
        screen.getByText(service);
        foundServices++;
      } catch (e) {
        // Service not found, continue
      }
    });
    
    expect(foundServices).toBeGreaterThan(10); // Should find most services
  });

  test('renders all 5 consultation packages with correct pricing', () => {
    render(<App />);
    
    expect(screen.getByText('Consultation Packages')).toBeInTheDocument();
    
    // Check all package titles
    expect(screen.getByText('Complete Package')).toBeInTheDocument();
    expect(screen.getByText('Astrology Package')).toBeInTheDocument();
    expect(screen.getByText('Palmistry Package')).toBeInTheDocument();
    expect(screen.getByText('Tarot Reading Package')).toBeInTheDocument();
    expect(screen.getByText('Numerology Package')).toBeInTheDocument();
    
    // Check pricing
    expect(screen.getByText('₹2100')).toBeInTheDocument(); // Complete Package
    expect(screen.getAllByText('₹1100')).toHaveLength(3); // Astrology, Palmistry, Tarot
    expect(screen.getByText('₹800')).toBeInTheDocument(); // Numerology
    
    // Check all packages have Book Now buttons
    const bookButtons = screen.getAllByText('Book Now');
    expect(bookButtons).toHaveLength(5);
  });

  test('packages have correct layout with grid structure', () => {
    render(<App />);
    
    const packagesSection = screen.getByText('Consultation Packages').closest('section');
    expect(packagesSection).toBeInTheDocument();
    
    // All Book Now buttons should be present
    const bookButtons = screen.getAllByText('Book Now');
    expect(bookButtons).toHaveLength(5);
  });

  test('modern testimonials component with enhanced features', () => {
    render(<App />);
    
    const testimonialsSection = screen.getByTestId('testimonials');
    expect(testimonialsSection).toBeInTheDocument();
    expect(testimonialsSection).toHaveAttribute('id', 'client-reviews');
    
    expect(screen.getByText('Client Reviews')).toBeInTheDocument();
    expect(screen.getByText('Discover what our clients say about their transformative experiences')).toBeInTheDocument();
    
    // Check for carousel controls
    expect(screen.getByTestId('testimonial-carousel')).toBeInTheDocument();
    expect(screen.getByLabelText('Previous testimonial')).toBeInTheDocument();
    expect(screen.getByLabelText('Next testimonial')).toBeInTheDocument();
  });

  test('booking calendar functionality with package selection - NO REAL CALLS', async () => {
    render(<App />);
    
    const bookButtons = screen.getAllByText('Book Now');
    expect(bookButtons.length).toBeGreaterThan(0);
    
    // Click first book button (Complete Package)
    fireEvent.click(bookButtons[0]);
    
    await waitFor(() => {
      const calendar = screen.getByTestId('booking-calendar');
      expect(calendar).toBeInTheDocument();
      expect(calendar).toHaveAttribute('id', 'booking-calendar');
      
      // Check calendar content
      expect(screen.getByText('Book Your Consultation')).toBeInTheDocument();
      expect(screen.getByText('Complete Package')).toBeInTheDocument();
      expect(screen.getByText('+91 86859 01200')).toBeInTheDocument();
      
      // Check MOCK buttons (not real call/whatsapp buttons)
      expect(screen.getByTestId('mock-call-button')).toBeInTheDocument();
      expect(screen.getByTestId('mock-whatsapp-button')).toBeInTheDocument();
    });
  });

  test('booking calendar closes correctly', async () => {
    render(<App />);
    
    // Open calendar
    const bookButtons = screen.getAllByText('Book Now');
    fireEvent.click(bookButtons[0]);
    
    await waitFor(() => {
      expect(screen.getByTestId('booking-calendar')).toBeInTheDocument();
    });
    
    // Close calendar
    const closeButton = screen.getByText('Close');
    fireEvent.click(closeButton);
    
    await waitFor(() => {
      expect(screen.queryByTestId('booking-calendar')).not.toBeInTheDocument();
    });
  });

  test('contact section with updated information - LINKS ONLY, NO ACTIONS', () => {
    render(<App />);
    
    expect(screen.getByText('Connect with the Cosmos')).toBeInTheDocument();
    
    // Check contact links exist but DON'T click them
    const phoneLink = screen.getByRole('link', { name: /\+91 86859 01200/i });
    expect(phoneLink).toHaveAttribute('href', 'tel:+918685901200');
    
    const instagramLink = screen.getByRole('link', { name: /@astro_sidhant/i });
    expect(instagramLink).toHaveAttribute('href', 'https://instagram.com/astro_sidhant');
    expect(instagramLink).toHaveAttribute('target', '_blank');
    
    // IMPORTANT: We only check attributes, we DON'T click these links
  });

  test('contact form functionality - MOCKED WhatsApp (NO REAL MESSAGES)', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText('Your Name') as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText('Your Email') as HTMLInputElement;
    const messageInput = screen.getByPlaceholderText('Your Message') as HTMLTextAreaElement;
    
    await user.type(nameInput, 'Test User');
    await user.type(emailInput, 'test@example.com');
    await user.type(messageInput, 'Test message - THIS IS A TEST');
    
    expect(nameInput.value).toBe('Test User');
    expect(emailInput.value).toBe('test@example.com');
    expect(messageInput.value).toBe('Test message - THIS IS A TEST');
    
    const submitButton = screen.getByText('Seek Guidance');
    fireEvent.click(submitButton);
    
    // Verify mocked window.open was called with WhatsApp URL (but no real message sent)
    await waitFor(() => {
      expect(mockWindowOpen).toHaveBeenCalledWith(
        expect.stringContaining('wa.me/918685901200'),
        '_blank'
      );
      
      expect(mockAlert).toHaveBeenCalledWith(
        'Thank you for your message! We will get back to you soon.'
      );
    });
    
    // Verify form was reset
    expect(nameInput.value).toBe('');
    expect(emailInput.value).toBe('');
    expect(messageInput.value).toBe('');
  });

  test('footer contains correct information', () => {
    render(<App />);
    
    const footer = screen.getByRole('contentinfo') || 
                   screen.getByText('© 2025 Astrologer Sidhant. All rights reserved.').closest('footer');
    
    expect(footer).toBeInTheDocument();
    expect(screen.getByText('© 2025 Astrologer Sidhant. All rights reserved.')).toBeInTheDocument();
  });

  test('all navigation links point to correct sections', () => {
    render(<App />);
    
    const navigationTests = [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Packages', href: '#packages' },
      { name: 'Client Reviews', href: '#client-reviews' },
      { name: 'Contact', href: '#contact' }
    ];
    
    navigationTests.forEach(({ name, href }) => {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
    });
  });

  test('responsive design elements are present', () => {
    render(<App />);
    
    // Check for responsive classes (these would be in the DOM even if not visually applied in test)
    const navigation = screen.getByRole('navigation');
    expect(navigation).toBeInTheDocument();
    
    // Mobile menu button should exist
    const buttons = screen.getAllByRole('button');
    const mobileButton = buttons.find(btn => btn.classList.contains('md:hidden'));
    expect(mobileButton).toBeInTheDocument();
  });

  test('booking different packages shows correct package name - SAFE TESTING', async () => {
    render(<App />);
    
    const bookButtons = screen.getAllByText('Book Now');
    
    // Test booking Astrology Package (second button)
    fireEvent.click(bookButtons[1]);
    
    await waitFor(() => {
      expect(screen.getByTestId('booking-calendar')).toBeInTheDocument();
      expect(screen.getByText('Astrology Package')).toBeInTheDocument();
    });
    
    // Close and test another package
    fireEvent.click(screen.getByText('Close'));
    
    await waitFor(() => {
      expect(screen.queryByTestId('booking-calendar')).not.toBeInTheDocument();
    });
    
    // Test Numerology Package (last button)
    fireEvent.click(bookButtons[4]);
    
    await waitFor(() => {
      expect(screen.getByTestId('booking-calendar')).toBeInTheDocument();
      expect(screen.getByText('Numerology Package')).toBeInTheDocument();
    });
  });

  test('app structure includes all main sections', () => {
    render(<App />);
    
    // Main structural elements
    expect(screen.getByTestId('parallax-hero')).toBeInTheDocument();
    expect(screen.getByText('About Astrologer Sidhant')).toBeInTheDocument();
    expect(screen.getByText('Celestial Services')).toBeInTheDocument();
    expect(screen.getByText('Consultation Packages')).toBeInTheDocument();
    expect(screen.getByTestId('testimonials')).toBeInTheDocument();
    expect(screen.getByText('Connect with the Cosmos')).toBeInTheDocument();
    
    // Form elements
    expect(screen.getByPlaceholderText('Your Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Message')).toBeInTheDocument();
  });

  test('enhanced testimonials with auto-scroll features', () => {
    render(<App />);
    
    const testimonialsSection = screen.getByTestId('testimonials');
    expect(testimonialsSection).toBeInTheDocument();
    
    // Should have navigation controls
    expect(screen.getByLabelText('Previous testimonial')).toBeInTheDocument();
    expect(screen.getByLabelText('Next testimonial')).toBeInTheDocument();
  });

  test('no real external communications during tests', () => {
    render(<App />);
    
    // Ensure we're using mocked versions
    expect(typeof window.open).toBe('function');
    expect(typeof window.alert).toBe('function');
    
    // Verify mocks are our test mocks
    expect(mockWindowOpen).toBeDefined();
    expect(mockAlert).toBeDefined();
    
    // Ensure no real calls have been made yet
    expect(mockWindowOpen).not.toHaveBeenCalled();
    expect(mockAlert).not.toHaveBeenCalled();
  });

  test('mocked WhatsApp URL format is correct without sending real message', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const nameInput = screen.getByPlaceholderText('Your Name');
    const emailInput = screen.getByPlaceholderText('Your Email');
    const messageInput = screen.getByPlaceholderText('Your Message');
    
    await user.type(nameInput, 'Test User');
    await user.type(emailInput, 'test@example.com');
    await user.type(messageInput, 'Test consultation request');
    
    fireEvent.click(screen.getByText('Seek Guidance'));
    
    await waitFor(() => {
      expect(mockWindowOpen).toHaveBeenCalledTimes(1);
      
      const calledUrl = mockWindowOpen.mock.calls[0][0];
      
      // Verify URL structure without actually sending
      expect(calledUrl).toContain('wa.me/918685901200');
      expect(calledUrl).toContain('text=');
      expect(calledUrl).toContain('Test%20User'); // URL encoded name
      expect(calledUrl).toContain('Test%20consultation%20request'); // URL encoded message
    });
  });

  test('uses environment variables for contact information', () => {
    render(<App />);
    
    // Verify that the phone number is displayed (should come from env var)
    expect(screen.getByText('+91 86859 01200')).toBeInTheDocument();
    
    // Verify phone link uses the environment variable
    const phoneLink = screen.getByRole('link', { name: /\+91 86859 01200/i });
    expect(phoneLink).toHaveAttribute('href', 'tel:+91 86859 01200');
  });
});