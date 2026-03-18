import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ProductCard } from "../components/ProductCard";
import { searchMockProducts } from "../data/mockProducts";
import { ShoppingCart, ArrowLeft, LogOut, Search, Sparkles, Filter, Package } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";

interface SearchParams {
  produto: string;
  marca: string | null;
  precoMaximo: number | null;
}

export function ResultsPage() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const [results, setResults] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Recuperar parâmetros de busca
    const savedSearch = localStorage.getItem("smartbuy_search");
    
    if (!savedSearch) {
      toast.error("Nenhuma busca foi realizada");
      navigate("/search");
      return;
    }

    const params: SearchParams = JSON.parse(savedSearch);
    setSearchParams(params);

    // Executar busca mockada
    const searchResults = searchMockProducts(
      params.produto,
      params.marca,
      params.precoMaximo
    );

    setResults(searchResults);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("smartbuy_user");
    toast.success("Logout realizado com sucesso");
    navigate("/login");
  };

  const handleNewSearch = () => {
    navigate("/search");
  };

  const user = JSON.parse(localStorage.getItem("smartbuy_user") || "{}");

  const getTotalResults = () => {
    if (!results) return 0;
    return (
      results.amazon.length +
      results.magazineluiza.length +
      results.mercadolivre.length
    );
  };

  if (!searchParams || !results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando resultados...</p>
        </div>
      </div>
    );
  }

  const totalResults = getTotalResults();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-lg sticky top-0 z-10 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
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
                <p className="text-xs text-gray-600">Resultados da Busca</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex items-center gap-4"
            >
              <span className="text-sm text-gray-600 hidden md:inline">
                Olá, <span className="font-medium">{user.username}</span>
              </span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Sair</span>
              </Button>
            </motion.div>
          </div>

          {/* Search Info */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center gap-2 text-sm bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg"
          >
            <Badge variant="default" className="gap-1 bg-blue-600">
              <Search className="w-3 h-3" />
              {searchParams.produto}
            </Badge>
            {searchParams.marca && (
              <Badge variant="secondary" className="gap-1">
                <Filter className="w-3 h-3" />
                Marca: {searchParams.marca}
              </Badge>
            )}
            {searchParams.precoMaximo && (
              <Badge variant="secondary" className="gap-1">
                <Filter className="w-3 h-3" />
                Até R$ {searchParams.precoMaximo.toLocaleString("pt-BR")}
              </Badge>
            )}
            <div className="ml-auto flex items-center gap-2">
              <Package className="w-4 h-4 text-gray-500" />
              <span className="font-medium text-gray-700">
                {totalResults} {totalResults === 1 ? "resultado" : "resultados"}
              </span>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Action Buttons */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 flex gap-3"
        >
          <Button 
            variant="outline" 
            onClick={handleNewSearch}
            className="gap-2 shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Nova Busca
          </Button>
        </motion.div>

        {totalResults === 0 ? (
          // Sem Resultados
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="text-center py-12 shadow-lg">
              <CardContent>
                <div className="text-6xl mb-4">😞</div>
                <h3 className="text-xl mb-2">Nenhum produto encontrado</h3>
                <p className="text-gray-600 mb-6">
                  Tente ajustar seus filtros ou fazer uma nova busca
                </p>
                <Button onClick={handleNewSearch} className="gap-2 bg-blue-600 hover:bg-blue-700">
                  <Search className="w-4 h-4" />
                  Fazer Nova Busca
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          // Resultados por Loja
          <div className="space-y-8">
            {/* Amazon */}
            {results.amazon.length > 0 && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <Card className="border-orange-300 bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl">
                  <CardHeader className="bg-white/80 backdrop-blur-sm">
                    <CardTitle className="flex items-center gap-2 text-orange-900">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                        🛒
                      </div>
                      Amazon.com.br
                      <Badge className="ml-auto bg-orange-600 text-white shadow-md">
                        {results.amazon.length} {results.amazon.length === 1 ? "item" : "itens"}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 pt-6">
                    {results.amazon.map((product: any, index: number) => (
                      <motion.div
                        key={`amazon-${index}`}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <ProductCard {...product} />
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Magazine Luiza */}
            {results.magazineluiza.length > 0 && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <Card className="border-blue-300 bg-gradient-to-br from-blue-50 to-blue-100 shadow-xl">
                  <CardHeader className="bg-white/80 backdrop-blur-sm">
                    <CardTitle className="flex items-center gap-2 text-blue-900">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                        🏪
                      </div>
                      Magazine Luiza
                      <Badge className="ml-auto bg-blue-600 text-white shadow-md">
                        {results.magazineluiza.length} {results.magazineluiza.length === 1 ? "item" : "itens"}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 pt-6">
                    {results.magazineluiza.map((product: any, index: number) => (
                      <motion.div
                        key={`magalu-${index}`}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                      >
                        <ProductCard {...product} />
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Mercado Livre */}
            {results.mercadolivre.length > 0 && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <Card className="border-yellow-300 bg-gradient-to-br from-yellow-50 to-yellow-100 shadow-xl">
                  <CardHeader className="bg-white/80 backdrop-blur-sm">
                    <CardTitle className="flex items-center gap-2 text-yellow-900">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center text-white shadow-lg">
                        💛
                      </div>
                      Mercado Livre
                      <Badge className="ml-auto bg-yellow-600 text-white shadow-md">
                        {results.mercadolivre.length} {results.mercadolivre.length === 1 ? "item" : "itens"}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 pt-6">
                    {results.mercadolivre.map((product: any, index: number) => (
                      <motion.div
                        key={`ml-${index}`}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                      >
                        <ProductCard {...product} />
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        )}

        {/* Footer Info */}
        {totalResults > 0 && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              <p className="text-sm text-gray-700">
                Exibindo até 5 produtos por loja • Total de {totalResults} resultados
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}