import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { toast } from "sonner";
import { ShoppingCart, Sparkles, Lock, User } from "lucide-react";
import { motion } from "motion/react";

const API_BASE_URL = "http://localhost:8080";

export function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const createAccount = async (payload: { username: string; password: string }) => {
    const res = await fetch(`${API_BASE_URL}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      if (res.status === 409) {
        throw new Error("Usuário já existe");
      }
      const text = await res.text().catch(() => "");
      throw new Error(text || `Erro ao criar conta (${res.status})`);
    }

    return (await res.json()) as { id: number; username: string; password: string };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validações
    if (!username || !password) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      toast.error("As senhas não coincidem");
      return;
    }

    if (password.length < 6) {
      toast.error("A senha deve ter no mínimo 6 caracteres");
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        // Mantido simples por enquanto (localStorage), como estava antes
        const users = JSON.parse(localStorage.getItem("smartbuy_users") || "{}");
        if (users[username] && users[username] === password) {
          localStorage.setItem("smartbuy_user", JSON.stringify({ username }));
          toast.success("Login realizado com sucesso!");
          navigate("/search");
        } else {
          toast.error("Usuário ou senha inválidos");
        }
      } else {
        // Cadastro agora salva no backend (H2) em texto puro
        await createAccount({ username, password });
        localStorage.setItem("smartbuy_user", JSON.stringify({ username }));
        toast.success("Cadastro realizado com sucesso!");
        navigate("/search");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erro ao processar";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-200 rounded-full opacity-20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo e Header */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-2xl"
          >
            <ShoppingCart className="w-10 h-10 text-white" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-4xl mb-2 text-gray-900 flex items-center justify-center gap-2"
          >
            SmartBuy AI
            <Sparkles className="w-6 h-6 text-yellow-500" />
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-gray-600"
          >
            Busca inteligente em 3 lojas simultâneas
          </motion.p>
        </motion.div>

        {/* Card de Login/Cadastro */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card className="shadow-2xl border-0 backdrop-blur-sm bg-white/95">
            <CardHeader>
              <CardTitle className="text-2xl">
                {isLogin ? "Entrar" : "Criar Conta"}
              </CardTitle>
              <CardDescription>
                {isLogin 
                  ? "Entre com suas credenciais para acessar" 
                  : "Preencha os dados para criar sua conta"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Usuário
                  </Label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="Digite seu usuário"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Senha
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="h-11"
                  />
                  <p className="text-xs text-gray-500">Mínimo 6 caracteres</p>
                </div>

                {!isLogin && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Confirmar Senha
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirme sua senha"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={loading}
                      className="h-11"
                    />
                  </motion.div>
                )}

                <Button 
                  type="submit" 
                  className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processando...
                    </div>
                  ) : (
                    isLogin ? "Entrar" : "Criar Conta"
                  )}
                </Button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setConfirmPassword("");
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                    disabled={loading}
                  >
                    {isLogin 
                      ? "Não tem conta? Cadastre-se" 
                      : "Já tem conta? Faça login"}
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">
              <span className="text-xs text-gray-600">Buscamos em:</span>
              <span className="text-xs">🛒</span>
              <span className="text-xs">🏪</span>
              <span className="text-xs">💛</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}