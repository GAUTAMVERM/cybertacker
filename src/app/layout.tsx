import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Header /> {/* Fixed at top */}

        <div className="flex flex-col min-h-screen pt-[40px]"> {/* push content down */}
          <main className="flex-1 w-full mx-auto p-4">
            {children}
          </main>

        
        </div>
        <Footer /> 
      </body>
    </html>
  );
}
