import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizScreen from "../screen";
import { extras } from "../extras";

export function generateStaticParams() {
  return Object.keys(extras).map(quiz => ({ quiz }));
}
export async function generateMetadata({ params }: { params: Promise<{ quiz: string }> }): Promise<Metadata> {
  const { quiz } = await params;
  const x = Object.hasOwn(extras, quiz) ? extras[quiz] : null;
  return x ? { title: x.title + " | K-Saju.zip", description: x.sub } : {};
}
export default async function Page({ params }: { params: Promise<{ quiz: string }> }) {
  const { quiz } = await params;
  if (!Object.hasOwn(extras, quiz)) notFound();
  return <QuizScreen quiz={quiz} />;
}
