import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Login from './Login';
import { BrowserRouter } from 'react-router-dom';

describe('Login Component', () => {
  it('renders login heading', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
    expect(screen.getByText(/StockPro/i)).toBeDefined();
  });
});
