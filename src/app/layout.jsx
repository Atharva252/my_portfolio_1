import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Atharva Prakash Bhintade — Full Stack Developer",
  description:
    "Portfolio — Full Stack Developer (MERN) | AI integration | Cloud deployments",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-bg">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
