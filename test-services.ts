// Test file to verify service imports
import { CategoryService } from './lib/services/category.service';
import { TransactionService } from './lib/services/transaction.service';

console.log('🧪 Testing service imports...');
console.log('TransactionService:', TransactionService);
console.log('CategoryService:', CategoryService);
console.log('TransactionService.createTransaction:', TransactionService?.createTransaction);
console.log('CategoryService.getUserCategories:', CategoryService?.getUserCategories);

// Export to make this a valid module
export const testServices = () => {
  return {
    TransactionService,
    CategoryService,
  };
};
