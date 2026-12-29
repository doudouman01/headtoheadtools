import SetLang from "@/components/SetLang";

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SetLang lang="fr" />
      {children}
    </>
  );
}
