import "./globals.css";
import Providers from "@/components/Provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Everything inside tanstack query children inside the provider*/}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}