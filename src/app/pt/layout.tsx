import SetLang from "@/components/SetLang";

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SetLang lang="pt-BR" />
      {children}
    </>
  );
}
