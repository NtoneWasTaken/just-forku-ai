"use client"

import { useEffect, useRef } from "react"
import type { Message } from "@/lib/types"
import { MessageBubble } from "./message-bubble"
import { ChatInput } from "./chat-input"

interface ChatInterfaceProps {
  messages: Message[]
  isLoading: boolean
  onSendMessage: (content: string) => void
}

export function ChatInterface({ messages, isLoading, onSendMessage }: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-card p-4 sm:p-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Informatico AI</h1>
        <p className="text-sm text-muted-foreground mt-1">Il tuo assistente personale per lo sviluppo software</p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="max-w-md">
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">Benvenuto in Informatico AI</h2>
              <p className="text-muted-foreground text-sm">
                Chiedimi di creare videogiochi, software, siti web, o aiutami a risolvere problemi informatici.
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-2 items-start">
            <div className="bg-primary rounded-lg p-3 sm:p-4 max-w-xs sm:max-w-sm">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-primary-foreground rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-primary-foreground rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-primary-foreground rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  )
}
