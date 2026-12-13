import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('filters the portfolio and mounts the MG video on demand', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Mohamed Tlati' })).toBeInTheDocument();
  expect(screen.getAllByRole('article')).toHaveLength(28);
  expect(screen.queryByTitle('MG — Magasin Général — Vidéo TikTok')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Identité visuelle' }));
  expect(screen.queryByRole('button', { name: /Magasin Général/ })).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Gaïra/ })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Vidéo et motion' }));
  const mg = screen.getByRole('button', { name: /Magasin Général/ });
  fireEvent.click(mg);
  expect(screen.getByTitle('MG — Magasin Général — Vidéo TikTok')).toHaveAttribute(
    'src', 'https://player.mux.com/AQK8Zzm1KHGG2BlXPc9xyNf5NNYLABIzIyUovx17Wso'
  );

  fireEvent.click(screen.getByRole('button', { name: /ZO!/ }));
  expect(screen.queryByTitle('MG — Magasin Général — Vidéo TikTok')).not.toBeInTheDocument();
  expect(screen.getAllByTitle(/^ZO! —/)).toHaveLength(5);
});
