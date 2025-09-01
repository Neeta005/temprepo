"use client"

import { useRouter } from "next/navigation"
import { QuestionPreview } from "@/components/question-papers/question-preview"
import { QUESTION_PAPER_ROUTES } from "@/data/question-papers-pages"

export default function QuestionPaperPreviewPage() {
  const router = useRouter()
  return <QuestionPreview showShell={false} onBack={() => router.push(QUESTION_PAPER_ROUTES.details)} />
}
