#!/usr/bin/env node

/**
 * Simple script to call the generate-explanations Supabase Edge Function
 * This can be run directly in Lovable without needing the service key
 */

require('dotenv').config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ Missing environment variables');
  console.error('   Ensure .env has VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY');
  process.exit(1);
}

async function callGenerateExplanations() {
  console.log('🚀 Calling generate-explanations function...\n');

  const url = `${SUPABASE_URL}/functions/v1/generate-explanations`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`❌ HTTP ${response.status}: ${error}`);
      process.exit(1);
    }

    const result = await response.json();

    console.log('✅ Success!\n');
    console.log('=== Results ===');
    console.log(`Message: ${result.message}`);
    console.log(`Total hands: ${result.total || 0}`);
    console.log(`Updated: ${result.updated || 0}`);
    console.log(`Failed: ${result.failed || 0}`);

    if (result.warnings && result.warnings.length > 0) {
      console.log(`\n⚠️  Warnings (${result.warnings.length}):`);
      result.warnings.slice(0, 5).forEach(w => console.log(`   ${w}`));
      if (result.warnings.length > 5) {
        console.log(`   ... and ${result.warnings.length - 5} more`);
      }
    }

  } catch (error) {
    console.error('❌ Error calling function:', error.message);
    process.exit(1);
  }
}

// Run it
callGenerateExplanations()
  .then(() => {
    console.log('\n✓ Done!');
    process.exit(0);
  })
  .catch(error => {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  });
