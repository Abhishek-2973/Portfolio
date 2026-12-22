import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

export default function ResumeLink({
  className = "text-link"
}) {
  const href = profile.resumeReady
    ? profile.resume
    : "mailto:" + profile.email +
      "?subject=Resume%20Request";

  return (
    <a
      href={href}
      className={className}
      target={profile.resumeReady ? "_blank" : undefined}
      rel="noreferrer"
    >
      {profile.resumeReady ? "Résumé" : "Request résumé"}

      <ArrowUpRight size={16} />
    </a>
  );
}
