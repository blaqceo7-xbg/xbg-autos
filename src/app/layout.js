import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "XBG Autos | Vehicle Sales & Export",
  description:
    "Explore cars, 4x4 vehicles, pickups and commercial vehicles with XBG Autos.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
