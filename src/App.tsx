import 'katex/dist/katex.min.css';
import './index.css';
import { MathGame } from "@/components/MathGame";
import { Toaster } from "@/components/ui/sonner";

export function App() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased py-6 flex flex-col items-center justify-center">
       <header className="mb-8 text-center space-y-2 px-4">
         <h1 className="text-3xl font-extrabold tracking-tight text-foreground pb-1 font-serif">
           Q.E.D.
         </h1>
       </header>
       
       <main className="w-full max-w-lg flex-1 flex flex-col items-center px-4">
         <MathGame />
       </main>
       <Toaster />
    </div>
  );
}

export default App;
