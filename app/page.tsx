import Button from "@/component/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Link href={"/about"} className="btn btn-primary btn-soft ">
        about
      </Link>
      <Button />
    </div>
  );
}
