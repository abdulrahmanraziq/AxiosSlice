import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { Navigate } from 'react-router-dom';
import App from './App';

jest.mock('./router/AppRoutes', () => ({
  __esModule: true,
  default: [
    {
      path: 'login',
      element: <div>Login Page</div>,
    },
    {
      path: 'signup',
      element: <div>Signup Page</div>,
    },
    {
      path: '*',
      element: <Navigate to="login" replace />,
    },
  ],
}));

test('renders login page by default', () => {
  window.location.hash = '#/';
  render(<App />);
  expect(screen.getByText(/login page/i)).toBeInTheDocument();
});
