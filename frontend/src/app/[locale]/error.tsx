'use client';

import { Button } from '@sk-web-gui/react';
import { appURL } from '@utils/app-url';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// Shown instead of Next's generic "This page couldn't load" when a page throws while rendering.
// The error text is shown on purpose, so that a user can report what actually went wrong.
export default function ErrorPage({ error, reset }: Readonly<ErrorPageProps>) {
  return (
    <main className="flex items-center justify-center min-h-screen p-20">
      <div className="max-w-5xl w-full flex flex-col gap-16 text-left" role="alert">
        <h1 className="text-xl mb-0">Något gick fel</h1>
        <p className="my-0">Sidan kunde inte visas. Försök igen, eller gå tillbaka till startsidan.</p>
        <div className="flex gap-12">
          <Button onClick={() => reset()} data-cy="error-retry-button">
            Försök igen
          </Button>
          <Button variant="secondary" onClick={() => window.location.assign(`${appURL()}/`)} data-cy="error-home-button">
            Till startsidan
          </Button>
        </div>
        <p className="my-0 text-small break-words" data-cy="error-details">
          Felinformation: {error?.message || 'Okänt fel'}
          {error?.digest ? ` (${error.digest})` : ''}
        </p>
      </div>
    </main>
  );
}
