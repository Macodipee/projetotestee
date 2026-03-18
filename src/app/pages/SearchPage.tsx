import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { toast } from "sonner";
import { Search, ShoppingCart, LogOut, Sparkles, Tag, DollarSign } from "lucide-react";
import { motion } from "motion/react";

export function SearchPage() {
  const [produto, setProduto] = useState("");
  const [marca, setMarca] = useState("");
  const [precoMaximo, setPrecoMaximo] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("smartbuy_user");
    toast.success("Logout realizado com sucesso");
    navigate("/login");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Validação
    if (!produto.trim()) {
      toast.error("Por favor, digite o nome do produto");
      return;
    }

    if (precoMaximo && isNaN(Number(precoMaximo))) {
      toast.error("Preço máximo deve ser um número válido");
      return;
    }

    if (precoMaximo && Number(precoMaximo) <= 0) {
      toast.error("Preço máximo deve ser maior que zero");
      return;
    }

    setLoading(true);

    // Salvar critérios de busca
    const searchParams = {
      produto,
      marca: marca || null,
      precoMaximo: precoMaximo ? Number(precoMaximo) : null,
    };

    localStorage.setItem("smartbuy_search", JSON.stringify(searchParams));

    // Simular tempo de busca e redirecionar para loading
    setTimeout(() => {
      setLoading(false);
      navigate("/loading");
    }, 800);
  };

  const user = JSON.parse(localStorage.getItem("smartbuy_user") || "{}");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-200 rounded-full opacity-20 blur-3xl" />
      </div>

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-lg relative z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl flex items-center gap-2">
                SmartBuy AI
                <Sparkles className="w-4 h-4 text-yellow-500" />
              </h1>
              <p className="text-xs text-gray-600">Busca Inteligente</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-4"
          >
            <span className="text-sm text-gray-600">
              Olá, <span className="font-medium">{user.username}</span>
            </span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </Button>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12 relative z-10">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl mb-3 text-gray-900">
            O que você está procurando?
          </h2>
          <p className="text-lg text-gray-600">
            Busque em Amazon, Magazine Luiza e Mercado Livre simultaneamente
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-2xl border-0 backdrop-blur-sm bg-white/95">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Search className="w-5 h-5 text-white" />
                </div>
                Nova Busca
              </CardTitle>
              <CardDescription className="text-base">
                Preencha os campos abaixo para encontrar os melhores preços
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-6">
                {/* Produto - Obrigatório */}
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-2"
                >
                  <Label htmlFor="produto" className="flex items-center gap-2 text-base">
                    <Search className="w-4 h-4" />
                    Produto <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="produto"
                    type="text"
                    placeholder="Ex: Geladeira Brastemp, Notebook Dell, Smart TV..."
                    value={produto}
                    onChange={(e) => setProduto(e.target.value)}
                    disabled={loading}
                    className="h-12 text-base shadow-sm"
                    required
                  />
                  <p className="text-xs text-gray-500">Campo obrigatório</p>
                </motion.div>

                {/* Marca - Opcional */}
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-2"
                >
                  <Label htmlFor="marca" className="flex items-center gap-2 text-base">
                    <Tag className="w-4 h-4" />
                    Marca (opcional)
                  </Label>
                  <Input
                    id="marca"
                    type="text"
                    placeholder="Ex: Samsung, LG, Brastemp..."
                    value={marca}
                    onChange={(e) => setMarca(e.target.value)}
                    disabled={loading}
                    className="h-12 text-base shadow-sm"
                  />
                  <p className="text-xs text-gray-500">Filtrar por marca específica</p>
                </motion.div>

                {/* Preço Máximo - Opcional */}
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="space-y-2"
                >
                  <Label htmlFor="precoMaximo" className="flex items-center gap-2 text-base">
                    <DollarSign className="w-4 h-4" />
                    Preço Máximo (opcional)
                  </Label>
                  <Input
                    id="precoMaximo"
                    type="number"
                    placeholder="Ex: 4500"
                    value={precoMaximo}
                    onChange={(e) => setPrecoMaximo(e.target.value)}
                    disabled={loading}
                    className="h-12 text-base shadow-sm"
                    min="0"
                    step="0.01"
                  />
                  <p className="text-xs text-gray-500">Valor em reais (R$)</p>
                </motion.div>

                {/* Botão de Busca */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-base gap-2 shadow-lg hover:shadow-xl transition-all"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Preparando busca...
                      </>
                    ) : (
                      <>
                        <Search className="w-5 h-5" />
                        Buscar Agora
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Lojas Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Card className="border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg">
                  🛒
                </div>
                <p className="font-medium text-orange-900">Amazon.com.br</p>
                <p className="text-xs text-orange-700 mt-1">Produtos importados e nacionais</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0 }}
          >
            <Card className="border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg">
                  🏪
                </div>
                <p className="font-medium text-blue-900">Magazine Luiza</p>
                <p className="text-xs text-blue-700 mt-1">Grandes ofertas e variedade</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            <Card className="border-yellow-300 bg-gradient-to-br from-yellow-50 to-yellow-100 hover:shadow-xl transition-shadow">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg">
                  💛
                </div>
                <p className="font-medium text-yellow-900">Mercado Livre</p>
                <p className="text-xs text-yellow-700 mt-1">Marketplace com melhores preços</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}