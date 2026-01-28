
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://anqbpzxzxqakrucfdsbb.supabase.co'
const supabaseKey = 'sb_publishable_qtpXiCn7G37RWLvGoVaECg_Ugjf97pq'

export const supabase = createClient(supabaseUrl, supabaseKey)
