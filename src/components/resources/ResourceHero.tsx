interface Props {
  icon: string;
  name: string;
  tagline: string;
  breadcrumbLabel: string;
  breadcrumbHref: string;
}

export default function ResourceHero({ icon, name, tagline, breadcrumbLabel, breadcrumbHref }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 py-16 sm:py-20 px-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgOHYtMmgydjJoLTJ6bTIgMHYyaC0ydi0yaDJ6bTItMnYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
      <div className="max-w-4xl mx-auto text-center relative">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-blue-200">
          <a href={breadcrumbHref} className="hover:text-white transition-colors">{breadcrumbLabel}</a>
          <span className="mx-2">/</span>
          <span className="text-white">{name}</span>
        </nav>

        <div className="text-5xl sm:text-6xl mb-4">{icon}</div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {name}
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
          {tagline}
        </p>
      </div>
    </section>
  );
}
