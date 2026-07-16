export interface Medicine {
  id: number;
  name: string;
  manufacturer: string;
  category: string;
  price: number;
  stock: number;
  description: string;
}

export const medicines: Medicine[] = [
  {id: 1, name: 'Paracetamol 500mg', manufacturer: 'ABC Pharma', category: 'Tablet', price: 45, stock: 120, description: 'Used to treat fever and mild to moderate pain.'},
  {id: 2, name: 'Azithromycin 250mg', manufacturer: 'Sun Pharma', category: 'Antibiotic', price: 120, stock: 80, description: 'Antibiotic used for bacterial infections.'},
  {id: 3, name: 'Crocin Advance', manufacturer: 'GSK', category: 'Tablet', price: 60, stock: 200, description: 'Fast pain relief and fever reduction.'},
  {id: 4, name: 'Dolo 650', manufacturer: 'Micro Labs', category: 'Tablet', price: 35, stock: 170, description: 'Common medicine for fever and body pain.'},
  {id: 5, name: 'Amoxicillin 500mg', manufacturer: 'Cipla', category: 'Capsule', price: 150, stock: 65, description: 'Broad-spectrum antibiotic.'},
  {id: 6, name: 'Vitamin C', manufacturer: 'HealthCare', category: 'Supplement', price: 90, stock: 250, description: 'Improves immunity and overall health.'},
];
