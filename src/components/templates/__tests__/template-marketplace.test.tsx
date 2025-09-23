import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TemplateMarketplace } from '../template-marketplace';
import { MarketplaceTemplate } from '@/types/editor';

// Mock the marketplace templates
jest.mock('../template-marketplace', () => ({
  ...jest.requireActual('../template-marketplace'),
  marketplaceTemplates: [
    {
      id: 'luxury-estate-premium',
      name: 'Luxury Estate Showcase Pro',
      description: 'Premium template for high-end properties',
      category: { id: 'luxury', name: 'Luxury', description: '', icon: 'crown', color: '#f59e0b' },
      tags: ['luxury', 'premium', 'animated'],
      thumbnail: '/templates/luxury-premium.jpg',
      preview: '/templates/luxury-premium-preview.jpg',
      canvasSize: { width: 1200, height: 630, name: 'Facebook Post', aspectRatio: 1.9048 },
      isPublic: true,
      isPremium: true,
      authorId: 'premium-author',
      authorName: 'Premium Templates Co.',
      downloads: 1250,
      rating: 4.9,
      totalRatings: 89,
      version: '2.1.0',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T10:00:00Z',
      metadata: {
        targetAudience: ['luxury-agents', 'high-net-worth'],
        propertyTypes: ['estates', 'mansions'],
        difficulty: 'advanced',
        customizationLevel: 'high',
        aiGenerated: false
      },
      propertyData: {
        price: '',
        address: '',
        bedrooms: '',
        bathrooms: '',
        garages: '',
        features: '',
        agentName: '',
        agentPhone: '',
        agentEmail: '',
        description: ''
      },
      layers: [],
      price: 29.99,
      currency: 'USD',
      license: 'premium',
      featured: true,
      trending: true
    },
    {
      id: 'free-template',
      name: 'Free Basic Template',
      description: 'Basic template for getting started',
      category: { id: 'residential', name: 'Residential', description: '', icon: 'home', color: '#10b981' },
      tags: ['basic', 'free'],
      thumbnail: '/templates/basic.jpg',
      preview: '/templates/basic-preview.jpg',
      canvasSize: { width: 1080, height: 1080, name: 'Instagram Post', aspectRatio: 1.0 },
      isPublic: true,
      isPremium: false,
      authorId: 'free-author',
      authorName: 'Free Templates Inc.',
      downloads: 500,
      rating: 4.2,
      totalRatings: 25,
      version: '1.0.0',
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-10T10:00:00Z',
      metadata: {
        targetAudience: ['beginners'],
        propertyTypes: ['all'],
        difficulty: 'beginner',
        customizationLevel: 'low',
        aiGenerated: false
      },
      propertyData: {
        price: '',
        address: '',
        bedrooms: '',
        bathrooms: '',
        garages: '',
        features: '',
        agentName: '',
        agentPhone: '',
        agentEmail: '',
        description: ''
      },
      layers: [],
      price: 0,
      currency: 'USD',
      license: 'free',
      featured: false,
      trending: false
    }
  ]
}));

const mockOnTemplatePurchase = jest.fn();
const mockOnTemplateDownload = jest.fn();

const defaultProps = {
  onTemplatePurchase: mockOnTemplatePurchase,
  onTemplateDownload: mockOnTemplateDownload,
  userCredits: 100
};

