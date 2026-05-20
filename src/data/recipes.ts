import { CookingBoxRecipe } from '../types';

export const IMPERIAL_RECIPES: CookingBoxRecipe[] = [
  {
    name: "Caixa de Culinária de Aprendiz",
    boxLevel: "Aprendiz",
    basePrice: 130000,
    requiredQtyPerBox: 18,
    difficulty: "Fácil",
    xpValue: "Baixo",
    veteranReview: "A porta de entrada do mercado imperial. Perfeita para queimar grãos parados de nós de Velia. Cozinhar Vinagre em massa também gera subprodutos excelentes para trocar por Contribuição, Leite ou Prata.",
    mainRecipe: {
      dishName: "Vinagre",
      ingredients: [
        { name: "Grãos (Trigo, Cevada, Batata, Batata-Doce ou Milho)", qty: 1, type: "Grão" },
        { name: "Frutas (Maçã, Uva, Morango ou Cereja)", qty: 1, type: "Fruta" },
        { name: "Açúcar", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
        { name: "Agente de Fermentação", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
      ]
    },
    nodeGuide: {
      "Grãos (Trigo, Cevada, Batata, Batata-Doce ou Milho)": "Nós de produção em Velia (Fazenda Bartali, Costa de Loggia, Fazenda Finto) e ao redor de Heidel (Ruínas da Fazenda Alejandro). Comum enviar trabalhadores.",
      "Frutas (Maçã, Uva, Morango ou Cereja)": "Comprados em Milão Belucci em Calpheon por 500 moedas cada (melhor custo-benefício para cozinhar em massa) ou no Nó de Uva na Fazenda Olvia.",
      "Açúcar": "Comprado diretamente com qualquer NPC Vendedor de Culinária nas cidades principais por 20 pratas.",
      "Agente de Fermentação": "Comprado diretamente com qualquer NPC Vendedor de Culinária nas cidades principais por 20 pratas."
    }
  },
  {
    name: "Caixa de Culinária de Aprendiz (Cerveja)",
    boxLevel: "Aprendiz",
    basePrice: 130000,
    requiredQtyPerBox: 15,
    difficulty: "Fácil",
    xpValue: "Baixo",
    veteranReview: "A tradicional Cerveja, usada no dia a dia para alimentar os trabalhadores da sua conta. Se você tem excesso de cerveja ou grãos, é um método prático e de custo quase nulo para garantir sua entrega diária básica.",
    mainRecipe: {
      dishName: "Cerveja",
      ingredients: [
        { name: "Grãos (Trigo, Cevada, Batata, Batata-Doce ou Milho)", qty: 5, type: "Grão" },
        { name: "Água Mineral", qty: 6, type: "Vendedor de Culinária", isNpcItem: true },
        { name: "Açúcar", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
        { name: "Agente de Fermentação", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
      ]
    },
    nodeGuide: {
      "Grãos (Trigo, Cevada, Batata, Batata-Doce ou Milho)": "Trabalhadores nos nós de batata e trigo ao redor de Velia e Heidel são a fonte primária inesgotável para esta receita.",
      "Água Mineral": "NPC Vendedor de Culinária por 30 pratas.",
      "Açúcar": "NPC Vendedor de Culinária por 20 pratas.",
      "Agente de Fermentação": "NPC Vendedor de Culinária por 20 pratas."
    }
  },
  {
    name: "Caixa de Culinária de Proficiente",
    boxLevel: "Proficiente",
    basePrice: 200000,
    requiredQtyPerBox: 18,
    difficulty: "Fácil",
    xpValue: "Médio",
    veteranReview: "Excelente alternativa se você possui nós ativos de Frango em Velia. A Carne de Ave Cozida no Vapor usa Vinagre (que você provavelmente faz no nível Aprendiz), criando uma sinergia fantástica e barata de produzir.",
    mainRecipe: {
      dishName: "Carne de Ave Cozida no Vapor",
      ingredients: [
        { name: "Carne de Ave (Frango ou Kuku)", qty: 5, type: "Nós / Coleta" },
        { name: "Água Mineral", qty: 6, type: "Vendedor de Culinária", isNpcItem: true },
        { name: "Vinagre", qty: 2, type: "Subreceita" },
        { name: "Sal", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
      ]
    },
    subRecipes: {
      "Vinagre": {
        name: "Vinagre",
        yield: 2.5,
        ingredients: [
          { name: "Grãos (Trigo, Cevada, Batata, Batata-Doce ou Milho)", qty: 1, type: "Grão" },
          { name: "Frutas (Maçã, Uva, Morango)", qty: 1, type: "Fruta" },
          { name: "Açúcar", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Agente de Fermentação", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      }
    },
    nodeGuide: {
      "Carne de Ave (Frango ou Kuku)": "Nós de Produção de Frango e Ovo na Fazenda Bartali e Fazenda Finto (ao lado de Velia). Envie trabalhadores para garantir suprimento infinito de carne de ave e ovos.",
      "Água Mineral": "NPC Vendedor de Culinária por 30 pratas.",
      "Vinagre": "Feito na cozinha residencial cozinhando grãos, frutas, fermento e açúcar na proporção 1:1:1:1.",
      "Sal": "NPC Vendedor de Culinária por 20 pratas."
    }
  },
  {
    name: "Caixa de Culinária de Profissional",
    boxLevel: "Profissional",
    basePrice: 300000,
    requiredQtyPerBox: 18,
    difficulty: "Médio",
    xpValue: "Médio",
    veteranReview: "A clássica receita de Chá de Leite. O seu único gargalo real é o Leite, que exige coleta manual ativa, jardinagem/cultivo ou ordenha. Tirando isso, os ingredientes periféricos são fáceis e dão boa Prata em níveis intermediários.",
    mainRecipe: {
      dishName: "Chá de Leite",
      ingredients: [
        { name: "Chá de Flor Perfumado", qty: 2, type: "Subreceita" },
        { name: "Leite", qty: 3, type: "Coleta / Ordenha" },
        { name: "Farinha (Grãos Moídos)", qty: 3, type: "Processamento (Moer)" },
        { name: "Mel de Abelha Silvestre", qty: 3, type: "Nós / Moagem" }
      ]
    },
    subRecipes: {
      "Chá de Flor Perfumado": {
        name: "Chá de Flor Perfumado",
        yield: 2.5,
        ingredients: [
          { name: "Flor (Rosa, Tulipa ou Girassol)", qty: 4, type: "Nós / Compra NPC" },
          { name: "Fruta (Maçã, Uva, Morango)", qty: 3, type: "Fruta" },
          { name: "Água Purificada", qty: 7, type: "Água Purificada" },
          { name: "Mel de Abelha Silvestre", qty: 2, type: "Nós" }
        ]
      }
    },
    nodeGuide: {
      "Chá de Flor Perfumado": "Cozinhado previamente usando Flores, Frutas, Água Purificada e Mel de Abelha Silvestre.",
      "Leite": "Ordenhar vacas manualmente na Fazenda Stonetail (Mediah), Fazenda Weyt (Leste de Velia) ou Fazenda de Falres (Calpheon). Alternativamente, trocando subprodutos de culinária (Delícia de Bruxa) por Leite.",
      "Farinha (Grãos Moídos)": "Produzida ao Processar (L) -> Moer qualquer grão colhido por seus trabalhadores.",
      "Mel de Abelha Silvestre": "Nó de produção nas Ruínas da Fazenda Alejandro (Heidel) ou colhendo colmeias com rifle de caça na floresta de Balenos."
    }
  },
  {
    name: "Caixa de Culinária de Artesão",
    boxLevel: "Artesão",
    basePrice: 400000,
    requiredQtyPerBox: 18,
    difficulty: "Médio",
    xpValue: "Alto",
    veteranReview: "O Bife de Carne é super prático porque consome carne comum (Ovelha, Porco, Lobo) e pimenta. O Vinho Alcoólico é barato no comerciante de culinária. Ótimo retorno se você gasta sua Energia coletando as ovelhas de Heidel.",
    mainRecipe: {
      dishName: "Bife de Carne",
      ingredients: [
        { name: "Carne de Mamífero (Ovelha, Porco, lobo, Boi ou Veado)", qty: 8, type: "Coleta Manual" },
        { name: "Vinho Alcoólico", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
        { name: "Pimenta", qty: 2, type: "Cultivo / Semente" },
        { name: "Sal", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
      ]
    },
    nodeGuide: {
      "Carne de Mamífero (Ovelha, Porco, lobo, Boi ou Veado)": "Coletar manualmente com Faca de Esfolar em ovelhas na Colina de Lynch (Heidel), porcos na Fazenda Finto/Costa de Loggia (Velia) ou lobos no Acampamento de Guarda Avançado.",
      "Vinho Alcoólico": "Comprado no NPC Vendedor de Culinária por 50 pratas.",
      "Pimenta": "Obtida plantando sementes de pimenta no seu próprio jardim (Cerca comprado com pontos de contribuição) ou comprada no Mercado Mundial.",
      "Sal": "Comprado no NPC Vendedor de Culinária por 20 pratas."
    }
  },
  {
    name: "Caixa de Culinária de Mestre",
    boxLevel: "Mestre",
    basePrice: 550000,
    requiredQtyPerBox: 15,
    difficulty: "Difícil",
    xpValue: "Alto",
    veteranReview: "Refeição de Calpheon é a queridinha dos cozinheiros focados em subir XP rápido antes de focar em Guru. Ela tem várias subreceitas encadeadas, exigindo boa organização de estoque, mas entrega lucros altíssimos.",
    mainRecipe: {
      dishName: "Refeição de Calpheon",
      ingredients: [
        { name: "Massa de Levedura de Leite", qty: 1, type: "Subreceita" },
        { name: "Queijo Gratinado", qty: 1, type: "Subreceita" },
        { name: "Peixe Frito", qty: 1, type: "Subreceita" },
        { name: "Salada de Fruta Fresca", qty: 1, type: "Subreceita" },
        { name: "Macarrão de Massa de Trigo", qty: 1, type: "Subreceita" }
      ]
    },
    subRecipes: {
      "Massa de Levedura de Leite": {
        name: "Massa de Levedura de Leite",
        yield: 2.5,
        ingredients: [
          { name: "Farinha (Moer Grãos)", qty: 2, type: "Farinha" },
          { name: "Leite", qty: 3, type: "Leite" },
          { name: "Fermento", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Sal", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Queijo Gratinado": {
        name: "Queijo Gratinado",
        yield: 2.5,
        ingredients: [
          { name: "Queijo (Leite Desidratado)", qty: 7, type: "Processo (Secar Leite)" },
          { name: "Massa de Levedura de Leite", qty: 3, type: "Subreceita" },
          { name: "Vegetal (Abóbora/Repolho)", qty: 3, type: "Vegetal" },
          { name: "Molho Vermelho", qty: 2, type: "Subreceita" }
        ]
      },
      "Molho Vermelho": {
        name: "Molho Vermelho",
        yield: 2.5,
        ingredients: [
          { name: "Carne de Mamífero", qty: 1, type: "Meat" },
          { name: "Água Mineral", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Açúcar", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Agente de Fermentação", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Peixe Frito": {
        name: "Peixe Frito",
        yield: 2.5,
        ingredients: [
          { name: "Peixe (Fresco ou Seco)", qty: 1, type: "Pesca" },
          { name: "Farinha (Moer Grãos)", qty: 4, type: "Farinha" },
          { name: "Óleo de Fritura", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Salada de Fruta Fresca": {
        name: "Salada de Fruta Fresca",
        yield: 2.5,
        ingredients: [
          { name: "Fruta (Uva/Morango/Maçã)", qty: 4, type: "Fruta" },
          { name: "Vinagre", qty: 2, type: "Subreceita" },
          { name: "Açúcar", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Óleo de Cozinha", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Vinagre": {
        name: "Vinagre",
        yield: 2.5,
        ingredients: [
          { name: "Grãos", qty: 1, type: "Grão" },
          { name: "Fruta", qty: 1, type: "Fruta" },
          { name: "Açúcar", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Agente de Fermentação", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Macarrão de Massa de Trigo": {
        name: "Macarrão de Massa de Trigo",
        yield: 2.5,
        ingredients: [
          { name: "Farinha de Trigo", qty: 4, type: "Farinha" },
          { name: "Cebola", qty: 2, type: "Cultivo" },
          { name: "Azeite de Oliva", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Molho Amargo", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      }
    },
    nodeGuide: {
      "Massa de Levedura de Leite": "Cozinhada usando Farinha e Leite obtidos de ordenha/mercado.",
      "Queijo Gratinado": "Feito cozinhando Queijo (Crie desidratando leite no menu L), Vegetais e Molho Vermelho.",
      "Peixe Frito": "Peixe Seco pode ser pego por trabalhadores em nós de ilhas ao norte de Velia (Ilha Luivano, etc) – lembre-se que 1 Peixe Fresco equivale a 1 Peixe Seco de qualidade verde, ou 2 Peixes Secos Brancos comuns do BDO.",
      "Salada de Fruta Fresca": "Fácil cozinhando uva de Olvia e vinagre.",
      "Macarrão de Massa de Trigo": "Cebolas devem ser cultivadas em jardim próprio ou compradas de pre-order no Mercado."
    }
  },
  {
    name: "Caixa de Culinária de Guru (Balenos)",
    boxLevel: "Guru",
    basePrice: 800000,
    requiredQtyPerBox: 12,
    difficulty: "Pesadelo",
    xpValue: "Excelente",
    veteranReview: "A Refeição de Balenos é o clássico 'endgame'. Altíssimo lucro recorrente. Suas subreceitas consomem muita carne e queijo (leite), então você precisa alternar momentos de esfolar com ordenha ativa. Se você domina esta receita, resolveu seu sustento diário no BDO.",
    mainRecipe: {
      dishName: "Refeição de Balenos",
      ingredients: [
        { name: "Queijo Gratinado", qty: 1, type: "Subreceita" },
        { name: "Carne Grelhada", qty: 1, type: "Subreceita" },
        { name: "Croquete de Carne", qty: 1, type: "Subreceita" },
        { name: "Cerveja", qty: 2, type: "Cerveja" },
        { name: "Suco de Frutas", qty: 1, type: "Subreceita" }
      ]
    },
    subRecipes: {
      "Queijo Gratinado": {
        name: "Queijo Gratinado",
        yield: 2.5,
        ingredients: [
          { name: "Queijo (Leite Seco)", qty: 7, type: "Secagem" },
          { name: "Massa de Levedura de Leite", qty: 3, type: "Subreceita" },
          { name: "Vegetal (Abóbora/Repolho)", qty: 3, type: "Vegetal" },
          { name: "Molho Vermelho", qty: 2, type: "Subreceita" }
        ]
      },
      "Massa de Levedura de Leite": {
        name: "Massa de Levedura de Leite",
        yield: 2.5,
        ingredients: [
          { name: "Farinha", qty: 2, type: "Farinha" },
          { name: "Leite", qty: 3, type: "Leite" },
          { name: "Fermento", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Sal", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Molho Vermelho": {
        name: "Molho Vermelho",
        yield: 2.5,
        ingredients: [
          { name: "Carne de Mamífero", qty: 1, type: "Meat" },
          { name: "Água Mineral", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Açúcar", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Agente de Fermentação", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Carne Grelhada": {
        name: "Carne Grelhada",
        yield: 2.5,
        ingredients: [
          { name: "Carne de Mamífero", qty: 8, type: "Carne" },
          { name: "Vinho Alcoólico", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Sal", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Pimenta", qty: 2, type: "Cultivo" }
        ]
      },
      "Croquete de Carne": {
        name: "Croquete de Carne",
        yield: 2.5,
        ingredients: [
          { name: "Carne de Mamífero", qty: 8, type: "Carne" },
          { name: "Farinha", qty: 2, type: "Farinha" },
          { name: "Ovo", qty: 2, type: "Ovo (Nós de Velia)" },
          { name: "Queijo (Leite Seco)", qty: 2, type: "Secagem" },
          { name: "Óleo de Fritura", qty: 4, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Suco de Frutas": {
        name: "Suco de Frutas",
        yield: 2.5,
        ingredients: [
          { name: "Fruta", qty: 4, type: "Fruta" },
          { name: "Água Mineral", qty: 5, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Açúcar", qty: 3, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Sal", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Cerveja": {
        name: "Cerveja",
        yield: 2.5,
        ingredients: [
          { name: "Grãos", qty: 5, type: "Grão" },
          { name: "Água Mineral", qty: 6, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Açúcar", qty: 1, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Agente de Fermentação", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      }
    },
    nodeGuide: {
      "Queijo Gratinado": "Complexo. Compre leites para desidratar ou faça troca ativa de receitas para queijo.",
      "Carne de Mamífero": "Para a Carne Grelhada e Croquetes, pegue carne com Faca de Esfolar em Cabras nos arredores do Rancho Cauda de Pedra ou Ovelhas na Colina Lynch.",
      "Ovo": "Recurso supremo de gargalo. Deve ser colhido 100% do tempo por trabalhadores nos Nós de Velia (Fazenda Bartali e Finto) ou de O'dyllita.",
      "Pimenta": "Adquira sementes e plante em suas cerca de Contribuição."
    }
  },
  {
    name: "Caixa de Culinária de Guru (Valencia)",
    boxLevel: "Guru",
    basePrice: 800000,
    requiredQtyPerBox: 12,
    difficulty: "Pesadelo",
    xpValue: "Excelente",
    veteranReview: "A Refeição de Valencia é incrivelmente valiosa se você mora em Valencia ou possui armazéns lotados de Teff, Noz-Moscada e Carne de Escorpião. Embora envolva cozinhar em áreas hostis do deserto, é a receita que muitos veteranos usam devido à menor dependência de Leite em relação a Balenos.",
    mainRecipe: {
      dishName: "Refeição de Valencia",
      ingredients: [
        { name: "Cuscuz", qty: 1, type: "Subreceita" },
        { name: "Hambúrguer do Rei da Selva", qty: 1, type: "Subreceita" },
        { name: "Carne de Teff Refogada", qty: 1, type: "Subreceita" },
        { name: "Salada de Escorpião", qty: 1, type: "Subreceita" },
        { name: "Figueira Frita", qty: 1, type: "Subreceita" }
      ]
    },
    subRecipes: {
      "Cuscuz": {
        name: "Cuscuz",
        yield: 2.5,
        ingredients: [
          { name: "Farinha de Teff", qty: 1, type: "Processo (Moer)" },
          { name: "Água Mineral", qty: 3, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Carne de Ave", qty: 4, type: "Carne Ave" },
          { name: "Noz-Moscada", qty: 3, type: "Nó" }
        ]
      },
      "Hambúrguer do Rei da Selva": {
        name: "Hambúrguer do Rei da Selva",
        yield: 2.5,
        ingredients: [
          { name: "Carne de Leão", qty: 4, type: "Coleta Manual (Anado/Leão)" },
          { name: "Pão de Teff", qty: 2, type: "Subreceita" },
          { name: "Noz-Moscada", qty: 2, type: "Nó" },
          { name: "Cebola", qty: 3, type: "Cultivo" }
        ]
      },
      "Pão de Teff": {
        name: "Pão de Teff",
        yield: 2.5,
        ingredients: [
          { name: "Farinha de Teff", qty: 5, type: "Farinha" },
          { name: "Água Mineral", qty: 3, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Fermento", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Sal", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Carne de Teff Refogada": {
        name: "Carne de Teff Refogada",
        yield: 2.5,
        ingredients: [
          { name: "Massa de Teff (Farinha + Água)", qty: 1, type: "Massa" },
          { name: "Carne de Mamífero", qty: 5, type: "Carne" },
          { name: "Cebola", qty: 2, type: "Cultivo" },
          { name: "Alho", qty: 3, type: "Cultivo" }
        ]
      },
      "Salada de Escorpião": {
        name: "Salada de Escorpião",
        yield: 2.5,
        ingredients: [
          { name: "Carne de Escorpião", qty: 3, type: "Coleta Manual" },
          { name: "Noz-Moscada", qty: 5, type: "Nó" },
          { name: "Pimenta do Reino / Calabresa", qty: 2, type: "Cultivo" },
          { name: "Azeite de Oliva", qty: 2, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      },
      "Figueira Frita": {
        name: "Figueira Frita",
        yield: 2.5,
        ingredients: [
          { name: "Figo", qty: 5, type: "Coleta Manual / Nó" },
          { name: "Farinha (Grão)", qty: 3, type: "Farinha" },
          { name: "Vinho Alcoólico", qty: 2, type: "Vendedor de Culinária", isNpcItem: true },
          { name: "Sal", qty: 1, type: "Vendedor de Culinária", isNpcItem: true }
        ]
      }
    },
    nodeGuide: {
      "Teff (Farinha/Massa)": "Nós abundantes ao leste de Bazar Grão de Areia e ao redor do Oásis Ibellab. Moer para virar farinha.",
      "Noz-Moscada": "Colete através de nós de trabalhador localizados inteiramente no Bazaar de Areia (Ruínas de Cadry, etc) ou nós próximos de Valencia.",
      "Carne de Leão / Escorpião": "Devem ser coletados manualmente nas planícies áridas do Canyon de Anado (Valencia norte) ou planícies de escorpiões.",
      "Figo": "Nós de produção na Fazenda Shakatu ou coleta manual direto nas árvores de figo ao redor de Shakatu."
    }
  }
];
