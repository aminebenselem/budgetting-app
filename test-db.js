// Quick test to verify database connection and table structure
import { supabase } from './lib/supabase.ts';

async function testDatabase() {
  try {
    console.log('🔧 Testing database connection...');
    
    // Test basic connection
    const { data, error } = await supabase.from('users').select('count(*)');
    if (error) {
      console.error('❌ Database connection error:', error);
      return;
    }
    console.log('✅ Database connected successfully');
    
    // Test tables exist
    const tables = ['users', 'categories', 'transactions'];
    for (const table of tables) {
      const { error: tableError } = await supabase.from(table).select('*').limit(1);
      if (tableError) {
        console.error(`❌ Table ${table} error:`, tableError);
      } else {
        console.log(`✅ Table ${table} accessible`);
      }
    }
    
    // Test inserting a simple record to transactions
    console.log('🔧 Testing transaction insert...');
    const testTransaction = {
      id: 'test-' + Date.now(),
      user_id: 'test-user',
      category_id: 'test-category',
      type: 'expense',
      amount: 10.50,
      description_tn: 'Test transaction',
      description_en: 'Test transaction',
      transaction_date: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    const { data: insertData, error: insertError } = await supabase
      .from('transactions')
      .insert(testTransaction)
      .select();
      
    if (insertError) {
      console.error('❌ Insert error:', insertError);
    } else {
      console.log('✅ Test insert successful:', insertData);
      
      // Clean up test record
      await supabase.from('transactions').delete().eq('id', testTransaction.id);
      console.log('✅ Test record cleaned up');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testDatabase();
