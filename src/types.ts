/**
 * Konkan Cashew ERP Types
 */

export enum UserRole {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
  WORKER = 'WORKER'
}

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  workerId?: string; // Associated worker profile if role is WORKER
}

export interface Worker {
  id: string;
  fullName: string;
  phone: string;
  village: string;
  taluka: string;
  district: string;
  address: string;
  aadhar: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  joiningDate: string;
  ratePerKg: number; // Rate paid per KG of cleaned cashew returned
  status: 'ACTIVE' | 'INACTIVE';
  photoUrl?: string;
}

export interface CashewDistribution {
  id: string;
  workerId: string;
  workerName: string;
  date: string;
  weightDistributed: number; // in KG
  bagNumber: string;
  rateApplied: number; // per KG
  expectedReturnDate: string;
  status: 'PENDING' | 'COLLECTED' | 'OVERDUE';
  remarks: string;
  receiptNumber: string;
}

export interface CashewCollection {
  id: string;
  distributionId: string; // References original distribution
  workerId: string;
  workerName: string;
  date: string;
  weightDistributed: number; // reference
  weightReturned: number; // Cleaned kernels in KG
  wasteWeight: number; // Shells/waste in KG
  qualityGrade: string; // e.g. W180, W240, W320, JH
  moisturePercent: number;
  acceptedBy: string; // Staff/Admin who received it
  calculatedPayment: number; // weightReturned * rateApplied
  paymentStatus: 'PAID' | 'PENDING' | 'PARTIAL';
  amountPaid: number;
}

export interface StockItem {
  id: string;
  name: string; // Raw Cashew, W180, W240, W320, Shells, etc.
  type: 'RAW' | 'PROCESSED_KERNEL' | 'BYPRODUCT';
  quantityKg: number;
  warehouseLocation: string;
  lastUpdated: string;
}

export interface StockMovement {
  id: string;
  date: string;
  stockItemId: string;
  stockItemName: string;
  type: 'IN' | 'OUT'; // IN (Purchase/Collection) or OUT (Distribution/Sale)
  quantityKg: number;
  description: string;
  referenceId?: string; // distributionId, purchaseId, saleId
}

export interface Supplier {
  id: string;
  fullName: string;
  village: string;
  phone: string;
  totalPurchasedKg: number;
  totalAmount: number;
  amountPaid: number;
  outstandingBalance: number;
}

export interface SupplierPurchase {
  id: string;
  supplierId: string;
  supplierName: string;
  date: string;
  weightKg: number;
  ratePerKg: number;
  totalAmount: number;
  amountPaid: number;
  paymentStatus: 'PAID' | 'PENDING' | 'PARTIAL';
  paymentMethod: 'CASH' | 'UPI' | 'BANK';
}

export interface Customer {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  gstNumber?: string;
  type: 'RETAIL' | 'WHOLESALE' | 'EXPORT';
  totalOrdered: number;
  totalPaid: number;
  outstandingBalance: number;
}

export interface CustomerInvoice {
  id: string;
  customerId: string;
  customerName: string;
  invoiceNumber: string;
  date: string;
  items: InvoiceItem[];
  subtotal: number;
  gstPercent: number; // e.g. 5, 12, 18
  gstAmount: number;
  transportCharge: number;
  discount: number;
  totalAmount: number;
  amountPaid: number;
  paymentStatus: 'PAID' | 'PENDING' | 'PARTIAL';
  paymentMethod: 'CASH' | 'UPI' | 'BANK';
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantityKg: number;
  pricePerKg: number;
  total: number;
}

export interface Expense {
  id: string;
  date: string;
  category: 'SALARY' | 'FUEL' | 'PACKAGING' | 'ELECTRICITY' | 'MAINTENANCE' | 'MISCELLANEOUS';
  amount: number;
  description: string;
  paidBy: string;
}

export interface WorkerPayment {
  id: string;
  workerId: string;
  workerName: string;
  collectionId: string;
  date: string;
  amount: number;
  method: 'CASH' | 'UPI' | 'BANK';
  transactionRef?: string;
  remarks?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'INFO' | 'WARNING' | 'ALERT';
  read: boolean;
  role?: UserRole;
  workerId?: string;
}

export interface BusinessSummary {
  totalRawStockKg: number;
  totalCleanStockKg: number;
  todayDistributionKg: number;
  todayCollectionKg: number;
  pendingPaymentsAmount: number;
  totalRevenue: number;
  totalWorkers: number;
  totalSuppliers: number;
  totalCustomers: number;
}
