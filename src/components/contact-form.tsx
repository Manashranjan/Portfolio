"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

export function ContactForm({ bare = false }: { bare?: boolean }) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className={bare ? "min-w-0" : "glass-strong p-6 sm:p-8"}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input className="field" id="name" name="name" required placeholder="Ada Lovelace" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input className="field" id="email" name="email" type="email" required placeholder="ada@example.com" />
        </div>
      </div>
      <div className="mt-5 space-y-1.5">
        <Label htmlFor="subject">Subject</Label>
        <Input className="field" id="subject" name="subject" required placeholder="Research collaboration" />
      </div>
      <div className="mt-5 space-y-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea className="field" id="message" name="message" required rows={6} placeholder="What's on your mind?" />
      </div>
      <Button type="submit" size="lg" className="btn-gradient mt-6 w-full sm:w-auto">
        <Send className="size-4" />
        Open in email app
      </Button>
    </form>
  );
}
