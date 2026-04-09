// import "./globals.css";
// import { Inter } from "next/font/google";
// import { Toaster } from "sonner";
// import { AuthProvider } from "../components/auth-provider";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "Moneyhub - Multi-Income Lead Management Platform",
//   description: "Lead management and profit sharing platform for multiple income streams and collaborative success",
//   generator: 'v0.dev',
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" className={inter.className}>
//       <body>
//         <AuthProvider>
//           {children}
//           <Toaster />
//         </AuthProvider>
//       </body>
//     </html>
//   );
// }
import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { AuthProvider } from "../components/auth-provider";
import ThemeRegistry from "./themeRegistry"; // 👈 ADD THIS

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Moneyhub - Multi-Income Lead Management Platform",
  description: "Lead management and profit sharing platform for multiple income streams and collaborative success",
  generator: 'v0.dev',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <ThemeRegistry> {/* 👈 WRAP HERE */}
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}