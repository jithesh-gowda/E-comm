import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import GenerateDescriptionForm from "./GenerateDescriptionForm";
import { Wand2 } from "lucide-react";

export default function GenerateDescriptionPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-8">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Wand2 className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-headline">AI Product Description Generator</CardTitle>
          <CardDescription>
            Enter product details to generate a creative and engaging description.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <GenerateDescriptionForm />
        </CardContent>
      </Card>
    </div>
  );
}
