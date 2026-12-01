/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

// @vitest-environment jsdom

import {afterEach, beforeAll, describe, expect, it} from 'vitest';
import fs from 'node:fs/promises';
import path from 'node:path';

const infimaCssPath = path.resolve(import.meta.dirname, '../dist/infima.css');

function renderHtml(html: string): HTMLElement {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);
  return container;
}

function getRelevantLinkStyles(element: Element) {
  const styles = getComputedStyle(element);
  return {
    backgroundColor: styles.backgroundColor,
    borderRadius: styles.borderRadius,
    color: styles.color,
    display: styles.display,
    fontSize: styles.fontSize,
    fontWeight: styles.fontWeight,
    lineHeight: styles.lineHeight,
    marginTop: styles.marginTop,
    whiteSpace: styles.whiteSpace,
  };
}

describe('Infima navbar, dropdown, and menu class scoping', () => {
  beforeAll(async () => {
    const style = document.createElement('style');
    style.textContent = await fs.readFile(infimaCssPath, 'utf8');
    document.head.appendChild(style);
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('matches built-in top navbar link when combining navbar__link and menu__link', () => {
    const root = renderHtml(`
      <nav class="navbar">
        <div class="navbar__inner">
          <div class="navbar__items">
            <div class="navbar__item">
              <a class="navbar__link" id="builtin" href="https://example.com">Built-in</a>
            </div>
            <div class="navbar__item">
              <a class="navbar__link menu__link dropdown__link" id="combined" href="https://example.com">Combined</a>
            </div>
          </div>
        </div>
      </nav>
    `);

    const builtIn = getRelevantLinkStyles(root.querySelector('#builtin')!);
    const combined = getRelevantLinkStyles(root.querySelector('#combined')!);

    expect(combined).toEqual(builtIn);
    expect(combined.color).toBe('var(--ifm-navbar-link-color)');
    expect(combined.fontWeight).toBe('var(--ifm-font-weight-semibold)');
    expect(combined.display).not.toBe('flex');
    expect(combined.display).not.toBe('block');
  });

  it('matches built-in active top navbar link when combining active link classes', () => {
    const root = renderHtml(`
      <nav class="navbar">
        <div class="navbar__inner">
          <div class="navbar__items">
            <div class="navbar__item">
              <a class="navbar__link navbar__link--active" id="builtin" href="https://example.com">Built-in</a>
            </div>
            <div class="navbar__item">
              <a class="navbar__link navbar__link--active menu__link menu__link--active dropdown__link dropdown__link--active" id="combined" href="https://example.com">Combined</a>
            </div>
          </div>
        </div>
      </nav>
    `);

    const builtIn = getRelevantLinkStyles(root.querySelector('#builtin')!);
    const combined = getRelevantLinkStyles(root.querySelector('#combined')!);

    expect(combined).toEqual(builtIn);
    expect(combined.color).toBe('var(--ifm-navbar-link-hover-color)');
    expect(combined.backgroundColor).not.toBe(
      'var(--ifm-menu-color-background-active)',
    );
  });

  it('matches built-in mobile menu link when combining navbar__link, dropdown__link, and menu__link', () => {
    const root = renderHtml(`
      <nav class="navbar">
        <div class="navbar-sidebar">
          <div class="navbar-sidebar__items">
            <div class="navbar-sidebar__item menu">
              <ul class="menu__list">
                <li class="menu__list-item">
                  <a class="menu__link" id="builtin" href="https://example.com">Built-in</a>
                </li>
                <li class="menu__list-item">
                  <a class="navbar__link dropdown__link menu__link" id="combined" href="https://example.com">Combined</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    `);

    const builtIn = getRelevantLinkStyles(root.querySelector('#builtin')!);
    const combined = getRelevantLinkStyles(root.querySelector('#combined')!);

    expect(combined).toEqual(builtIn);
    expect(combined.color).toBe('var(--ifm-menu-color)');
    expect(combined.display).toBe('flex');
    expect(combined.fontSize).toBe('16px');
  });

  it('matches built-in active mobile menu link when combining active link classes', () => {
    const root = renderHtml(`
      <nav class="navbar">
        <div class="navbar-sidebar">
          <div class="navbar-sidebar__item menu">
            <ul class="menu__list">
              <li class="menu__list-item">
                <a class="menu__link menu__link--active" id="builtin" href="https://example.com">Built-in</a>
              </li>
              <li class="menu__list-item">
                <a class="navbar__link navbar__link--active dropdown__link dropdown__link--active menu__link menu__link--active" id="combined" href="https://example.com">Combined</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    `);

    const builtIn = getRelevantLinkStyles(root.querySelector('#builtin')!);
    const combined = getRelevantLinkStyles(root.querySelector('#combined')!);

    expect(combined).toEqual(builtIn);
    expect(combined.color).toBe('var(--ifm-menu-color-active)');
    expect(combined.backgroundColor).toBe(
      'var(--ifm-menu-color-background-active)',
    );
  });

  it('matches built-in desktop dropdown link when combining navbar__link, dropdown__link, and menu__link', () => {
    const root = renderHtml(`
      <nav class="navbar">
        <div class="navbar__inner">
          <div class="navbar__items">
            <div class="navbar__item dropdown">
              <a class="navbar__link" href="https://example.com">Dropdown</a>
              <ul class="dropdown__menu">
                <li>
                  <a class="dropdown__link" id="builtin" href="https://example.com">Built-in</a>
                </li>
                <li>
                  <a class="navbar__link dropdown__link menu__link" id="combined" href="https://example.com">Combined</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    `);

    const builtIn = getRelevantLinkStyles(root.querySelector('#builtin')!);
    const combined = getRelevantLinkStyles(root.querySelector('#combined')!);

    expect(combined).toEqual(builtIn);
    expect(combined.color).toBe('var(--ifm-dropdown-link-color)');
    expect(combined.display).toBe('block');
    expect(combined.fontSize).toBe('14px');
  });

  it('scopes navbar__item and menu__list-item to their respective containers', () => {
    const root = renderHtml(`
      <nav class="navbar">
        <div class="navbar__inner">
          <div class="navbar__items">
            <span class="navbar__item menu__list-item" id="top-first">First</span>
            <span class="navbar__item menu__list-item" id="top-second">Second</span>
          </div>
        </div>
        <div class="navbar-sidebar">
          <div class="navbar-sidebar__item menu">
            <ul class="menu__list">
              <li class="navbar__item menu__list-item" id="menu-first">First</li>
              <li class="navbar__item menu__list-item" id="menu-second">Second</li>
            </ul>
          </div>
        </div>
      </nav>
    `);

    const topSecond = getComputedStyle(root.querySelector('#top-second')!);
    expect(topSecond.display).toBe('inline-block');
    expect(topSecond.marginTop).toBe('0');

    const menuSecond = getComputedStyle(root.querySelector('#menu-second')!);
    expect(menuSecond.display).not.toBe('inline-block');
    expect(menuSecond.marginTop).toBe('4px');
  });

  it('preserves single-class selector specificity via :where()', () => {
    const overrideStyle = document.createElement('style');
    overrideStyle.textContent = '.custom-override { color: rgb(255, 0, 0); }';
    document.head.appendChild(overrideStyle);

    try {
      const root = renderHtml(`
        <nav class="navbar">
          <div class="navbar__inner">
            <div class="navbar__items">
              <div class="navbar__item">
                <a class="navbar__link custom-override" id="top-link" href="https://example.com">Top</a>
              </div>
              <div class="navbar__item dropdown">
                <ul class="dropdown__menu">
                  <li>
                    <a class="dropdown__link custom-override" id="dropdown-link" href="https://example.com">Dropdown</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="navbar-sidebar">
            <div class="navbar-sidebar__item menu">
              <ul class="menu__list">
                <li class="menu__list-item">
                  <a class="menu__link custom-override" id="menu-link" href="https://example.com">Menu</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      `);

      expect(getComputedStyle(root.querySelector('#top-link')!).color).toBe(
        'rgb(255, 0, 0)',
      );
      expect(
        getComputedStyle(root.querySelector('#dropdown-link')!).color,
      ).toBe('rgb(255, 0, 0)');
      expect(getComputedStyle(root.querySelector('#menu-link')!).color).toBe(
        'rgb(255, 0, 0)',
      );
    } finally {
      overrideStyle.remove();
    }
  });
});
