export interface DrawBox { x: number; y: number; width: number; height: number }
export interface DrawScene {
  src: DrawBox;
  dst: DrawBox;
  gold: DrawBox;
  /** Bouton merge final. */
  mc: DrawBox;
  wrap: DrawBox;
  top: number;
  phone: boolean;
  /** Coins carrés (Bureau 98, Zero-day) et arrondi des cases (part de leur côté). */
  sq: boolean;
  rr: number;
  letter: string;
  goldLetter: string;
  /** « 15→ » : le mot qui reçoit la lettre. */
  ref: string;
  /** Centres des cases du mot trouvé, et le rang de la lettre qui part. */
  letters: [number, number][];
  hi: number;
}
type Draw = Record<string, (t: number) => void>;
export function makeFx(c: CanvasRenderingContext2D, s: DrawScene, pic: (b: DrawBox) => HTMLCanvasElement): { cherry: Draw; gold: Draw };
