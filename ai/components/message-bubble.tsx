"use client"

import type { Message } from "@/lib/types"
import { useEffect, useState } from "react"

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [displayedContent, setDisplayedContent] = useState("")
  const isUser = message.role === "user"

  // Streaming effect for AI messages
  useEffect(() => {
    if (!isUser && message.content) {
      setDisplayedContent(message.content)
    }
  }, [message.content, isUser])

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg rounded-lg p-3 sm:p-4 ${
          isUser ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
        }`}
      >
        <p className="text-sm sm:text-base whitespace-pre-wrap break-words">{displayedContent}</p>
      </div>
    </div>
  )
}
