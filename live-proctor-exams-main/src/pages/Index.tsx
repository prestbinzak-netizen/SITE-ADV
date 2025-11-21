import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, GraduationCap, Video } from "lucide-react";

const Index = () => {
  const [selectedRole, setSelectedRole] = useState<"professor" | "student" | null>(null);

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gradient-hero p-4 rounded-2xl shadow-strong">
                <Video className="w-12 h-12 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 text-foreground">
              Plataforma de Provas Online
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Sistema completo de avaliação com monitoramento ao vivo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => setSelectedRole("professor")}
              className="group relative bg-card hover:bg-card/80 rounded-2xl p-8 shadow-medium hover:shadow-strong transition-all duration-300 border-2 border-transparent hover:border-primary"
            >
              <div className="absolute inset-0 bg-gradient-hero opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity" />
              <div className="relative">
                <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-card-foreground">Professor</h2>
                <p className="text-muted-foreground">
                  Crie e gerencie provas, monitore alunos em tempo real e corrija avaliações
                </p>
              </div>
            </button>

            <button
              onClick={() => setSelectedRole("student")}
              className="group relative bg-card hover:bg-card/80 rounded-2xl p-8 shadow-medium hover:shadow-strong transition-all duration-300 border-2 border-transparent hover:border-accent"
            >
              <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity" />
              <div className="relative">
                <div className="bg-accent/10 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8 text-accent" />
                </div>
                <h2 className="text-2xl font-bold mb-3 text-card-foreground">Aluno</h2>
                <p className="text-muted-foreground">
                  Realize suas provas com monitoramento por vídeo e responda questões de múltiplos formatos
                </p>
              </div>
            </button>
          </div>

          <div className="mt-12 bg-card rounded-xl p-6 shadow-soft">
            <h3 className="font-semibold text-lg mb-3 text-card-foreground">Recursos da Plataforma:</h3>
            <ul className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span>Monitoramento por vídeo ao vivo</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span>Múltiplos tipos de questão</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span>Respostas por áudio</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                <span>Correção automática e manual</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (selectedRole === "professor") {
    window.location.href = "/professor";
  } else {
    window.location.href = "/student";
  }

  return null;
};

export default Index;
