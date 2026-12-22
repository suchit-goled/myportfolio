import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('SUCHIT Netflix-Inspired Portfolio Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  test('renders Who is Watching profile selection screen on first load without Originals branding', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /who's watching\?/i })).toBeInTheDocument();
    expect(screen.getByText(/^suchit$/i)).toBeInTheDocument();
    expect(screen.queryByText(/originals/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/recruiter/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/developer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/explorer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/everyone/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /continue/i })).toBeInTheDocument();
  });

  test('transitions to full homepage when profile is chosen', () => {
    localStorage.setItem('suchit_netflix_profile', 'everyone');
    render(<App />);

    // Check Hero and Brand (no Originals branding anywhere)
    expect(screen.getAllByText(/^suchit$/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/originals/i)).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /suchit goled/i })).toBeInTheDocument();
    expect(screen.getAllByText(/the series/i).length).toBeGreaterThan(0);

    // Check Continue Exploring
    expect(screen.getByRole('heading', { name: /continue exploring/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /the full story/i })).toBeInTheDocument();

    // Check Top Moments
    expect(screen.getByRole('heading', { name: /top moments/i })).toBeInTheDocument();
    expect(screen.getAllByText(/icoicet 2026/i).length).toBeGreaterThan(0);

    // Check My Journey
    expect(screen.getByRole('heading', { name: /my journey/i })).toBeInTheDocument();
    expect(screen.getAllByText(/the ai builder/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/the engineer/i).length).toBeGreaterThan(0);

    // Check Project Showcase
    expect(screen.getAllByText(/ai-powered smart bandage/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/smart inhaler system/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/pharmaceutical crm/i).length).toBeGreaterThan(0);

    // Check Skills
    expect(screen.getByRole('heading', { level: 2, name: /my skills/i })).toBeInTheDocument();

    // Check Contact
    expect(screen.getByRole('heading', { level: 2, name: /contact me/i })).toBeInTheDocument();
    expect(screen.getAllByText(/suchitgoled@gmail.com/i).length).toBeGreaterThan(0);
  });

  test('renders working resume links pointing to Suchit resume asset', () => {
    localStorage.setItem('suchit_netflix_profile', 'recruiter');
    render(<App />);
    const resumeLinks = screen.getAllByRole('link', { name: /resume/i });
    expect(resumeLinks.length).toBeGreaterThan(0);
    resumeLinks.forEach((link) => {
      expect(link.getAttribute('href')).toMatch(/Suchit_Goled_Resume\.pdf$/i);
    });
  });

  test('clicking continue on profile selection advances to portfolio', () => {
    render(<App />);
    const continueBtn = screen.getByRole('button', { name: /continue/i });
    fireEvent.click(continueBtn);

    expect(screen.getByRole('heading', { level: 1, name: /suchit goled/i })).toBeInTheDocument();
  });

  test('navigates forward from project card to detail page and back while preserving profile and scroll', () => {
    localStorage.setItem('suchit_netflix_profile', 'developer');
    window.history.pushState({}, '', '/');
    render(<App />);

    // Simulate user scrolling to the project section before clicking ElectroNova
    Object.defineProperty(window, 'scrollY', { value: 1850, writable: true, configurable: true });
    const electronovaHeading = screen.getByRole('heading', { level: 3, name: /^electronova$/i });
    const card = electronovaHeading.closest('.streaming-poster-card');
    expect(card).toBeInTheDocument();

    // Forward click (plus rapid duplicate click which must not break navigation)
    fireEvent.click(card);
    fireEvent.click(card);

    expect(window.location.pathname).toBe('/project/electronova');
    expect(screen.getByRole('heading', { level: 1, name: /^electronova$/i })).toBeInTheDocument();
    expect(screen.queryByText(/originals/i)).not.toBeInTheDocument();

    // Reverse click back to homepage
    const backBtn = screen.getByRole('button', { name: /back to projects/i });
    fireEvent.click(backBtn);

    expect(window.location.pathname).toBe('/');
    expect(screen.getByRole('heading', { level: 1, name: /suchit goled/i })).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith(0, 1850);
  });
});
