'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState, useTransition } from 'react';
import { generateProductDescription } from '@/ai/flows/generate-product-description';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  productName: z.string().min(3, 'Product name is required.'),
  productCategory: z.string().min(3, 'Product category is required.'),
  keyFeatures: z.string().min(10, 'Please list at least one key feature.'),
});

export default function GenerateDescriptionForm() {
  const [generatedDescription, setGeneratedDescription] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { productName: '', productCategory: '', keyFeatures: '' },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setGeneratedDescription('');
    startTransition(async () => {
      try {
        const result = await generateProductDescription(values);
        if (result && result.description) {
          setGeneratedDescription(result.description);
          toast({ title: 'Description generated successfully!' });
        } else {
            throw new Error("AI did not return a description.");
        }
      } catch (error) {
        console.error(error);
        toast({
          title: 'Generation Failed',
          description: 'Could not generate a description. Please try again.',
          variant: 'destructive',
        });
      }
    });
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField control={form.control} name="productName" render={({ field }) => (
            <FormItem><FormLabel>Product Name</FormLabel><FormControl><Input placeholder="e.g., Wireless Noise-Cancelling Headphones" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="productCategory" render={({ field }) => (
            <FormItem><FormLabel>Product Category</FormLabel><FormControl><Input placeholder="e.g., Electronics" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="keyFeatures" render={({ field }) => (
            <FormItem><FormLabel>Key Features (comma-separated)</FormLabel><FormControl><Textarea placeholder="e.g., 40-hour battery, Bluetooth 5.0, Comfortable fit" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <Button type="submit" disabled={isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Description
          </Button>
        </form>
      </Form>
      
      {(isPending || generatedDescription) && <Separator className="my-6" />}
      
      {isPending && (
        <div className="text-center space-y-2 text-muted-foreground">
            <p>Generating description...</p>
            <p className="text-xs">This may take a moment.</p>
        </div>
      )}

      {generatedDescription && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Generated Description:</h3>
          <Textarea
            value={generatedDescription}
            readOnly
            className="min-h-[150px] bg-muted/50"
          />
          <Button variant="outline" onClick={() => {
              navigator.clipboard.writeText(generatedDescription);
              toast({ title: "Copied to clipboard!" });
          }}>
            Copy Text
          </Button>
        </div>
      )}
    </div>
  );
}
