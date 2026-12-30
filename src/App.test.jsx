import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function mockSpeechApi(voices = []) {
  class SpeechUtterance {
    constructor(text) {
      this.text = text;
    }
  }

  const speechSynthesis = {
    cancel: vi.fn(),
    getVoices: vi.fn(() => voices),
    speak: vi.fn(),
  };

  vi.stubGlobal('SpeechSynthesisUtterance', SpeechUtterance);
  vi.stubGlobal('speechSynthesis', speechSynthesis);
  return speechSynthesis;
}

describe('portfolio page navigation and fixed bars', () => {
  it('links each primary navigation item to a section on the page', () => {
    render(<App />);

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    const links = within(navigation).getAllByRole('link');

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#top',
      '#intro',
      '#experience',
      '#projects',
      '#skills',
      'mailto:brahmareddybhuma5@gmail.com',
    ]);

    for (const link of links) {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        expect(document.getElementById(href.slice(1))).not.toBeNull();
      }
    }
  });

  it('shows a useful message when speech playback is unsupported', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Play spoken introduction' }));

    expect(screen.getByText('Spoken introductions are not supported by this browser.')).toBeTruthy();
  });

  it('plays the introduction, selects an English voice, and resets after the final line', () => {
    const speechSynthesis = mockSpeechApi([
      { lang: 'en-IN', name: 'English India' },
      { lang: 'en-US', name: 'David' },
    ]);
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Play spoken introduction' }));

    expect(speechSynthesis.speak).toHaveBeenCalledTimes(1);
    expect(speechSynthesis.speak.mock.calls[0][0].voice.name).toBe('David');
    expect(screen.getByRole('button', { name: 'Stop introduction' }).getAttribute('aria-pressed')).toBe('true');

    for (let index = 0; index < 5; index += 1) {
      act(() => speechSynthesis.speak.mock.calls[index][0].onend());
    }

    expect(speechSynthesis.speak).toHaveBeenCalledTimes(5);
    expect(screen.getByText('Thoughtful engineering. Measurable impact.')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Replay spoken introduction' }).getAttribute('aria-pressed')).toBe('false');
  });

  it.each([
    {
      description: 'Indian English when available',
      voices: [{ lang: 'en-IN', name: 'English India' }],
      expectedName: 'English India',
    },
    {
      description: 'the first English voice when no Indian voice exists',
      voices: [{ lang: 'en-GB', name: 'English UK' }],
      expectedName: 'English UK',
    },
    {
      description: 'the browser default when no English voices exist',
      voices: [{ lang: 'fr-FR', name: 'French' }],
      expectedName: undefined,
    },
  ])('falls back to $description', ({ voices, expectedName }) => {
    const speechSynthesis = mockSpeechApi(voices);
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Play spoken introduction' }));

    expect(speechSynthesis.speak.mock.calls[0][0].voice?.name).toBe(expectedName);
  });

  it('cancels playback when the stop control is activated', () => {
    const speechSynthesis = mockSpeechApi([{ lang: 'en-IN', name: 'Ravi' }]);
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Play spoken introduction' }));
    fireEvent.click(screen.getByRole('button', { name: 'Stop introduction' }));

    expect(speechSynthesis.cancel).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: 'Play spoken introduction' }).getAttribute('aria-pressed')).toBe('false');
  });

  it('ignores callbacks that arrive after playback has stopped', () => {
    const speechSynthesis = mockSpeechApi();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Play spoken introduction' }));
    const firstUtterance = speechSynthesis.speak.mock.calls[0][0];
    fireEvent.click(screen.getByRole('button', { name: 'Stop introduction' }));

    act(() => {
      firstUtterance.onend();
      firstUtterance.onerror();
    });

    expect(speechSynthesis.speak).toHaveBeenCalledOnce();
    expect(screen.getByText('Thoughtful engineering. Measurable impact.')).toBeTruthy();
    expect(screen.queryByText('Voice playback failed. Check your browser’s speech settings and try again.')).toBeNull();
  });

  it('reports speech playback errors', () => {
    const speechSynthesis = mockSpeechApi();
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Play spoken introduction' }));
    act(() => speechSynthesis.speak.mock.calls[0][0].onerror());

    expect(screen.getByText('Voice playback failed. Check your browser’s speech settings and try again.')).toBeTruthy();
  });

  it('renders the footer with its closing message', () => {
    render(<App />);

    const footerText = screen.getByRole('contentinfo').textContent;
    expect(footerText).toContain('Proven Experience | Strong Leadership | Innovative Solutions | Continuous Growth');
    expect(footerText).toContain('Let’s build a smarter, more connected future together.');
  });

  it('keeps menu and footer fixed and reserves space for both', () => {
    const styles = readFileSync(resolve(process.cwd(), 'style.css'), 'utf8');
    const layoutStyles = styles.slice(styles.indexOf('/* Fixed menu and footer */'));
    const fixedMenuStyles = layoutStyles.match(/\.menu-shell\s*\{[^}]*\}/s)?.[0];
    const fixedFooterStyles = layoutStyles.match(/\.footer\s*\{[^}]*\}/s)?.[0];

    expect(fixedMenuStyles).toMatch(/position:\s*fixed/);
    expect(fixedFooterStyles).toMatch(/position:\s*fixed/);
    expect(layoutStyles).toMatch(/--fixed-menu-height:\s*66px/);
    expect(layoutStyles).toMatch(/--fixed-footer-height:\s*58px/);
    expect(layoutStyles).toMatch(/--fixed-menu-height:\s*104px/);
    expect(layoutStyles).toMatch(/--fixed-footer-height:\s*88px/);
    expect(layoutStyles).toMatch(/\.main-content-section\s*\{[^}]*padding-bottom:\s*var\(--main-content-end-space\)/s);
    expect(layoutStyles).toMatch(/body\s*\{[^}]*padding-bottom:\s*var\(--fixed-footer-height\)/s);
  });
});
