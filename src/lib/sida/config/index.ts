import type { ProductConfig, ProductId } from './types';

/**
 * Live product registry. Starts EMPTY — the published package ships zero
 * product-specific data. This repo's demo registers its reference products
 * (`demo/registry.ts`); consumers register their own via
 * `defineProduct` + `registerProduct` (`./register`) before rendering Shell.
 * Looking up an id with no registered product throws (fail loudly, never
 * silently render another product's shell).
 */
export const products: Record<ProductId, ProductConfig> = {} as Record<ProductId, ProductConfig>;

export function getProduct(id: ProductId): ProductConfig {
	const config = (products as Record<string, ProductConfig | undefined>)[id];
	if (!config) {
		throw new Error(
			`[getProduct] no product registered for id "${id}". Register it with defineProduct + registerProduct before rendering Shell.`
		);
	}
	return config;
}