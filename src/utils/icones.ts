import {
  Apple,
  BedDouble,
  BookOpen,
  Brain,
  Carrot,
  Coffee,
  Droplets,
  Dumbbell,
  Flame,
  Flower2,
  Footprints,
  GlassWater,
  Guitar,
  Heart,
  Languages,
  Leaf,
  MonitorOff,
  Moon,
  NotebookPen,
  PenLine,
  PiggyBank,
  Pill,
  Salad,
  ShowerHead,
  Sofa,
  Sparkles,
  Sprout,
  Sun,
  Toothbrush,
  type LucideIcon,
} from "lucide-react";

/** Ícones que podem ser escolhidos para um hábito. */
export const ICONES = {
  agua: GlassWater,
  gotas: Droplets,
  dentes: Toothbrush,
  cama: BedDouble,
  lua: Moon,
  sol: Sun,
  peso: Dumbbell,
  passos: Footprints,
  fogo: Flame,
  livro: BookOpen,
  caderno: NotebookPen,
  caneta: PenLine,
  cerebro: Brain,
  flor: Flower2,
  folha: Leaf,
  broto: Sprout,
  maca: Apple,
  salada: Salad,
  cenoura: Carrot,
  cafe: Coffee,
  remedio: Pill,
  banho: ShowerHead,
  brilho: Sparkles,
  semTela: MonitorOff,
  idiomas: Languages,
  violao: Guitar,
  cofrinho: PiggyBank,
  coracao: Heart,
  sofa: Sofa,
} satisfies Record<string, LucideIcon>;

export type NomeIcone = keyof typeof ICONES;

export const NOMES_ICONES = Object.keys(ICONES) as NomeIcone[];

export function iconeDoHabito(nome: string): LucideIcon {
  return ICONES[nome as NomeIcone] ?? Sparkles;
}
