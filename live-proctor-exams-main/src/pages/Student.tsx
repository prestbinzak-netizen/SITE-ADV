import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Clock, CheckCircle, AlertCircle, BarChart } from "lucide-react";

const Student = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-accent p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-card-foreground">Área do Aluno</h1>
                <p className="text-sm text-muted-foreground">Suas provas e avaliações</p>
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
              <div className="bg-warning/10 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Provas Pendentes</p>
                <p className="text-2xl font-bold text-card-foreground">0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-medium hover:shadow-strong transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-success/10 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Provas Concluídas</p>
                <p className="text-2xl font-bold text-card-foreground">0</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-medium hover:shadow-strong transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <BarChart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Média Geral</p>
                <p className="text-2xl font-bold text-card-foreground">--</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">Provas Disponíveis</h2>
        </div>

        <Card className="p-12 text-center shadow-soft">
          <div className="bg-muted/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-card-foreground">Nenhuma prova disponível</h3>
          <p className="text-muted-foreground">
            Aguarde até que seu professor agende uma prova para você
          </p>
        </Card>
      </main>
    </div>
  );
};

export default Student;
