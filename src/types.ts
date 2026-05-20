export interface Ingredient {
  name: string;
  qty: number;
  type: string;
  substitutes?: string;
  isNpcItem?: boolean;
}

export interface SubRecipe {
  name: string;
  ingredients: Ingredient[];
  yield: number; // how many items are produced per cook on average
}

export interface CookingBoxRecipe {
  name: string;
  boxLevel: 'Aprendiz' | 'Proficiente' | 'Profissional' | 'Artesão' | 'Mestre' | 'Guru';
  basePrice: number;
  requiredQtyPerBox: number; // e.g. 15 beers or 18 vinegars per box
  veteranReview: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil' | 'Pesadelo';
  xpValue: 'Baixo' | 'Médio' | 'Alto' | 'Excelente';
  mainRecipe: {
    dishName: string;
    ingredients: Ingredient[];
  };
  subRecipes?: Record<string, SubRecipe>;
  nodeGuide: Record<string, string>;
}
