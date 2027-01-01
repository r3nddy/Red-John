import type { Metadata } from "next";
import QuizClient from "@/components/QuizClient";
import SupabaseNavbar from "@/components/SupabaseNavbar";

export const metadata: Metadata = {
  title: "Soal Berita Penipuan Hari Ini — Red John",
  description: "10 soal kuis yang disusun AI dari berita penipuan terbaru.",
};

export default function BeritaHariIniPage() {
  return (
    <>
      <SupabaseNavbar />
      <QuizClient />
    </>
  );
}
