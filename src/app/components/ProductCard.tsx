import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink, Star, TrendingDown } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  nome: string;
  preco: number;
  condicaoPagamento: string;
  link: string;
  loja: "amazon" | "magazineluiza" | "mercadolivre";
  rating?: number;
  imagem?: string;
}

const storeColors = {
  amazon: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    badge: "bg-orange-600",
    text: "text-orange-900",
  },
  magazineluiza: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    badge: "bg-blue-600",
    text: "text-blue-900",
  },
  mercadolivre: {
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    badge: "bg-yellow-600",
    text: "text-yellow-900",
  },
};

const storeNames = {
  amazon: "Amazon",
  magazineluiza: "Magazine Luiza",
  mercadolivre: "Mercado Livre",
};

export function ProductCard({ 
  nome, 
  preco, 
  condicaoPagamento, 
  link, 
  loja,
  rating,
  imagem 
}: ProductCardProps) {
  const colors = storeColors[loja];

  const handleClick = () => {
    // Simular redirecionamento
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        className={`${colors.border} ${colors.bg} hover:shadow-xl transition-all duration-300 cursor-pointer h-full`}
        onClick={handleClick}
      >
        <CardContent className="p-4">
          {/* Imagem do produto */}
          {imagem && (
            <div className="w-full h-32 mb-3 bg-white rounded-lg overflow-hidden shadow-sm">
              <img 
                src={imagem} 
                alt={nome}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          )}

          {/* Badge da loja */}
          <Badge className={`${colors.badge} text-white text-xs mb-2 shadow-sm`}>
            {storeNames[loja]}
          </Badge>

          {/* Nome do produto */}
          <h3 className={`text-sm mb-2 line-clamp-2 ${colors.text} hover:underline min-h-[2.5rem]`}>
            {nome}
          </h3>

          {/* Rating */}
          {rating && (
            <div className="flex items-center gap-1 mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(rating) 
                        ? "fill-yellow-400 text-yellow-400" 
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-600 ml-1">{rating.toFixed(1)}</span>
            </div>
          )}

          {/* Preço com destaque */}
          <div className="mb-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-baseline gap-1 mb-1">
              <span className="text-xs text-gray-600">R$</span>
              <span className="text-2xl text-gray-900">
                {Math.floor(preco).toLocaleString("pt-BR")}
              </span>
              <span className="text-sm text-gray-600">
                ,{(preco % 1).toFixed(2).split('.')[1]}
              </span>
            </div>
            <p className="text-xs text-gray-600 flex items-center gap-1">
              <TrendingDown className="w-3 h-3 text-green-600" />
              {condicaoPagamento}
            </p>
          </div>

          {/* Botão de ação */}
          <button
            onClick={handleClick}
            className="w-full py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm hover:shadow-md"
          >
            Ver Produto
            <ExternalLink className="w-3 h-3" />
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}