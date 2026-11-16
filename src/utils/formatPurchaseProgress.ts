export default function formatPurchaseProgress(purchasedCount: number, totalCount: number) {
  const purchasedWord = purchasedCount === 1 ? 'comprado' : 'comprados';
  return `${purchasedCount} de ${totalCount} ${purchasedWord}`;
}
