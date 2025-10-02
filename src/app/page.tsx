import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@radix-ui/react-checkbox";

export default function Home() {
  return (
    <div className="p-10 space-y-6">
      <h1>Hello, Next.js!</h1>
      <div className="flex flex-col gap-4 w-[300px]">
        <Button variant="elevated">Default Button</Button>
        <Input placeholder="Input field with custom font" />
        <Textarea placeholder="Textarea with custom font" />
        <Checkbox />
      </div>
    </div>
  );
}
