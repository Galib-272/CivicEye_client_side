/** Public pages: a centred column under the header. */
export default function PublicLayout({ children }: LayoutProps<'/[locale]'>) {
  return <div className="container-page flex-1 py-8 sm:py-12">{children}</div>;
}
