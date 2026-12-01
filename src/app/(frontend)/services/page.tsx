import { permanentRedirect } from "next/navigation";

export default function LegacyServicesRedirect() {
  permanentRedirect("/for-organisations");
}
