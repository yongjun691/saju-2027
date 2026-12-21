import { redirect } from "next/navigation";

// English-only test. The Korean path sends everyone to the English page.
export default function Page() {
  redirect("/en/roman-empire");
}
