import type { ProductConfig, ProductId } from './types';
import { payiqueConfig } from './products/payique';
import { cliniqxConfig } from './products/cliniqx';

export const products: Record<ProductId, ProductConfig> = {
	payique: payiqueConfig,
	cliniqx: cliniqxConfig
};

export function getProduct(id: ProductId): ProductConfig {
	return products[id];
}