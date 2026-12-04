import Link from "next/link";
import { buttonClasses } from "@/components/Button";
import { Shell } from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell title="No prototype here" summary="That address is not in the registry.">
      <Link href="/" className={buttonClasses()}>
        All prototypes
      </Link>
    </Shell>
  );
}
