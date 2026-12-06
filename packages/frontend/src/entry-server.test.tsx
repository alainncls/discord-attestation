import { StrictMode } from 'react';
import { act } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { AppBootstrap } from './AppBootstrap';
import { render } from './entry-server';

describe('prerendered landing', () => {
  it('contains the heading and the Discord call to action without a loading state', () => {
    const html = render();

    expect(html).toContain('<h1 id="intro-title">Verify Discord server membership on Linea</h1>');
    expect(html).toContain('Connect wallet');
    expect(html).toContain('<h2 id="faq-title">FAQ</h2>');
    expect(html).toContain('Connect Discord');
    expect(html).not.toContain('Loading');
  });

  it('hydrates without a mismatch', () => {
    const container = document.createElement('div');
    container.innerHTML = render();
    const onRecoverableError = vi.fn();

    act(() => {
      hydrateRoot(
        container,
        <StrictMode>
          <AppBootstrap />
        </StrictMode>,
        { onRecoverableError },
      );
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
  });
});
