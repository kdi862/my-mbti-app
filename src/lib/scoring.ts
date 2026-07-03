import { MbtiLetter, MbtiType } from "@/types/mbti";

export function calculateMbti(letters: MbtiLetter[]): MbtiType {
  const counts: Record<MbtiLetter, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  for (const letter of letters) {
    counts[letter] += 1;
  }

  // 동점일 경우 I, N, T, P를 우선순위로 둔다.
  const ei = counts.E > counts.I ? "E" : "I";
  const sn = counts.S > counts.N ? "S" : "N";
  const tf = counts.T > counts.F ? "T" : "F";
  const jp = counts.J > counts.P ? "J" : "P";

  return `${ei}${sn}${tf}${jp}` as MbtiType;
}
