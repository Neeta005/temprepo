"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Trash } from "lucide-react"
import { syllabusData } from "@/data/syllabus"
import { CategoryBadge } from "@/components/ui/category-badge"
import { ViewSyllabusModal } from "./view-syllabus-modal"
import { useState } from "react"
import Image from "next/image"

interface TableRowsProps {
  onViewSyllabus: (syllabusId: string) => void
  onEditSyllabus: (syllabusId: string) => void
  onDisableSyllabus: (syllabusId: string) => void
}

export function TableRows({
  onViewSyllabus,
  onEditSyllabus,
  onDisableSyllabus,
}: TableRowsProps) {
  const [selectedSyllabus, setSelectedSyllabus] = useState<string | null>(null)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)

  const handleViewSyllabus = (syllabusId: string) => {
    setSelectedSyllabus(syllabusId)
    setIsViewModalOpen(true)
    onViewSyllabus(syllabusId)
  }

  return (
    <>
      {syllabusData.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between px-6 py-3 bg-gray-800 hover:bg-gray-700 transition-colors border-b border-gray-700 last:rounded-b-lg"
        >
          {/* Subject */}
          <div className="flex-[2] text-white pr-4">{item.subject}</div>

          {/* Category */}
          <div className="flex-1 pr-4">
            <CategoryBadge category={item.category} />
          </div>

          {/* Target Audience */}
          <div className="flex-[2] text-white whitespace-nowrap pr-4">
            {item.targetAudience}
          </div>

          {/* Actions */}
          <div className="flex-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-gray-700 p-1 h-8 w-8"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="bg-gray-800 border border-gray-600 text-white z-50"
                align="end"
                sideOffset={5}
              >
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white"
                  onClick={() => handleViewSyllabus(item.id)}
                >
                  <Eye size={16} className="mr-2" /> View
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white"
                  onClick={() => onEditSyllabus(item.id)}
                >
                  <Image
                    src="/icons/editdotconnector.png"
                    alt="Edit"
                    width={12}
                    height={12}
                    className="mr-2"
                  />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer hover:bg-gray-700 hover:text-white focus:bg-gray-700 focus:text-white"
                  onClick={() => onDisableSyllabus(item.id)}
                >
                  <Trash size={16} className="mr-2" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ))}

      {/* Modal */}
      <ViewSyllabusModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        syllabusId={selectedSyllabus}
      />
    </>
  )
}
