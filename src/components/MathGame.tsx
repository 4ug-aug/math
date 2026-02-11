import { useState, useEffect } from "react";
import { BlockMath } from "react-katex";
import { toast } from "sonner";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { problems, type Problem } from "@/lib/problems";
import { AlertCircle, CheckCircle2, Lightbulb, ArrowRight, RotateCcw, Flame } from "lucide-react";

export function MathGame() {
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [revealedHints, setRevealedHints] = useState(0);
  const [status, setStatus] = useState<"playing" | "correct" | "incorrect">("playing");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // Load streak from localStorage
    const savedStreak = localStorage.getItem("qed-streak");
    if (savedStreak) {
      setStreak(parseInt(savedStreak, 10));
    }
    loadNewProblem();
  }, []);

  const updateStreak = (newStreak: number) => {
    setStreak(newStreak);
    localStorage.setItem("qed-streak", newStreak.toString());
  };

  const loadNewProblem = () => {
    const randomIndex = Math.floor(Math.random() * problems.length);
    let problem = problems[randomIndex];
    if (currentProblem && problems.length > 1 && problem.id === currentProblem.id) {
       const nextIndex = (randomIndex + 1) % problems.length;
       problem = problems[nextIndex];
    }
    
    setCurrentProblem(problem);
    setUserAnswer("");
    setRevealedHints(0);
    setStatus("playing");
  };

  const normalizeAnswer = (ans: string) => {
    return ans.replace(/\s+/g, "").toLowerCase()
              .replace(/\*\*/g, "^")
              .replace(/cdot/g, "");
  };

  const handleCheck = () => {
    if (!currentProblem) return;
    
    const normalizedUser = normalizeAnswer(userAnswer);
    const isCorrect = currentProblem.acceptedAnswers.some(ans => 
      normalizeAnswer(ans) === normalizedUser
    );

    if (isCorrect) {
      setStatus("correct");
      toast.success("Correct! Well done.");
      updateStreak(streak + 1);
    } else {
      setStatus("incorrect");
      toast.error("Incorrect, streak reset.");
      updateStreak(0);
    }
  };

  const handleSkip = () => {
    if (status !== "correct") {
       updateStreak(0);
       toast.info("Problem skipped, streak reset.");
    }
    loadNewProblem();
  };

  const handleRevealHint = () => {
    if (revealedHints < 3) {
      setRevealedHints(prev => prev + 1);
    }
  };

  if (!currentProblem) return <div className="text-center text-muted-foreground">Loading...</div>;

  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      <div className="flex justify-end px-1">
        <Badge variant="secondary" className="gap-1.5 py-1 px-3 text-sm">
          <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
          <span>{streak}</span>
        </Badge>
      </div>

      <Card className="border shadow-sm">
        <CardHeader className="pb-2 pt-4 px-4 flex flex-row items-center justify-between space-y-0">
          <span className="text-sm font-medium text-muted-foreground">
            Problem #{currentProblem.id}
          </span>
          <span className="text-xs font-medium px-2 py-0.5 bg-muted rounded-full uppercase tracking-wider text-muted-foreground">
            {currentProblem.difficulty}
          </span>
        </CardHeader>
        
        <CardContent className="space-y-6 px-4 pb-4">
          {/* Problem Display */}
          <div className="flex justify-center items-center py-6 min-h-[100px] overflow-x-auto">
            <div className="text-2xl">
              <BlockMath math={currentProblem.latex} />
            </div>
          </div>

          {/* Input Section */}
          <div className="space-y-3">
            <Textarea
              placeholder="Type your answer..."
              className="resize-none text-lg font-mono min-h-[60px] py-3"
              value={userAnswer}
              onChange={(e) => {
                setUserAnswer(e.target.value);
                if (status === "incorrect") setStatus("playing");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleCheck();
                }
              }}
              disabled={status === "correct"}
            />

            {status === "incorrect" && (
              <div className="flex items-center gap-2 text-destructive text-sm px-1">
                <AlertCircle className="h-4 w-4" />
                <span>Incorrect. Try again.</span>
              </div>
            )}

            {status === "correct" && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm px-1 font-medium">
                <CheckCircle2 className="h-4 w-4" />
                <span>Correct! Great job.</span>
              </div>
            )}
          </div>

          {/* Hints Section - Compact */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                Hints ({revealedHints}/3)
              </span>
              {revealedHints < 3 && status !== "correct" && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="h-6 text-xs px-2 hover:bg-muted"
                  onClick={handleRevealHint}
                >
                  <Lightbulb className="mr-1 h-3 w-3" />
                  Reveal
                </Button>
              )}
            </div>
            
            {revealedHints > 0 && (
              <div className="space-y-2 text-sm">
                {currentProblem.hints.slice(0, revealedHints).map((hint, index) => (
                  <div key={index} className="bg-muted/40 p-2 rounded-md border text-muted-foreground">
                    {hint}
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="px-4 pb-4 pt-0 grid grid-cols-4 gap-2">
          {status === "correct" ? (
             <Button className="col-span-4" onClick={loadNewProblem}>
               Next Problem <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
          ) : (
            <>
               <Button 
                 variant="secondary" 
                 className="col-span-1" 
                 onClick={handleSkip}
               >
                 <RotateCcw className="h-4 w-4" />
               </Button>
               <Button 
                 className="col-span-3" 
                 onClick={handleCheck}
                 disabled={!userAnswer.trim()}
               >
                 Submit
               </Button>
            </>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
