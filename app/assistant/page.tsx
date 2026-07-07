import type { Metadata } from "next";
import { Assistant } from "@/components/assistant/Assistant";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "AI Career Assistant",
  description:
    "Tell the AI assistant what you love and get personalised career suggestions with clear reasons.",
};

export default function AssistantPage() {
  return (
    <div className="pt-28">
      <div className="container-page max-w-4xl">
        <Reveal className="text-center">
          <span className="eyebrow mx-auto">Your personal guide</span>
          <h1 className="section-title mt-5">
            Meet your
            <span className="text-gradient"> AI Career Assistant.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
            Describe your interests in plain words. Get careers that fit — and understand exactly
            why each one could be right for you.
          </p>
        </Reveal>
        <Assistant />
        <p className="mt-4 text-center text-xs text-ink-faint">
          Suggestions are generated on your device from your interests — private and instant.
        </p>
      </div>
    </div>
  );
}
