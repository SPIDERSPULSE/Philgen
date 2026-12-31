import Link from "next/link";

export function AuthBackLink() {
  return (
    <Link href="/" className="philgen-auth__back">
      <i className="fas fa-arrow-left" aria-hidden />
      Back to site
    </Link>
  );
}
