import Navbar from "@/components/Navbar";
import ChatInterface from "@/components/ChatInterface";
import { useAuth } from "@/lib/auth-context";
import { Navigate } from "react-router-dom";

export default function ChatPage() {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <ChatInterface />
    </div>
  );
}
