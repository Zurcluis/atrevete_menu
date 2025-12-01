export type TableStatus = 'livre' | 'rascunho' | 'enviado' | 'em_preparacao' | 'servido' | 'conta_pedida' | 'pago';

export interface Table {
  id: string;
  codigo: string;
  zona: string;
  tipoMesa: string;
  fotoFundoUrl: string;
  estado: TableStatus;
}

export interface Category {
  id: string;
  nome: string;
  ordem: number;
}

export interface Dish {
  id: string;
  nome: string;
  descricao: string;
  precoBase: number;
  categoriaId: string;
  permitirPersonalizar: boolean;
  podeMostrarNaMesa: boolean;
  imagemCardUrl: string;
  imagemPratoUrl?: string;
}

export type IngredientType = 'base' | 'proteina' | 'queijo' | 'vegetal' | 'topping' | 'molho' | 'outro';

export interface Ingredient {
  id: string;
  nome: string;
  tipo: IngredientType;
  precoExtra: number;
  alergenios?: string;
  ativo: boolean;
}

export type OrderStatus = 'rascunho' | 'enviado' | 'em_preparacao' | 'servido' | 'pago';

export interface OrderItem {
  id: string;
  pratoId?: string;
  nomePrato: string;
  quantidade: number;
  precoUnitario: number;
  isPersonalizado?: boolean;
  ingredientesExtras?: Ingredient[];
  notas?: string;
  menuConfig?: {
    opcaoPrincipal?: string;
    tipoPao?: string;
    topping?: string;
    fruta?: string;
    bebidaQuente?: string;
  };
}

export type MetodoPagamento = 'mbway' | 'numerario' | 'cartao';

export interface Order {
  id: string;
  mesaId: string;
  dataHora: string;
  estado: OrderStatus;
  itens: OrderItem[];
  total: number;
  metodoPagamento?: MetodoPagamento;
  pagamento_pedido?: boolean;
}

export interface AppState {
  selectedTableId: string | null;
  seatNumber: number | null;
  viewMode: 'client' | 'staff';
}
