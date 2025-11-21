import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, FileText, Users, BarChart } from "lucide-react";
import CreateExamDialog from "@/components/professor/CreateExamDialog";
import ExamsList from "@/components/professor/ExamsList";

const Professor = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [exams, setExams] = useState<any[]>([]);

  const handleCreateExam = (examData: any) => {
    setExams([...exams, { ...examData, id: Date.now(), createdAt: new Date() }]);
    setShowCreateDialog(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-hero p-2 rounded-lg">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-card-foreground">Área do Professor</h1>
                <p className="text-sm text-muted-foreground">Gerencie suas provas e avaliações</p>
              </div>
            </div>
            <Button onClick={() => (window.location.href = "/")} variant="outline">
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 shadow-medium hover:shadow-strong transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total de Provas</p>
                <p className="text-2xl font-bold text-card-foreground">{exams.length}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-medium hover:shadow-strong transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Alunos Ativos</p>
                <p className="text-2xl font-bold text-card-foreground">0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-medium hover:shadow-strong transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-warning/10 p-3 rounded-lg">
                <BarChart className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Taxa de Aprovação</p>
                <p className="text-2xl font-bold text-card-foreground">--</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">Suas Provas</h2>
          <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Nova Prova
          </Button>
        </div>

        <ExamsList exams={exams} />

        <CreateExamDialog
          open={showCreateDialog}
          onOpenChange={setShowCreateDialog}
          onCreateExam={handleCreateExam}
        />
      </main>
    </div>
  );
};

export default Professor;
