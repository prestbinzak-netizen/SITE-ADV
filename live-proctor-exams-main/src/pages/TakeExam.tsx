import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Mic, Video, VideoOff, Clock, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const TakeExam = () => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [examMode, setExamMode] = useState<string>("student");

  // Load exam from localStorage or use mock data
  const loadedExam = localStorage.getItem('currentExam');
  const loadedMode = localStorage.getItem('examMode');
  
  const exam = loadedExam ? JSON.parse(loadedExam) : {
    name: "Prova de Demonstração",
    questions: [
      {
        id: 1,
        type: "text",
        question: "Explique o conceito de fotossíntese e sua importância para os ecossistemas.",
      },
      {
        id: 2,
        type: "trueFalse",
        question: "A água ferve a 100°C ao nível do mar.",
        correctAnswer: "true",
        explanation: "Verdadeiro. A água ferve a 100°C (212°F) ao nível do mar em condições normais de pressão atmosférica.",
      },
      {
        id: 3,
        type: "multipleChoice",
        question: "Qual é a capital do Brasil?",
        options: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Belo Horizonte"],
        correctAnswer: "C",
        explanation: "Brasília é a capital federal do Brasil desde 1960.",
      },
      {
        id: 4,
        type: "audio",
        question: "Grave um áudio explicando a importância da educação na sociedade moderna.",
        minAudioDuration: 30,
      },
    ],
  };

  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / exam.questions.length) * 100;

  useEffect(() => {
    if (loadedMode) {
      setExamMode(loadedMode);
    }
    startCamera();
    return () => {
      stopCamera();
      // Clean up localStorage when leaving
      localStorage.removeItem('currentExam');
      localStorage.removeItem('examMode');
    };
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraEnabled(true);
      }
    } catch (error) {
      console.error("Erro ao acessar câmera:", error);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
      setCameraEnabled(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const audioChunks: Blob[] = [];
      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
        setAnswers({ ...answers, [currentQuestion.id]: audioBlob });
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
    } catch (error) {
      console.error("Erro ao iniciar gravação:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (examMode === "professor-test") {
      toast.success("Teste concluído! A prova está funcionando corretamente.");
      navigate("/professor");
    } else {
      toast.success("Prova enviada com sucesso!");
    }
  };

  const minDuration = currentQuestion.type === "audio" ? currentQuestion.minAudioDuration || 30 : 0;
  const isAudioValid = recordingTime >= minDuration;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-card-foreground">
                {exam.name}
                {examMode === "professor-test" && (
                  <Badge variant="secondary" className="ml-2">Modo Teste</Badge>
                )}
              </h1>
              <p className="text-sm text-muted-foreground">
                Questão {currentQuestionIndex + 1} de {exam.questions.length}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">45:30</span>
              </div>
              {cameraEnabled ? (
                <Badge variant="default" className="gap-1">
                  <Video className="w-3 h-3" />
                  Câmera Ativa
                </Badge>
              ) : (
                <Badge variant="destructive" className="gap-1">
                  <VideoOff className="w-3 h-3" />
                  Câmera Desligada
                </Badge>
              )}
            </div>
          </div>
          <Progress value={progress} className="mt-3" />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 shadow-medium">
              <h2 className="text-lg font-semibold mb-4 text-card-foreground">
                {currentQuestion.question}
              </h2>

              {currentQuestion.type === "text" && (
                <Textarea
                  value={answers[currentQuestion.id] || ""}
                  onChange={(e) =>
                    setAnswers({ ...answers, [currentQuestion.id]: e.target.value })
                  }
                  placeholder="Digite sua resposta..."
                  rows={8}
                  className="resize-none"
                />
              )}

              {currentQuestion.type === "trueFalse" && (
                <RadioGroup
                  value={answers[currentQuestion.id]}
                  onValueChange={(value) =>
                    setAnswers({ ...answers, [currentQuestion.id]: value })
                  }
                >
                  <div className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="true" id="true" />
                    <Label htmlFor="true" className="flex-1 cursor-pointer">
                      Verdadeiro
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer">
                    <RadioGroupItem value="false" id="false" />
                    <Label htmlFor="false" className="flex-1 cursor-pointer">
                      Falso
                    </Label>
                  </div>
                </RadioGroup>
              )}

              {currentQuestion.type === "multipleChoice" && (
                <RadioGroup
                  value={answers[currentQuestion.id]}
                  onValueChange={(value) =>
                    setAnswers({ ...answers, [currentQuestion.id]: value })
                  }
                >
                  {["A", "B", "C", "D", "E"].map((letter, index) => (
                    <div
                      key={letter}
                      className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-muted/50 cursor-pointer"
                    >
                      <RadioGroupItem value={letter} id={letter} />
                      <Label htmlFor={letter} className="flex-1 cursor-pointer">
                        <span className="font-medium mr-2">{letter})</span>
                        {currentQuestion.options?.[index]}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {currentQuestion.type === "audio" && (
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-6 text-center">
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center ${
                          isRecording ? "bg-destructive animate-pulse" : "bg-primary"
                        }`}
                      >
                        <Mic className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-left">
                        <p className="text-2xl font-bold">
                          {Math.floor(recordingTime / 60)}:
                          {(recordingTime % 60).toString().padStart(2, "0")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Mínimo: {Math.floor(minDuration / 60)}:
                          {(minDuration % 60).toString().padStart(2, "0")}
                        </p>
                      </div>
                    </div>

                    {!isAudioValid && recordingTime > 0 && (
                      <div className="flex items-center gap-2 justify-center text-sm text-destructive mb-4">
                        <AlertCircle className="w-4 h-4" />
                        <span>Continue gravando para atingir o tempo mínimo</span>
                      </div>
                    )}

                    {isAudioValid && (
                      <div className="flex items-center gap-2 justify-center text-sm text-success mb-4">
                        <AlertCircle className="w-4 h-4" />
                        <span>Tempo mínimo atingido! Você pode parar a gravação.</span>
                      </div>
                    )}

                    <div className="flex gap-3 justify-center">
                      {!isRecording ? (
                        <Button onClick={startRecording} className="gap-2">
                          <Mic className="w-4 h-4" />
                          Iniciar Gravação
                        </Button>
                      ) : (
                        <Button
                          onClick={stopRecording}
                          variant="destructive"
                          disabled={!isAudioValid}
                          className="gap-2"
                        >
                          Parar Gravação
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </Card>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
              >
                Anterior
              </Button>
              {currentQuestionIndex === exam.questions.length - 1 ? (
                <Button onClick={handleSubmit}>Finalizar Prova</Button>
              ) : (
                <Button onClick={handleNext}>Próxima</Button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-4 shadow-medium">
              <h3 className="font-semibold mb-3 text-card-foreground">Sua Câmera</h3>
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Mantenha sua câmera ligada durante toda a prova
              </p>
            </Card>

            <Card className="p-4 shadow-soft">
              <h3 className="font-semibold mb-3 text-card-foreground">Navegação</h3>
              <div className="grid grid-cols-5 gap-2">
                {exam.questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`aspect-square rounded-lg text-sm font-medium transition-colors ${
                      index === currentQuestionIndex
                        ? "bg-primary text-primary-foreground"
                        : answers[exam.questions[index].id]
                        ? "bg-success/20 text-success hover:bg-success/30"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TakeExam;
