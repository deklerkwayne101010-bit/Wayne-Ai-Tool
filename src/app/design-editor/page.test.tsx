import { render, screen } from '@testing-library/react';
import DesignEditorPage from './page';
import { AuthProvider } from '@/components/providers/AuthProvider';

describe('DesignEditorPage', () => {
  it('renders the design editor page', () => {
    render(
      <AuthProvider>
        <DesignEditorPage />
      </AuthProvider>
    );
    expect(screen.getByText('Design Editor')).toBeInTheDocument();
  });
});