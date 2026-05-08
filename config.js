// ============================================================
//  Supabase Configuration
//  Replace SUPABASE_URL and SUPABASE_ANON_KEY with your own.
// ============================================================

const SUPABASE_URL    = 'https://xbtgjsbcvmxrvvhixnhi.supabase.co/';
const SUPABASE_ANON_KEY = 'sb_publishable_dJe92al5x4sWeddrBAHQ8w_rndvaKmr';

const HEADERS = {
  'apikey': SUPABASE_ANON_KEY,
  'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation',
};

// Table names
const TABLES = {
  CATEGORY  : 'category',
  SUBCAT    : 'subcat',
  TOPIC     : 'topic',
  QUIZLIST  : 'quizlist',
  CONTENT   : 'content',
  QUESTIONS : 'questions',
};

export { SUPABASE_URL, SUPABASE_ANON_KEY, HEADERS, TABLES };
