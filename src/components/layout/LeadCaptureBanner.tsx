import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LeadCaptureBanner() {
  return (
    <section className="w-full bg-[#2E3891] text-white py-12 px-6 flex flex-col items-center justify-center text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Prevention Movement</h2>
      <p className="max-w-2xl text-white/90 mb-8 text-lg">
        Subscribe to our newsletter for the latest insights in proactive corporate health, advanced medical technology, and wellness strategies.
      </p>
      <div className="flex w-full max-w-md items-center space-x-2">
        <Input 
          type="email" 
          placeholder="Corporate Email Address" 
          className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus-visible:ring-white"
        />
        <Button variant="secondary" className="bg-white text-[#2E3891] hover:bg-white/90 font-semibold px-8">
          Subscribe
        </Button>
      </div>
    </section>
  );
}