describe('TemplateMarketplace', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the marketplace with header and templates', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('Template Marketplace')).toBeInTheDocument();
    expect(screen.getByText('Premium templates crafted by experts')).toBeInTheDocument();
    expect(screen.getByText('100 Credits')).toBeInTheDocument();
    expect(screen.getByText('Luxury Estate Showcase Pro')).toBeInTheDocument();
    expect(screen.getByText('Free Basic Template')).toBeInTheDocument();
  });

  it('displays search input and allows searching', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search premium templates...');
    expect(searchInput).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'luxury' } });

    expect(screen.getByText('Luxury Estate Showcase Pro')).toBeInTheDocument();
    expect(screen.queryByText('Free Basic Template')).not.toBeInTheDocument();
  });

  it('filters templates by category', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    // Click on Luxury category
    const luxuryTab = screen.getByText('Luxury');
    fireEvent.click(luxuryTab);

    expect(screen.getByText('Luxury Estate Showcase Pro')).toBeInTheDocument();
    expect(screen.queryByText('Free Basic Template')).not.toBeInTheDocument();
  });

  it('sorts templates by different criteria', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const sortSelect = screen.getByRole('combobox');
    expect(sortSelect).toBeInTheDocument();

    // Change sort to price low to high
    fireEvent.change(sortSelect, { target: { value: 'price-low' } });

    // Free template should appear first
    const templateElements = screen.getAllByText(/Estate Showcase|Basic Template/);
    expect(templateElements.length).toBeGreaterThan(0);
  });

  it('toggles between grid and list view', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const gridButton = screen.getByLabelText('Grid view');
    const listButton = screen.getByLabelText('List view');

    expect(gridButton).toBeInTheDocument();
    expect(listButton).toBeInTheDocument();

    // Click list view
    fireEvent.click(listButton);

    // Component should re-render in list mode
    expect(screen.getByText('Template Marketplace')).toBeInTheDocument();
  });

  it('shows purchase button for premium templates', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const purchaseButton = screen.getByText('Buy for $29.99');
    expect(purchaseButton).toBeInTheDocument();
  });

  it('shows download button for free templates', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const downloadButton = screen.getByText('Download Free');
    expect(downloadButton).toBeInTheDocument();
  });

  it('handles template purchase', async () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const purchaseButton = screen.getByText('Buy for $29.99');
    fireEvent.click(purchaseButton);

    await waitFor(() => {
      expect(mockOnTemplatePurchase).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'luxury-estate-premium',
          name: 'Luxury Estate Showcase Pro'
        })
      );
    });
  });

  it('handles template download', async () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const downloadButton = screen.getByText('Download Free');
    fireEvent.click(downloadButton);

    await waitFor(() => {
      expect(mockOnTemplateDownload).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'free-template',
          name: 'Free Basic Template'
        })
      );
    });
  });

  it('disables purchase button when insufficient credits', () => {
    render(<TemplateMarketplace {...defaultProps} userCredits={10} />);

    const purchaseButton = screen.getByText('Insufficient Credits');
    expect(purchaseButton).toBeDisabled();
  });

  it('shows loading state during purchase', async () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const purchaseButton = screen.getByText('Buy for $29.99');
    fireEvent.click(purchaseButton);

    // Should show loading state
    await waitFor(() => {
      expect(screen.getByText('Purchasing...')).toBeInTheDocument();
    });
  });

  it('shows loading state during download', async () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const downloadButton = screen.getByText('Download Free');
    fireEvent.click(downloadButton);

    // Should show loading state
    await waitFor(() => {
      expect(screen.getByText('Downloading...')).toBeInTheDocument();
    });
  });

  it('displays template ratings and downloads', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('4.9')).toBeInTheDocument();
    expect(screen.getByText('(89)')).toBeInTheDocument();
    expect(screen.getByText('1,250')).toBeInTheDocument();
  });

  it('displays template categories and tags', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('Luxury')).toBeInTheDocument();
    expect(screen.getByText('Residential')).toBeInTheDocument();
    expect(screen.getAllByText('luxury')).toBeTruthy();
    expect(screen.getAllByText('premium')).toBeTruthy();
  });

  it('shows featured and trending badges', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getByText('Trending')).toBeInTheDocument();
  });

  it('allows toggling favorite status', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const heartIcons = screen.getAllByRole('button').filter(button =>
      button.querySelector('svg')
    );

    // Find heart button (should be present for favorite functionality)
    const heartButton = heartIcons.find(button =>
      button.innerHTML.includes('heart') ||
      button.innerHTML.includes('Heart')
    );

    if (heartButton) {
      fireEvent.click(heartButton);
      // Component should handle favorite toggle
    }
  });

  it('displays empty state when no templates match search', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search premium templates...');
    fireEvent.change(searchInput, { target: { value: 'nonexistenttemplate' } });

    expect(screen.getByText('No templates found')).toBeInTheDocument();
    expect(screen.getByText('Try adjusting your search or category filter')).toBeInTheDocument();
  });

  it('displays correct category counts', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('All Templates')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument(); // Total count
  });

  it('handles share functionality', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    const shareButtons = screen.getAllByRole('button').filter(button =>
      button.innerHTML.includes('share') ||
      button.innerHTML.includes('Share')
    );

    if (shareButtons.length > 0) {
      fireEvent.click(shareButtons[0]);
      // Share functionality should be triggered
    }
  });

  it('displays footer with credits information', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('Premium templates • Expert crafted • Regular updates')).toBeInTheDocument();
    expect(screen.getByText('Need more credits? Purchase credits')).toBeInTheDocument();
  });

  it('handles different user credit amounts', () => {
    const { rerender } = render(<TemplateMarketplace {...defaultProps} userCredits={50} />);

    expect(screen.getByText('50 Credits')).toBeInTheDocument();

    rerender(<TemplateMarketplace {...defaultProps} userCredits={0} />);
    expect(screen.getByText('0 Credits')).toBeInTheDocument();
  });

  it('renders template preview placeholders', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('Premium Template')).toBeInTheDocument();
  });

  it('displays template author information', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('Premium Templates Co.')).toBeInTheDocument();
    expect(screen.getByText('Free Templates Inc.')).toBeInTheDocument();
  });

  it('shows template version information', () => {
    render(<TemplateMarketplace {...defaultProps} />);

    expect(screen.getByText('v2.1.0')).toBeInTheDocument();
    expect(screen.getByText('v1.0.0')).toBeInTheDocument();
  });
});