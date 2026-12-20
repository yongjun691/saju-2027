import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizScreen from "../screen";
import { extras } from "../extras";
import { seasonal } from "../seasonal";
import { menu } from "../quizzes";

const ids = new Set([...Object.keys(extras), ...Object.keys(seasonal)]);

export function generateStaticParams() {
  return Array.from(ids).map(quiz => ({ quiz }));
}
export async function generateMetadata({ params }: { params: Promise<{ quiz: string }> }): Promise<Metadata> {
  const { quiz } = await params;
  const x = ids.has(quiz) ? menu[quiz] : null;
  return x ? { title: x.title + " | K-Saju.zip", description: x.sub } : {};
}
export default async function Page({ params }: { params: Promise<{ quiz: string }> }) {
  const { quiz } = await params;
  if (!ids.has(quiz)) notFound();
  return <QuizScreen quiz={quiz} />;
}
