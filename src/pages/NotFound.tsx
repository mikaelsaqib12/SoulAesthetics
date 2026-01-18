import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-9xl font-bold text-white drop-shadow-lg">
          404
        </h1>
        <h2 className="text-3xl font-semibold text-white/90">
          Page Not Found
        </h2>
        <p className="text-lg text-white/70 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button 
          size="lg" 
          onClick={() => navigate("/")}
          className="bg-background text-primary hover:bg-background/90"
        >
          Go Back Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
