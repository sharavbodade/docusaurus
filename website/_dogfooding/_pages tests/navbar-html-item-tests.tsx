/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HtmlNavbarItem from '@theme/NavbarItem/HtmlNavbarItem';

const CombinedLinkHtml =
  '<a class="navbar__link menu__link" href="https://example.com">HTML link</a>';
const CombinedActiveLinkHtml =
  '<a class="navbar__link navbar__link--active menu__link menu__link--active" href="https://example.com">Active HTML link</a>';
const CombinedDropdownLinkHtml =
  '<a class="navbar__link dropdown__link menu__link" href="https://example.com">HTML dropdown link</a>';
const CombinedItemHtml =
  '<span class="navbar__item menu__list-item">HTML item</span>';

export default function NavbarHtmlItemTests(): ReactNode {
  return (
    <Layout title="Navbar HTML item styling tests">
      <main className="container margin-vert--xl">
        <Heading as="h1">Navbar HTML item styling tests</Heading>
        <p>
          Verifies that Infima navbar, dropdown, and menu classes are scoped to
          their containers so HTML navbar items can combine them without
          cross-context interference.
        </p>

        <Heading as="h2">Top navbar</Heading>
        <nav
          aria-label="Test top navbar"
          className="navbar"
          style={{marginBottom: '8rem'}}>
          <div className="navbar__inner">
            <div className="navbar__items">
              <Link
                className="navbar__item navbar__link"
                href="https://example.com">
                Built-in link
              </Link>
              <HtmlNavbarItem value={CombinedLinkHtml} />
              <Link
                className="navbar__item navbar__link navbar__link--active"
                href="https://example.com">
                Built-in active
              </Link>
              <HtmlNavbarItem value={CombinedActiveLinkHtml} />
              <HtmlNavbarItem value={CombinedItemHtml} />
              <div className="navbar__item dropdown dropdown--show">
                <Link className="navbar__link" href="https://example.com">
                  Dropdown
                </Link>
                <ul className="dropdown__menu">
                  <li>
                    <Link className="dropdown__link" href="https://example.com">
                      Built-in dropdown link
                    </Link>
                  </li>
                  <HtmlNavbarItem
                    isDropdownItem
                    value={CombinedDropdownLinkHtml}
                  />
                </ul>
              </div>
            </div>
          </div>
        </nav>

        <Heading as="h2">Mobile sidebar menu</Heading>
        <div
          className="navbar-sidebar__item menu"
          style={{
            maxWidth: '20rem',
            border: '1px solid var(--ifm-toc-border-color)',
          }}>
          <ul className="menu__list">
            <li className="menu__list-item">
              <Link className="menu__link" href="https://example.com">
                Built-in link
              </Link>
            </li>
            <HtmlNavbarItem mobile value={CombinedLinkHtml} />
            <li className="menu__list-item">
              <Link
                className="menu__link menu__link--active"
                href="https://example.com">
                Built-in active
              </Link>
            </li>
            <HtmlNavbarItem mobile value={CombinedActiveLinkHtml} />
            <HtmlNavbarItem mobile value={CombinedItemHtml} />
            <HtmlNavbarItem
              mobile
              isDropdownItem
              value={CombinedDropdownLinkHtml}
            />
          </ul>
        </div>
      </main>
    </Layout>
  );
}
