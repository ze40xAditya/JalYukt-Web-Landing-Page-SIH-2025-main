import { Poppins } from 'next/font/google'; // Import the Poppins font
import './globals.css'; // Import global styles
import Footer from '@/components/Footer'; // Import our new Footer

// Configure the Poppins font
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'], // Specify the weights you want to use
});

export const metadata = {
  title: 'JalYukt - Smart Water Monitoring',
  description: 'Low-cost digital tools for sustainable rural water systems.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.className} text-gray-600`}>
        
        <main>{children}</main> {/* This is where page content will go */}
        <Footer />
      </body>
    </html>
  );
}
