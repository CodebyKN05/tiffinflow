import './globals.css';
import './customer-form.css';

export const metadata = { title: 'Annapurna Tiffins | Dashboard', description: 'A little more clarity for your daily tiffin operations.' };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
