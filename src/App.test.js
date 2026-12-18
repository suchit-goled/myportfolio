import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('SUCHIT ORIGINALS Netflix-Inspired Portfolio Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders Who is Watching profile selection screen on first load', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /who's watching\?/i })).toBeInTheDocument();
    expect(screen.getAllByText(/recruiter/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/developer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/explorer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/everyone/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /continue/i })).toBeInTheDocument();
  });

  test('transitions to full homepage when profile is chosen', () => {
    localStorage.setItem('suchit_netflix_profile', 'everyone');
    render(<App />);

    // Check Hero and Brand
    expect(screen.getAllByText(/suchit originals/i).length).toBeGreaterThan(0);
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
});
