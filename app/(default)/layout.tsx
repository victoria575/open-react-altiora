"use client";

import Footer from "@/components/ui/footer";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main style={{ position: "relative", display: "flex", flexGrow: 1, flexDirection: "column" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
