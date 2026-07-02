import '../globals.css';

export const metadata = {
  title: 'TOMY Tech — Smart Technology Solutions',
  description: 'Network, security and IT solutions — professional installation, troubleshooting and cabling.',
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
