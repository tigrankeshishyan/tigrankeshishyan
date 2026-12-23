import type { Metadata } from 'next';
import { contactInfo } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Little Chapter · Privacy',
  description: 'Privacy policy for Little Chapter, a private family app.',
  robots: { index: false, follow: false },
};

const sections: { heading: string; body: string }[] = [
  {
    heading: 'What Little Chapter is',
    body: 'Little Chapter is a private tool used only by Tigran Keshishyan to keep family photos, videos and notes in the owner’s own Google Drive. It is not offered to the public and has no other users.',
  },
  {
    heading: 'What it accesses',
    body: 'With the owner’s permission, Little Chapter uses the Google Drive API to upload, read and organise files inside one folder named Little Chapter in the owner’s own Google Drive. It does not open, read or change any other file in that Drive.',
  },
  {
    heading: 'Where data goes',
    body: 'Files stay in the owner’s Google Drive. They are compressed on the owner’s own computer before upload. No data is sold, shared, sent to any third party or used for advertising, and no analytics or tracking are used.',
  },
  {
    heading: 'Keeping and deleting data',
    body: 'Data is kept for as long as the owner keeps it in Google Drive. Access can be removed at any time from the Google Account page under Security, Third party apps and services.',
  },
];

export default function LittleChapterPrivacy() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 py-16 px-4 sm:px-6">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Little Chapter privacy policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-10">Last updated 23 December 2026</p>
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Contact</h2>
            <p>
              Questions:{' '}
              <a href={`mailto:${contactInfo.email}`} className="underline">
                {contactInfo.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
