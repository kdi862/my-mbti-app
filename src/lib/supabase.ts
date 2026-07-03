import { createClient } from "@supabase/supabase-js";

// docs/supabase-info.md 에 기재된 프로젝트 자격 증명을 직접 코드에 명시한다.
// (별도의 .env.local 파일 없이 소스코드만으로 빌드/배포가 가능하도록 하기 위함)
const SUPABASE_PROJECT_ID = "spjahxyaaplcvkbbtodw";
const SUPABASE_URL = `https://${SUPABASE_PROJECT_ID}.supabase.co`;
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_k2aAwsSO_HKAlGOgqNxzGA_OHuC-lSQ";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export const RESULTS_TABLE = "results";
