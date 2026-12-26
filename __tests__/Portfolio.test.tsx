/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../pages/index';
import { extractInlineImagePaths, getSortedPostsData, normalizeImagePath } from '../lib/posts';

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

test('renders portfolio landing page without loader, static nav, or theme toggle', () => {
  render(<Home />);
  expect(screen.getAllByText(/Satvik/i).length).toBeGreaterThan(0);
  expect(screen.queryByText(/Starting kernel/i)).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /static/i })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /Toggle Dark Mode/i })).not.toBeInTheDocument();
  expect(screen.getByText(/01\. About/i)).toBeInTheDocument();
  expect(screen.getByText(/02\. Projects/i)).toBeInTheDocument();
  expect(screen.getByText(/03\. Contact/i)).toBeInTheDocument();
});

test('renders latest blog card when latestPost is provided', () => {
  render(
    <Home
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

test('resolves only explicit markdown image tags', () => {
  expect(normalizeImagePath('gamejam_experience', 'gamejam.jpg')).toBe(
    '/blog-images/gamejam_experience/gamejam.jpg'
  );
  expect(normalizeImagePath('__test_slug__', 'demo.png')).toBe('/blog-images/demo.png');

  const inline = extractInlineImagePaths(
    'gamejam_experience',
    '![Winning moment at Game Jam Hyderabad](gamejam.jpg)'
  );
  expect(Array.from(inline)).toEqual(['/blog-images/gamejam_experience/gamejam.jpg']);
});
