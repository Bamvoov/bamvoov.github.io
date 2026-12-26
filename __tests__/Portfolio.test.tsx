/**
 * @jest-environment jsdom
 */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../pages/index';
import { getPostImages, getSortedPostsData } from '../lib/posts';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    const { priority: _priority, ...rest } = props;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...rest} alt={rest.alt || ''} />;
  },
}));

jest.mock('next/router', () => ({
  useRouter() {
    return {
      basePath: '',
      pathname: '/',
      route: '/',
      query: {},
      asPath: '/',
    };
  },
}));

test('renders portfolio landing page without fake loader or static nav', () => {
  render(<Home theme="dark" setTheme={() => {}} />);
  expect(screen.getAllByText(/Satvik/i).length).toBeGreaterThan(0);
  expect(screen.queryByText(/Starting kernel/i)).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /static/i })).not.toBeInTheDocument();
  expect(screen.getByText(/01\. About/i)).toBeInTheDocument();
  expect(screen.getByText(/02\. Projects/i)).toBeInTheDocument();
  expect(screen.getByText(/03\. Contact/i)).toBeInTheDocument();
});

test('toggles theme cleanly', () => {
  const setTheme = jest.fn();
  render(<Home theme="dark" setTheme={setTheme} />);
  const toggleBtn = screen.getByRole('button', { name: /Toggle Dark Mode/i });
  fireEvent.click(toggleBtn);
  expect(setTheme).toHaveBeenCalledWith('light');
});

test('renders latest blog card when latestPost is provided', () => {
  render(
    <Home
      theme="light"
      setTheme={() => {}}
      latestPost={{
        slug: 'test-post',
        title: 'Sample Writeup',
        date: '2026-10-12',
        description: 'Testing vending machine notes preview',
      }}
    />
  );
  expect(screen.getByText(/latest blog/i)).toBeInTheDocument();
  expect(screen.getByText(/Sample Writeup/i)).toBeInTheDocument();
});

test('sorts newest blog post first', () => {
  const posts = getSortedPostsData();
  expect(posts.length).toBeGreaterThan(0);
  if (posts.length >= 2) {
    expect(Date.parse(posts[0].date)).toBeGreaterThanOrEqual(Date.parse(posts[1].date));
  }
  expect(posts[0].slug).toBe('gamejam_experience');
});

test('normalizes frontmatter blog images', () => {
  const images = getPostImages('gamejam_experience', [
    '/blog-images/win.png',
    { src: 'team.jpg', caption: 'winners' },
  ]);
  expect(images).toEqual([
    { src: '/blog-images/win.png' },
    { src: '/blog-images/team.jpg', caption: 'winners' },
  ]);
});
