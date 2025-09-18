import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CanvasArea } from '../canvas-area';
import { Layer } from '@/types/editor';

// Mock the ContextMenu component
jest.mock('../context-menu', () => ({
  ContextMenu: () => null
}));

describe('CanvasArea handleDrop', () => {
  const mockProps = {
    selectedObject: null,
    onObjectSelect: jest.fn(),
    layers: [],
    onLayersChange: jest.fn(),
    propertyData: {
      price: '100000',
      address: '123 Main St',
      bedrooms: '3',
      bathrooms: '2',
      garages: '1',
      features: 'Pool, Garden',
      agentName: 'John Doe',
      agentPhone: '123-456-7890',
      agentEmail: 'john@example.com',
      description: 'Beautiful home'
    },
    canvasRef: { current: document.createElement('canvas') }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('handles valid JSON drag data correctly', () => {
    render(<CanvasArea {...mockProps} />);

    const canvas = screen.getByRole('img', { hidden: true }); // Canvas element
    const mockDragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: {
        getData: jest.fn().mockReturnValue(JSON.stringify({
          type: 'text',
          content: 'Test text',
          fontSize: 18
        }))
      },
      clientX: 100,
      clientY: 100
    };

    fireEvent.drop(canvas, mockDragEvent);

    expect(mockProps.onLayersChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          type: 'text',
          content: 'Test text',
          fontSize: 18,
          x: 100,
          y: 100
        })
      ])
    );
  });

  it('handles invalid JSON gracefully', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(<CanvasArea {...mockProps} />);

    const canvas = screen.getByRole('img', { hidden: true });
    const mockDragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: {
        getData: jest.fn().mockReturnValue('invalid json')
      },
      clientX: 100,
      clientY: 100
    };

    fireEvent.drop(canvas, mockDragEvent);

    expect(consoleSpy).toHaveBeenCalledWith('Error parsing dropped data:', expect.any(SyntaxError));
    expect(alertSpy).toHaveBeenCalledWith('Unable to process the dropped item. Please try dragging a supported asset from the library.');

    consoleSpy.mockRestore();
    alertSpy.mockRestore();
  });

  it('handles missing drag data gracefully', () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

    render(<CanvasArea {...mockProps} />);

    const canvas = screen.getByRole('img', { hidden: true });
    const mockDragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: {
        getData: jest.fn().mockReturnValue('')
      },
      clientX: 100,
      clientY: 100
    };

    fireEvent.drop(canvas, mockDragEvent);

    expect(consoleSpy).toHaveBeenCalledWith('No drag data found');
    expect(mockProps.onLayersChange).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  it('handles plain text fallback when JSON parsing fails', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    render(<CanvasArea {...mockProps} />);

    const canvas = screen.getByRole('img', { hidden: true });
    const mockDragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: {
        getData: jest.fn((type) => {
          if (type === 'application/json') return 'invalid json';
          if (type === 'text/plain') return 'Plain text content';
          return '';
        })
      },
      clientX: 100,
      clientY: 100
    };

    fireEvent.drop(canvas, mockDragEvent);

    expect(mockProps.onLayersChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          type: 'text',
          content: 'Plain text content',
          x: 100,
          y: 100
        })
      ])
    );
    expect(logSpy).toHaveBeenCalledWith('Successfully created text layer from plain text drag data');

    consoleSpy.mockRestore();
    logSpy.mockRestore();
  });

  it('handles unsupported drag data types gracefully', () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

    render(<CanvasArea {...mockProps} />);

    const canvas = screen.getByRole('img', { hidden: true });
    const mockDragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: {
        getData: jest.fn().mockReturnValue(JSON.stringify({
          type: 'unsupported',
          name: 'Unknown Asset'
        }))
      },
      clientX: 100,
      clientY: 100
    };

    fireEvent.drop(canvas, mockDragEvent);

    expect(consoleSpy).toHaveBeenCalledWith('Unsupported drag data type: unsupported');
    expect(mockProps.onLayersChange).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  it('clamps coordinates to canvas bounds', () => {
    render(<CanvasArea {...mockProps} />);

    const canvas = screen.getByRole('img', { hidden: true });
    // Mock canvas dimensions
    Object.defineProperty(canvas, 'width', { value: 200 });
    Object.defineProperty(canvas, 'height', { value: 150 });

    const mockDragEvent = {
      preventDefault: jest.fn(),
      dataTransfer: {
        getData: jest.fn().mockReturnValue(JSON.stringify({
          type: 'text',
          content: 'Test'
        }))
      },
      clientX: 300, // Beyond canvas width
      clientY: 200  // Beyond canvas height
    };

    fireEvent.drop(canvas, mockDragEvent);

    expect(mockProps.onLayersChange).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          x: 150, // Clamped to canvas width - 50
          y: 100  // Clamped to canvas height - 50
        })
      ])
    );
  });
});