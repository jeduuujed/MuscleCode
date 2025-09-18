// Simulated API calls
export async function getProducts() {
  // Replace with real fetch call
  return [{ id: '1', name: 'Muscle Tee', price: 25 }];
}
export async function getReviews(productId:string) {
  return [{ user: 'John', comment: 'Great gear!', rating: 5 }];
}
