"use client";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function ResumePage() {
  useEffect(() => {
    redirect("https://drive.google.com/file/d/1cJghw0lPjmvUTnTRZTeQGBDJAdBmLy0R/view");
  }, []);
  return <div>Redirecting to the resume...</div>;
}
