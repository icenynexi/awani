// =============================================================================
// CALL MIGRATION FUNCTION SCRIPT
// =============================================================================
// This script calls the Firebase Function to migrate products
// The function uses Admin SDK and bypasses security rules

const FUNCTION_URL = 'https://us-central1-awani-e8e87.cloudfunctions.net/migrateProductsToFirestore';
const AUTH_TOKEN = 'migration-secret-token'; // Change this to match your function's token

async function callMigrationFunction() {
  console.log('Calling migration function...\n');

  try {
    const response = await fetch(FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    
    console.log('✅ Migration completed successfully!');
    console.log(`   Total products: ${result.summary?.totalProducts || 0}`);
    console.log(`   Total variants: ${result.summary?.totalVariants || 0}`);
    console.log('\nResults:');
    result.results?.forEach((product: any) => {
      console.log(`   - ${product.name} (ID: ${product.productId}, SKU: ${product.sku})`);
      console.log(`     Variants: ${product.variantCount}`);
    });
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

callMigrationFunction();

