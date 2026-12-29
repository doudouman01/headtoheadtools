import SetLang from "@/components/SetLang";

export default function EsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SetLang lang="es" />
      {children}
    </>
  );
}
