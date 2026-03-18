// Mock de produtos para diferentes buscas
export const mockProductsDatabase = {
  "geladeira": [
    // Amazon
    {
      loja: "amazon" as const,
      nome: "Geladeira Brastemp Frost Free Duplex 375L Branca",
      preco: 3199.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/geladeira-brastemp",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Geladeira Electrolux Frost Free Duplex 380L Inox",
      preco: 2899.90,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/geladeira-electrolux",
      rating: 4.3,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Geladeira Samsung French Door 536L Black Inox",
      preco: 5799.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/geladeira-samsung",
      rating: 4.7,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Geladeira Consul Frost Free Duplex 340L Branca",
      preco: 2599.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/geladeira-consul",
      rating: 4.2,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Geladeira LG Inverter Linear 437L Inox",
      preco: 4299.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/geladeira-lg",
      rating: 4.6,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },

    // Magazine Luiza
    {
      loja: "magazineluiza" as const,
      nome: "Geladeira Brastemp Frost Free Inverse 443L Inox",
      preco: 3499.00,
      condicaoPagamento: "em até 10x de R$ 349,90",
      link: "https://www.magazineluiza.com.br/geladeira-brastemp",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Geladeira Electrolux Top Freezer 370L Branca",
      preco: 2799.00,
      condicaoPagamento: "em até 10x de R$ 279,90",
      link: "https://www.magazineluiza.com.br/geladeira-electrolux",
      rating: 4.1,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Geladeira Consul Bem Estar Frost Free 405L",
      preco: 3199.99,
      condicaoPagamento: "em até 12x de R$ 266,66",
      link: "https://www.magazineluiza.com.br/geladeira-consul",
      rating: 4.3,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Geladeira Panasonic Frost Free 387L Inox",
      preco: 3899.00,
      condicaoPagamento: "em até 10x de R$ 389,90",
      link: "https://www.magazineluiza.com.br/geladeira-panasonic",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Geladeira Brastemp Side by Side 540L Inox BRO80AE",
      preco: 5999.00,
      condicaoPagamento: "em até 12x de R$ 499,92",
      link: "https://www.magazineluiza.com.br/geladeira-brastemp-side",
      rating: 4.8,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },

    // Mercado Livre
    {
      loja: "mercadolivre" as const,
      nome: "Geladeira Brastemp Frost Free 375L BRM45HB Branca",
      preco: 3099.00,
      condicaoPagamento: "12x de R$ 258,25 sem juros",
      link: "https://www.mercadolivre.com.br/geladeira-brastemp",
      rating: 4.6,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Geladeira Electrolux Duplex 380L DF42X Inox",
      preco: 2749.90,
      condicaoPagamento: "10x de R$ 274,99 sem juros",
      link: "https://www.mercadolivre.com.br/geladeira-electrolux",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Geladeira Samsung Inverter 384L RT38 Inox Look",
      preco: 3299.00,
      condicaoPagamento: "12x de R$ 274,92 sem juros",
      link: "https://www.mercadolivre.com.br/geladeira-samsung",
      rating: 4.7,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Geladeira LG Frost Free 410L GC-B419BLQL Inox",
      preco: 3999.00,
      condicaoPagamento: "12x de R$ 333,25 sem juros",
      link: "https://www.mercadolivre.com.br/geladeira-lg",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Geladeira Consul Frost Free 340L CRM39AB Branca",
      preco: 2499.00,
      condicaoPagamento: "10x de R$ 249,90 sem juros",
      link: "https://www.mercadolivre.com.br/geladeira-consul",
      rating: 4.2,
      imagem: "https://images.unsplash.com/photo-1571175351734-1f0be2e9f5b8?w=200&h=200&fit=crop",
    },
  ],

  "notebook": [
    // Amazon
    {
      loja: "amazon" as const,
      nome: "Notebook Dell Inspiron 15 i5 8GB 256GB SSD",
      preco: 3499.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/notebook-dell",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Notebook Lenovo IdeaPad 3i i7 8GB 512GB SSD",
      preco: 4299.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/notebook-lenovo",
      rating: 4.6,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Notebook Acer Aspire 5 Ryzen 5 8GB 256GB SSD",
      preco: 2999.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/notebook-acer",
      rating: 4.3,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Notebook Samsung Book Core i5 8GB 1TB HDD",
      preco: 2799.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/notebook-samsung",
      rating: 4.2,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Notebook Asus VivoBook 15 i7 12GB 512GB SSD",
      preco: 4799.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/notebook-asus",
      rating: 4.7,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },

    // Magazine Luiza
    {
      loja: "magazineluiza" as const,
      nome: "Notebook Lenovo Ultrafino i5 8GB 256GB SSD",
      preco: 3299.00,
      condicaoPagamento: "em até 10x de R$ 329,90",
      link: "https://www.magazineluiza.com.br/notebook-lenovo",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Notebook Dell Vostro 15 i7 16GB 512GB SSD",
      preco: 5199.00,
      condicaoPagamento: "em até 12x de R$ 433,25",
      link: "https://www.magazineluiza.com.br/notebook-dell",
      rating: 4.8,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Notebook Positivo Motion i3 4GB 128GB SSD",
      preco: 1999.00,
      condicaoPagamento: "em até 10x de R$ 199,90",
      link: "https://www.magazineluiza.com.br/notebook-positivo",
      rating: 3.9,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Notebook Acer Nitro 5 Gamer i5 GTX 1650 8GB",
      preco: 4999.00,
      condicaoPagamento: "em até 12x de R$ 416,58",
      link: "https://www.magazineluiza.com.br/notebook-acer-gamer",
      rating: 4.6,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Notebook Samsung Book i5 8GB 256GB Windows 11",
      preco: 3099.00,
      condicaoPagamento: "em até 10x de R$ 309,90",
      link: "https://www.magazineluiza.com.br/notebook-samsung",
      rating: 4.3,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },

    // Mercado Livre
    {
      loja: "mercadolivre" as const,
      nome: "Notebook Dell Inspiron 15 3000 i5 8GB 256GB",
      preco: 3399.00,
      condicaoPagamento: "12x de R$ 283,25 sem juros",
      link: "https://www.mercadolivre.com.br/notebook-dell",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Notebook Lenovo IdeaPad Gaming i7 GTX 1650 16GB",
      preco: 5499.00,
      condicaoPagamento: "12x de R$ 458,25 sem juros",
      link: "https://www.mercadolivre.com.br/notebook-lenovo-gaming",
      rating: 4.7,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Notebook Asus X515 i3 4GB 128GB SSD Cinza",
      preco: 2299.00,
      condicaoPagamento: "10x de R$ 229,90 sem juros",
      link: "https://www.mercadolivre.com.br/notebook-asus",
      rating: 4.1,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Notebook Acer Aspire 5 Ryzen 7 8GB 512GB SSD",
      preco: 3899.00,
      condicaoPagamento: "12x de R$ 324,92 sem juros",
      link: "https://www.mercadolivre.com.br/notebook-acer",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Notebook HP Pavilion i5 8GB 256GB SSD 15.6",
      preco: 3599.00,
      condicaoPagamento: "12x de R$ 299,92 sem juros",
      link: "https://www.mercadolivre.com.br/notebook-hp",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
    },
  ],

  "tv": [
    // Amazon
    {
      loja: "amazon" as const,
      nome: "Smart TV Samsung 50\" 4K UHD Crystal",
      preco: 2299.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/tv-samsung",
      rating: 4.6,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Smart TV LG 55\" 4K NanoCell ThinQ AI",
      preco: 3199.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/tv-lg",
      rating: 4.7,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Smart TV TCL 43\" Full HD LED Android",
      preco: 1599.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/tv-tcl",
      rating: 4.3,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Smart TV Sony 65\" 4K OLED XR Google TV",
      preco: 7999.00,
      condicaoPagamento: "em até 12x sem juros",
      link: "https://www.amazon.com.br/tv-sony",
      rating: 4.9,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "amazon" as const,
      nome: "Smart TV Philips 50\" 4K UHD HDR10+",
      preco: 2099.00,
      condicaoPagamento: "em até 10x sem juros",
      link: "https://www.amazon.com.br/tv-philips",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },

    // Magazine Luiza
    {
      loja: "magazineluiza" as const,
      nome: "Smart TV Samsung 55\" QLED 4K Tizen",
      preco: 3499.00,
      condicaoPagamento: "em até 10x de R$ 349,90",
      link: "https://www.magazineluiza.com.br/tv-samsung",
      rating: 4.8,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Smart TV LG 43\" Full HD WebOS Magic Remote",
      preco: 1799.00,
      condicaoPagamento: "em até 10x de R$ 179,90",
      link: "https://www.magazineluiza.com.br/tv-lg",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Smart TV Philco 32\" HD Android TV",
      preco: 999.00,
      condicaoPagamento: "em até 10x de R$ 99,90",
      link: "https://www.magazineluiza.com.br/tv-philco",
      rating: 4.0,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Smart TV AOC 50\" 4K Roku TV HDR",
      preco: 1999.00,
      condicaoPagamento: "em até 10x de R$ 199,90",
      link: "https://www.magazineluiza.com.br/tv-aoc",
      rating: 4.3,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "magazineluiza" as const,
      nome: "Smart TV Panasonic 55\" 4K LED Android",
      preco: 2799.00,
      condicaoPagamento: "em até 10x de R$ 279,90",
      link: "https://www.magazineluiza.com.br/tv-panasonic",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },

    // Mercado Livre
    {
      loja: "mercadolivre" as const,
      nome: "Smart TV Samsung Crystal 50\" 4K UHD 2024",
      preco: 2199.00,
      condicaoPagamento: "12x de R$ 183,25 sem juros",
      link: "https://www.mercadolivre.com.br/tv-samsung",
      rating: 4.7,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Smart TV LG 65\" NanoCell 4K ThinQ AI 2024",
      preco: 4299.00,
      condicaoPagamento: "12x de R$ 358,25 sem juros",
      link: "https://www.mercadolivre.com.br/tv-lg",
      rating: 4.8,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Smart TV TCL 55\" QLED 4K Android TV",
      preco: 2699.00,
      condicaoPagamento: "10x de R$ 269,90 sem juros",
      link: "https://www.mercadolivre.com.br/tv-tcl",
      rating: 4.5,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Smart TV Xiaomi 43\" Full HD Google TV",
      preco: 1499.00,
      condicaoPagamento: "10x de R$ 149,90 sem juros",
      link: "https://www.mercadolivre.com.br/tv-xiaomi",
      rating: 4.4,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
    {
      loja: "mercadolivre" as const,
      nome: "Smart TV Philips 58\" 4K UHD Ambilight",
      preco: 2899.00,
      condicaoPagamento: "12x de R$ 241,58 sem juros",
      link: "https://www.mercadolivre.com.br/tv-philips",
      rating: 4.6,
      imagem: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200&h=200&fit=crop",
    },
  ],
};

// Função para buscar produtos mockados
export function searchMockProducts(
  produto: string,
  marca: string | null,
  precoMaximo: number | null
) {
  const searchKey = produto.toLowerCase();
  
  // Encontrar produtos baseado em palavras-chave
  let products = [];
  
  if (searchKey.includes("geladeira")) {
    products = mockProductsDatabase.geladeira;
  } else if (searchKey.includes("notebook") || searchKey.includes("laptop")) {
    products = mockProductsDatabase.notebook;
  } else if (searchKey.includes("tv") || searchKey.includes("televisão") || searchKey.includes("televisao")) {
    products = mockProductsDatabase.tv;
  } else {
    // Busca genérica - usar produtos de geladeira como fallback
    products = mockProductsDatabase.geladeira;
  }

  // Aplicar filtro de marca se fornecido
  if (marca) {
    const marcaLower = marca.toLowerCase();
    products = products.filter((p) => 
      p.nome.toLowerCase().includes(marcaLower)
    );
  }

  // Aplicar filtro de preço máximo se fornecido
  if (precoMaximo !== null && precoMaximo > 0) {
    products = products.filter((p) => p.preco <= precoMaximo);
  }

  // Agrupar por loja e limitar a 5 itens por loja
  const groupedByStore = {
    amazon: products.filter((p) => p.loja === "amazon").slice(0, 5),
    magazineluiza: products.filter((p) => p.loja === "magazineluiza").slice(0, 5),
    mercadolivre: products.filter((p) => p.loja === "mercadolivre").slice(0, 5),
  };

  return groupedByStore;
}
