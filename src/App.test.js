// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralNFTProvenance title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralNFTProvenance/i);
    expect(titleElement).toBeInTheDocument();
});
