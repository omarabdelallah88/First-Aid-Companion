import { CAT_A_GUIDES } from './catA';
import { CAT_B_GUIDES } from './catB';
import { CAT_C_GUIDES } from './catC';
import { CAT_D_GUIDES } from './catD';
import { CAT_E_GUIDES } from './catE';
import { CAT_F_GUIDES } from './catF';
import { CAT_G_GUIDES } from './catG';
import { CAT_H_GUIDES } from './catH';
import { CAT_I_GUIDES } from './catI';
import { CAT_J_GUIDES } from './catJ';
import { CAT_K_GUIDES } from './catK';
import { CAT_L_GUIDES } from './catL';
import { CAT_M_GUIDES } from './catM';
import { CAT_N_GUIDES } from './catN';

export const ALL_GUIDES = [
  ...CAT_A_GUIDES,
  ...CAT_B_GUIDES,
  ...CAT_C_GUIDES,
  ...CAT_D_GUIDES,
  ...CAT_E_GUIDES,
  ...CAT_F_GUIDES,
  ...CAT_G_GUIDES,
  ...CAT_H_GUIDES,
  ...CAT_I_GUIDES,
  ...CAT_J_GUIDES,
  ...CAT_K_GUIDES,
  ...CAT_L_GUIDES,
  ...CAT_M_GUIDES,
  ...CAT_N_GUIDES
];

export const GUIDES_BY_ID = Object.fromEntries(ALL_GUIDES.map((g) => [g.id, g]));

export function getGuidesByCategory(categoryId) {
  return ALL_GUIDES.filter((g) => g.categoryId === categoryId);
}
