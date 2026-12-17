export const SITE_URL = "https://www.assetznarunami.co";

export function IntLink({ href, children, className = "text-blue-800 font-bold" }) {
  return (
    <a href={`${SITE_URL}${href}`} className={className}>
      {children}
    </a>
  );
}

export function ExtLink({
  href,
  children,
  className = "text-blue-800 font-bold",
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
