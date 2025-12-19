import "./globals.css";
// 1. Import the component
import Navbar from "@/components/Navbar"; 

export const metadata = {
  title: "Karthik Ravi | Portfolio",
  description: "Full Stack Developer & ML Enthusiast",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* 2. Place it here so it appears on every page */}
        <Navbar /> 
        
        {/* This {children} is where your page content (Hero, Projects) will go */}
        <main className="pt-16"> 
          {/* We add pt-16 (padding-top) so the content doesn't hide behind the fixed navbar */}
          {children}
        </main>
      </body>
    </html>
  );
}