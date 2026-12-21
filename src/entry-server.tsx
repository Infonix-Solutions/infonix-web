// Build-time renderer used by scripts/prerender.mjs (built with `vite build --ssr`).
// Renders one URL of the app to HTML, waiting for every lazy page to load, so each
// prerendered file contains the page's real text before any JavaScript runs.
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';

export async function render(url: string): Promise<string> {
    const { prelude } = await prerender(
        <StrictMode>
            <StaticRouter location={url}>
                <AppShell />
            </StaticRouter>
        </StrictMode>,
    );
    return new Response(prelude).text();
}
