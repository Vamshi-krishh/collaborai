"use client";
import CongratsScreen from "@/components/CongratsScreen";

export default function FounderCongratsPage() {
  return (
    <CongratsScreen
      message="Congratulations 🎉 Your Founder Profile is Created!"
      redirectTo="/founder/welcome"
      delay={3000}
    />
  );
}
