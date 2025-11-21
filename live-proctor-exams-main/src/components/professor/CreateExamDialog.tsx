import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Question {
  id: number;
  type: "text" | "trueFalse" | "multipleChoice" | "audio";
  question: string;
  correctAnswer?: string;
  options?: string[];
  explanation?: string;
  minAudioDuration?: number;
}

interface CreateExamDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateExam: (examData: any) => void;
}

const CreateExamDialog = ({ open, onOpenChange, onCreateExam }: CreateExamDialogProps) => {
  const [examName, setExamName] = useState("");
  const [examDescription, setExamDescription] = useState("");
  const [requiresProctoring, setRequiresProctoring] = useState(true);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);

  const addQuestion = (type: Question["type"]) => {
    const newQuestion: Question = {
      id: Date.now(),
      type,
      question: "",
      options: type === "multipleChoice" ? ["", "", "", "", ""] : undefined,
      minAudioDuration: type === "audio" ? 30 : undefined,
    };
    setQuestions([...questions, newQuestion]);
  };

  const removeQuestion = (id: number) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id: number, field: string, value: any) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const handleSubmit = () => {
    if (!examName || !scheduledDate || !scheduledTime || questions.length === 0) {
      alert("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    onCreateExam({
      name: examName,
      description: examDescription,
      requiresProctoring,
      scheduledDate,
      scheduledTime,
      questions,
      passingScore: 70,
      retestPassingScore: 80,
    });

    // Reset form
    setExamName("");
    setExamDescription("");
    setRequiresProctoring(true);
    setScheduledDate("");
    setScheduledTime("");
    setQuestions([]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Criar Nova Prova</DialogTitle>
          <DialogDescription>
            Configure sua prova e adicione questões de diferentes tipos
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="examName">Nome da Prova *</Label>
              <Input
                id="examName"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="Ex: Prova Final de Matemática"
              />
            </div>

            <div>
              <Label htmlFor="examDescription">Descrição</Label>
              <Textarea
                id="examDescription"
                value={examDescription}
                onChange={(e) => setExamDescription(e.target.value)}
                placeholder="Descrição da prova..."
                rows={3}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="scheduledDate">Data Agendada *</Label>
                <Input
                  id="scheduledDate"
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="scheduledTime">Horário *</Label>
                <Input
                  id="scheduledTime"
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label htmlFor="requiresProctoring" className="text-base">
                  Requer Presença do Professor
                </Label>
                <p className="text-sm text-muted-foreground">
                  A prova exigirá monitoramento por vídeo com o professor
                </p>
              </div>
              <Switch
                id="requiresProctoring"
                checked={requiresProctoring}
                onCheckedChange={setRequiresProctoring}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Questões</h3>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addQuestion("text")}
                >
                  Texto
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addQuestion("trueFalse")}
                >
                  V/F
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addQuestion("multipleChoice")}
                >
                  Múltipla Escolha
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addQuestion("audio")}
                >
                  Áudio
                </Button>
              </div>
            </div>

            {questions.map((question, index) => (
              <Card key={question.id} className="p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <span className="font-medium">Questão {index + 1}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeQuestion(question.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>

                <div>
                  <Label>Pergunta</Label>
                  <Textarea
                    value={question.question}
                    onChange={(e) =>
                      updateQuestion(question.id, "question", e.target.value)
                    }
                    placeholder="Digite a pergunta..."
                    rows={2}
                  />
                </div>

                {question.type === "trueFalse" && (
                  <>
                    <div>
                      <Label>Resposta Correta</Label>
                      <Select
                        value={question.correctAnswer}
                        onValueChange={(value) =>
                          updateQuestion(question.id, "correctAnswer", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="true">Verdadeiro</SelectItem>
                          <SelectItem value="false">Falso</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Explicação</Label>
                      <Textarea
                        value={question.explanation}
                        onChange={(e) =>
                          updateQuestion(question.id, "explanation", e.target.value)
                        }
                        placeholder="Explicação da resposta..."
                        rows={2}
                      />
                    </div>
                  </>
                )}

                {question.type === "multipleChoice" && (
                  <>
                    <div className="space-y-2">
                      <Label>Alternativas (A-E)</Label>
                      {["A", "B", "C", "D", "E"].map((letter, i) => (
                        <div key={letter} className="flex gap-2 items-center">
                          <span className="w-8 text-center font-medium">{letter})</span>
                          <Input
                            value={question.options?.[i] || ""}
                            onChange={(e) => {
                              const newOptions = [...(question.options || [])];
                              newOptions[i] = e.target.value;
                              updateQuestion(question.id, "options", newOptions);
                            }}
                            placeholder={`Alternativa ${letter}`}
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <Label>Resposta Correta</Label>
                      <Select
                        value={question.correctAnswer}
                        onValueChange={(value) =>
                          updateQuestion(question.id, "correctAnswer", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A">A</SelectItem>
                          <SelectItem value="B">B</SelectItem>
                          <SelectItem value="C">C</SelectItem>
                          <SelectItem value="D">D</SelectItem>
                          <SelectItem value="E">E</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Explicação</Label>
                      <Textarea
                        value={question.explanation}
                        onChange={(e) =>
                          updateQuestion(question.id, "explanation", e.target.value)
                        }
                        placeholder="Explicação da resposta correta..."
                        rows={2}
                      />
                    </div>
                  </>
                )}

                {question.type === "audio" && (
                  <div>
                    <Label>Duração Mínima de Áudio (segundos)</Label>
                    <Input
                      type="number"
                      value={question.minAudioDuration}
                      onChange={(e) =>
                        updateQuestion(
                          question.id,
                          "minAudioDuration",
                          parseInt(e.target.value)
                        )
                      }
                      min={10}
                      max={300}
                    />
                  </div>
                )}
              </Card>
            ))}

            {questions.length === 0 && (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">
                  Adicione questões usando os botões acima
                </p>
              </Card>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit}>Criar Prova</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateExamDialog;
