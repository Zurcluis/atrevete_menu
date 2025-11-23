import { NeonDatabase } from './database';

export interface MenuCategory {
    id: number;
    nome: string;
    ordem: number;
}

export interface MenuItem {
    id: number;
    nome: string;
    descricao: string;
    preco_base: number;
    categoria_id: number;
    permitir_personalizar: boolean;
    pode_mostrar_na_mesa: boolean;
    imagem_card_url: string | null;
    imagem_prato_url: string | null;
    configuracao: any;
}

export interface Ingredient {
    id: number;
    nome: string;
    tipo: string;
    preco_extra: number;
    alergenios: string | null;
    ativo: boolean;
}

/**
 * Menu API Helpers
 * Provides commonly needed queries for the frontend
 */
export class MenuAPI {
    private static sql = NeonDatabase.getInstance();

    /**
     * Get all categories ordered by their display order
     */
    static async getCategories(): Promise<MenuCategory[]> {
        const result = await this.sql`
      SELECT id, nome, ordem
      FROM categorias_menu
      ORDER BY ordem ASC
    `;
        return result as MenuCategory[];
    }

    /**
     * Get all items for a specific category
     */
    static async getItemsByCategory(categoryId: number): Promise<MenuItem[]> {
        const result = await this.sql`
      SELECT *
      FROM pratos
      WHERE categoria_id = ${categoryId}
      ORDER BY nome ASC
    `;
        return result as MenuItem[];
    }

    /**
     * Get category by name
     */
    static async getCategoryByName(name: string): Promise<MenuCategory | null> {
        const result = await this.sql`
      SELECT id, nome, ordem
      FROM categorias_menu
      WHERE nome = ${name}
      LIMIT 1
    `;
        return result.length > 0 ? (result[0] as MenuCategory) : null;
    }

    /**
     * Get all items for a category by category name
     */
    static async getItemsByCategoryName(categoryName: string): Promise<MenuItem[]> {
        const result = await this.sql`
      SELECT p.*
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE c.nome = ${categoryName}
      ORDER BY p.nome ASC
    `;
        return result as MenuItem[];
    }

    /**
     * Get a specific menu item by ID
     */
    static async getItemById(itemId: number): Promise<MenuItem | null> {
        const result = await this.sql`
      SELECT *
      FROM pratos
      WHERE id = ${itemId}
      LIMIT 1
    `;
        return result.length > 0 ? (result[0] as MenuItem) : null;
    }

    /**
     * Search menu items by name or description
     */
    static async searchItems(query: string): Promise<MenuItem[]> {
        const searchTerm = `%${query.toLowerCase()}%`;
        const result = await this.sql`
      SELECT p.*, c.nome as categoria_nome
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE LOWER(p.nome) LIKE ${searchTerm}
      OR LOWER(p.descricao) LIKE ${searchTerm}
      ORDER BY c.ordem, p.nome
      LIMIT 20
    `;
        return result as MenuItem[];
    }

    /**
     * Get all active ingredients by type
     */
    static async getIngredientsByType(type: string): Promise<Ingredient[]> {
        const result = await this.sql`
      SELECT *
      FROM ingredientes
      WHERE tipo = ${type}
      AND ativo = true
      ORDER BY nome ASC
    `;
        return result as Ingredient[];
    }

    /**
     * Get all active ingredients
     */
    static async getAllIngredients(): Promise<Ingredient[]> {
        const result = await this.sql`
      SELECT *
      FROM ingredientes
      WHERE ativo = true
      ORDER BY tipo, nome ASC
    `;
        return result as Ingredient[];
    }

    /**
     * Get ingredients for customization grouped by type
     */
    static async getIngredientsByTypeGrouped() {
        const result = await this.sql`
      SELECT tipo, json_agg(
        json_build_object(
          'id', id,
          'nome', nome,
          'preco_extra', preco_extra,
          'alergenios', alergenios
        ) ORDER BY nome
      ) as items
      FROM ingredientes
      WHERE ativo = true
      GROUP BY tipo
      ORDER BY tipo
    `;
        return result;
    }

    /**
     * Get all Brunch menus with their configurations
     */
    static async getBrunchMenus(): Promise<MenuItem[]> {
        const result = await this.sql`
      SELECT p.*
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE c.nome = 'Menus Brunch'
      AND p.configuracao IS NOT NULL
      ORDER BY p.preco_base ASC
    `;
        return result as MenuItem[];
    }

    /**
     * Get customizable products
     */
    static async getCustomizableItems(): Promise<MenuItem[]> {
        const result = await this.sql`
      SELECT p.*, c.nome as categoria_nome
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE p.permitir_personalizar = true
      ORDER BY c.ordem, p.nome
    `;
        return result as MenuItem[];
    }

    /**
     * Get items by price range
     */
    static async getItemsByPriceRange(minPrice: number, maxPrice: number): Promise<MenuItem[]> {
        const result = await this.sql`
      SELECT p.*, c.nome as categoria_nome
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE p.preco_base BETWEEN ${minPrice} AND ${maxPrice}
      ORDER BY p.preco_base ASC
    `;
        return result as MenuItem[];
    }

    /**
     * Get menu statistics
     */
    static async getMenuStats() {
        const stats = await this.sql`
      SELECT 
        COUNT(DISTINCT p.id) as total_items,
        COUNT(DISTINCT c.id) as total_categories,
        COUNT(*) FILTER (WHERE p.permitir_personalizar = true) as customizable_items,
        COUNT(*) FILTER (WHERE p.configuracao IS NOT NULL) as configured_items,
        MIN(p.preco_base) FILTER (WHERE p.preco_base > 0) as min_price,
        MAX(p.preco_base) as max_price,
        ROUND(AVG(p.preco_base)::numeric, 2) as avg_price
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
    `;

        const categoryStats = await this.sql`
      SELECT 
        c.nome as categoria,
        COUNT(p.id) as total
      FROM categorias_menu c
      LEFT JOIN pratos p ON p.categoria_id = c.id
      GROUP BY c.id, c.nome
      ORDER BY c.ordem
    `;

        return {
            overall: stats[0],
            byCategory: categoryStats
        };
    }

    /**
     * Get featured/highlighted items (items that can be shown on table)
     */
    static async getFeaturedItems(limit: number = 10): Promise<MenuItem[]> {
        const result = await this.sql`
      SELECT p.*, c.nome as categoria_nome
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE p.pode_mostrar_na_mesa = true
      ORDER BY RANDOM()
      LIMIT ${limit}
    `;
        return result as MenuItem[];
    }
}
