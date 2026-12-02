import Link from "next/link";
import {
  profileCompletenessPercent,
  type ProfileCompletenessFields,
} from "@/lib/portal/profile-completeness";

export function ProfileCompletenessBar({
  profile,
  showLink = true,
}: {
  profile: ProfileCompletenessFields | null | undefined;
  showLink?: boolean;
}) {
  const pct = profileCompletenessPercent(profile);

  if (pct >= 100) {
    return (
      <div className="portal-profile-complete">
        <p className="portal-profile-complete__label">Profile complete</p>
        <div className="portal-profile-complete__track">
          <div className="portal-profile-complete__fill" style={{ width: "100%" }} />
        </div>
      </div>
    );
  }

  return (
    <div className="portal-profile-complete">
      <div className="portal-profile-complete__head">
        <p className="portal-profile-complete__label">Profile completeness</p>
        <span className="portal-profile-complete__pct">{pct}%</span>
      </div>
      <div className="portal-profile-complete__track">
        <div
          className="portal-profile-complete__fill"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="portal-profile-complete__hint text-sm text-muted">
        Add your name, phone, company, and address so we can reach you on site.
      </p>
      {showLink ? (
        <Link href="/portal/profile" className="portal-profile-complete__link">
          Complete profile →
        </Link>
      ) : null}
    </div>
  );
}