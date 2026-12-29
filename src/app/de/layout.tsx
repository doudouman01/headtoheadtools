import SetLang from "@/components/SetLang";

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SetLang lang="de" />
      {children}
    </>
  );
}
