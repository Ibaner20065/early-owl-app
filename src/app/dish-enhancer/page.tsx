import { useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { EnhancerForm } from './enhancer-form';

export default function DishEnhancerPage() {
  // Although the page itself uses a client component, we keep the page server-side
  // and delegate client logic to EnhancerForm.
  // The hover state for the header is not needed here as it's a separate utility page.
  const [isNavHovered, setIsNavHovered] = useState(false);

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Header onHoverChange={setIsNavHovered} />
      <main className={`flex-grow pt-32 pb-16 transition-all duration-300 ${isNavHovered ? 'blur-md' : ''}`}>
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-headline font-bold">AI Dish Presentation Enhancer</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Leverage our GenAI tool to get creative ideas on how to improve your dish presentation, making it more appealing and Instagram-worthy.
            </p>
          </div>
          <EnhancerForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
