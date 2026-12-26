import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { expect, test } from 'vitest';
import App from './App';

test('renders the TechVault home page', () => {
  render(<MantineProvider><App /></MantineProvider>);
  expect(screen.getByRole('heading', { name: 'Welcome to TechVault' })).toBeInTheDocument();
});
