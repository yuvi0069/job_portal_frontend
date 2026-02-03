import 'src/global.css';

// ----------------------------------------------------------------------

import type { Metadata, Viewport } from 'next';

import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

import { CONFIG } from 'src/config-global';
import { LocalizationProvider } from 'src/locales';
import { schemeConfig } from 'src/theme/scheme-config';
import { ThemeProvider } from 'src/theme/theme-provider';
import { JobsProvider } from 'src/context/jobs-provider';

import { ProgressBar } from 'src/components/progress-bar';
import { MotionLazy } from 'src/components/animate/motion-lazy';
import { SettingsDrawer, defaultSettings, SettingsProvider } from 'src/components/settings';
import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";
import { LanguageSwitcher } from 'src/layouts/components/lang-switcher';
// ----------------------------------------------------------------------

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export const metadata: Metadata = {
  icons: [
    {
      rel: 'icon',
      url: `${CONFIG.assetsDir}/favicon.svg`,
    },
  ],
};

type Props = {
  children: React.ReactNode;
};

        
          
export default async function RootLayout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* <div id="google_translate_element"></div> */}
        <Script
          src='/scripts/lang-config.js'
          strategy="beforeInteractive"
        />
        <Script
          src="/scripts/translation.js"
          strategy="beforeInteractive"
        />
        <Script
           src="https://translate.google.com/translate_a/element.js?cb=TranslateInit"
          // src="//translate.google.com/translate_a/element.js?cb=TranslateInit"
          strategy="afterInteractive"
        />
      </head>
      <body>
        <InitColorSchemeScript
          defaultMode={schemeConfig.defaultMode}
          modeStorageKey={schemeConfig.modeStorageKey}
        />

        <LocalizationProvider>
          <SettingsProvider settings={defaultSettings}>
            <JobsProvider>
              <ThemeProvider>
                <MotionLazy>
                  <ProgressBar />
                  <SettingsDrawer />
                  {children}
                </MotionLazy>
              </ThemeProvider>
            </JobsProvider>
          </SettingsProvider>
        </LocalizationProvider>
      </body>
    </html>
  );
}
