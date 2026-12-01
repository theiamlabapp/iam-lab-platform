import { permanentRedirect } from "next/navigation";

export default function LegacyAcademyRedirect() {
  permanentRedirect("/for-professionals");
}
