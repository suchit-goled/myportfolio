import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProjectDetail from './ProjectDetail';

describe('Project Detail Page Tests', () => {
  test('renders AI Smart Bandage project details with telemetry HUD and hardware specs', () => {
    render(
      <BrowserRouter>
        <ProjectDetail explicitId="ai-smart-bandage" />
      </BrowserRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /ai-powered smart bandage/i })).toBeInTheDocument();
    expect(screen.getByText(/esp32 dev module/i)).toBeInTheDocument();
    expect(screen.getByText(/telemetry status/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /back to projects/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /watch demo/i })).toBeInTheDocument();
  });

  test('renders Electronova MERN platform project details with Vercel glimpse and website link', () => {
    render(
      <BrowserRouter>
        <ProjectDetail explicitId="electronova" />
      </BrowserRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /electronova/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /full-stack electronics e-commerce/i })).toBeInTheDocument();
    expect(screen.getByText(/platform architecture/i)).toBeInTheDocument();
    expect(screen.getAllByText(/razorpay \+ cod/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /website glimpse & live deployment/i })).toBeInTheDocument();
    const visitLink = screen.getByRole('link', { name: /visit live website/i });
    expect(visitLink).toHaveAttribute('href', 'https://project-suchitgoled-6118s-projects.vercel.app');
  });

  test('renders Product Catalog Generator with live Vercel website link and multiple glimpses', () => {
    render(
      <BrowserRouter>
        <ProjectDetail explicitId="product-catalog" />
      </BrowserRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /product catalog generator/i })).toBeInTheDocument();
    expect(screen.getAllByText(/catalog studio/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/google gemini/i).length).toBeGreaterThan(0);
    const visitLink = screen.getByRole('link', { name: /visit live website/i });
    expect(visitLink).toHaveAttribute('href', 'https://product-management-ochre-eight.vercel.app');
    expect(screen.getByText(/1 \/ 4/i)).toBeInTheDocument();
  });

  test('renders Pharmaceutical CRM with Vercel website link and workspace glimpse', () => {
    render(
      <BrowserRouter>
        <ProjectDetail explicitId="pharma-crm" />
      </BrowserRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /pharmaceutical crm/i })).toBeInTheDocument();
    expect(screen.getByText(/agentic workflow/i)).toBeInTheDocument();
    expect(screen.getAllByText(/langgraph \+ groq/i).length).toBeGreaterThan(0);
    const visitLink = screen.getByRole('link', { name: /visit live website/i });
    expect(visitLink).toHaveAttribute('href', 'https://pharmaceutical-crm-omega.vercel.app');
    expect(screen.getAllByText(/^suchit$/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/originals/i)).not.toBeInTheDocument();
  });
});
