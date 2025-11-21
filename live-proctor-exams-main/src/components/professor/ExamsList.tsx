import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, Video, Eye, PlayCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ExamsListProps {
  exams: any[];
}

const ExamsList = ({ exams }: ExamsListProps) => {
  const navigate = useNavigate();

  const handleTestExam = (exam: any) => {
    // Save exam to localStorage so TakeExam can access it
    localStorage.setItem('currentExam', JSON.stringify(exam));
    localStorage.setItem('examMode', 'professor-test');
    navigate('/take-exam');
  };

  if (exams.length === 0) {
    return (
      <Card className="p-12 text-center shadow-soft">
        <div className="bg-muted/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Eye className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2 text-card-foreground">
          Nenhuma prova criada ainda
        </h3>
        <p className="text-muted-foreground">
          Clique em "Nova Prova" para criar sua primeira avaliação
        </p>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {exams.map((exam) => (
        <Card key={exam.id} className="p-6 shadow-medium hover:shadow-strong transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-card-foreground">{exam.name}</h3>
                {exam.requiresProctoring && (
                  <Badge variant="secondary" className="gap-1">
                    <Video className="w-3 h-3" />
                    Com Monitoramento
                  </Badge>
                )}
              </div>
              {exam.description && (
                <p className="text-muted-foreground text-sm mb-3">{exam.description}</p>
              )}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{exam.scheduledDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{exam.scheduledTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{exam.questions.length} questões</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Editar
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleTestExam(exam)}
                className="gap-1"
              >
                <PlayCircle className="w-4 h-4" />
                Testar Prova
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Aprovação</p>
              <p className="font-semibold text-card-foreground">{exam.passingScore}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Reteste</p>
              <p className="font-semibold text-card-foreground">{exam.retestPassingScore}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Alunos</p>
              <p className="font-semibold text-card-foreground">0 / 0</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <Badge variant="outline">Agendada</Badge>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default ExamsList;
