import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { ShoppingCart, Sparkles, Search } from "lucide-react";
import { motion } from "motion/react";

const stores = [
  { name: "Amazon.com.br", icon: "🛒", color: "from-orange-400 to-orange-600" },
  { name: "Magazine Luiza", icon: "🏪", color: "from-blue-400 to-blue-600" },
  { name: "Mercado Livre", icon: "💛", color: "from-yellow-400 to-yellow-600" },
];

export function LoadingPage() {
  const [currentStore, setCurrentStore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Animar entre as lojas
    const storeInterval = setInterval(() => {
      setCurrentStore((prev) => (prev + 1) % stores.length);
    }, 600);

    // Redirecionar para resultados após 2.5 segundos
    const redirectTimer = setTimeout(() => {
      navigate("/results");
    }, 2500);

    return () => {
      clearInterval(storeInterval);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  const searchParams = JSON.parse(localStorage.getItem("smartbuy_search") || "{}");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="text-center">
        {/* Logo Animado */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-6 shadow-2xl"
        >
          <ShoppingCart className="w-10 h-10 text-white" />
        </motion.div>

        {/* Título */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl mb-2 text-gray-900 flex items-center justify-center gap-2"
        >
          SmartBuy AI
          <Sparkles className="w-6 h-6 text-yellow-500" />
        </motion.h1>

        {/* Mensagem de busca */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-8"
        >
          <p className="text-lg text-gray-700 mb-2 flex items-center justify-center gap-2">
            <Search className="w-5 h-5" />
            Buscando: <span className="font-semibold">{searchParams.produto}</span>
          </p>
          {searchParams.marca && (
            <p className="text-sm text-gray-600">
              Marca: <span className="font-medium">{searchParams.marca}</span>
            </p>
          )}
          {searchParams.precoMaximo && (
            <p className="text-sm text-gray-600">
              Preço máximo: <span className="font-medium">R$ {searchParams.precoMaximo.toLocaleString("pt-BR")}</span>
            </p>
          )}
        </motion.div>

        {/* Lojas sendo pesquisadas */}
        <div className="space-y-4 mb-8">
          {stores.map((store, index) => (
            <motion.div
              key={store.name}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
              className={`flex items-center justify-between p-4 rounded-xl ${
                currentStore === index
                  ? "bg-white shadow-lg scale-105"
                  : "bg-white/50 shadow"
              } transition-all duration-300`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${store.color} rounded-lg flex items-center justify-center text-xl shadow-md`}>
                  {store.icon}
                </div>
                <span className="font-medium text-gray-800">{store.name}</span>
              </div>

              {/* Spinner ou Check */}
              {currentStore === index ? (
                <div className="w-6 h-6 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
              ) : currentStore > index ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                  ✓
                </div>
              ) : (
                <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Barra de progresso */}
        <div className="max-w-md mx-auto">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "linear" }}
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Comparando preços e condições...
          </p>
        </div>
      </div>
    </div>
  );
}
