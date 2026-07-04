import * as fs from 'fs';
import * as path from 'path';
import { 
  User, UserRole, Worker, CashewDistribution, CashewCollection, 
  StockItem, StockMovement, Supplier, SupplierPurchase, 
  Customer, CustomerInvoice, Expense, WorkerPayment, Notification,
  BusinessSummary
} from '../types.js';

// Absolute file path for local persistence
const DB_FILE = path.join(process.cwd(), 'db_store.json');

interface DatabaseSchema {
  users: User[];
  workers: Worker[];
  distributions: CashewDistribution[];
  collections: CashewCollection[];
  stockItems: StockItem[];
  stockMovements: StockMovement[];
  suppliers: Supplier[];
  supplierPurchases: SupplierPurchase[];
  customers: Customer[];
  customerInvoices: CustomerInvoice[];
  expenses: Expense[];
  workerPayments: WorkerPayment[];
  notifications: Notification[];
}

let db: DatabaseSchema = {
  users: [],
  workers: [],
  distributions: [],
  collections: [],
  stockItems: [],
  stockMovements: [],
  suppliers: [],
  supplierPurchases: [],
  customers: [],
  customerInvoices: [],
  expenses: [],
  workerPayments: [],
  notifications: []
};

// Seed realistic data for Konkan Cashew ERP
function getSeedData(): DatabaseSchema {
  const users: User[] = [
    { id: 'u-1', username: 'admin', email: 'admin@konkancashew.com', fullName: 'Abhay Sawant (Owner)', role: UserRole.ADMIN },
    { id: 'u-2', username: 'staff', email: 'staff@konkancashew.com', fullName: 'Priya Parab (Office Executive)', role: UserRole.STAFF },
    { id: 'u-3', username: 'worker1', email: 'worker1@konkancashew.com', fullName: 'Sunita Gawade', role: UserRole.WORKER, workerId: 'w-1' },
    { id: 'u-4', username: 'worker2', email: 'worker2@konkancashew.com', fullName: 'Anandi Naik', role: UserRole.WORKER, workerId: 'w-2' },
  ];

  const workers: Worker[] = [
    {
      id: 'w-1',
      fullName: 'Sunita Gawade',
      phone: '9876543210',
      village: 'Pinguli',
      taluka: 'Kudal',
      district: 'Sindhudurg',
      address: 'Near Raul Maharaj Temple, Pinguli',
      aadhar: '1234-5678-9012',
      bankName: 'State Bank of India',
      accountNumber: '30491029481',
      ifscCode: 'SBIN0001245',
      joiningDate: '2025-01-10',
      ratePerKg: 35.00, // Rs. 35 per kg of clean cashew returned
      status: 'ACTIVE'
    },
    {
      id: 'w-2',
      fullName: 'Anandi Naik',
      phone: '9822114455',
      village: 'Veto',
      taluka: 'Vengurla',
      district: 'Sindhudurg',
      address: 'Naik Wada, Veto village',
      aadhar: '9876-5432-1098',
      bankName: 'Bank of India',
      accountNumber: '501009847124',
      ifscCode: 'BKID0001524',
      joiningDate: '2025-02-15',
      ratePerKg: 35.00,
      status: 'ACTIVE'
    },
    {
      id: 'w-3',
      fullName: 'Rupali Shirodkar',
      phone: '9420335566',
      village: 'Shiroda',
      taluka: 'Vengurla',
      district: 'Sindhudurg',
      address: 'Bhatwadi, Shiroda Coast Road',
      aadhar: '4567-8901-2345',
      bankName: 'Sindhudurg District Co-op Bank',
      accountNumber: '1002938475',
      ifscCode: 'SNDB0000021',
      joiningDate: '2025-03-01',
      ratePerKg: 36.50,
      status: 'ACTIVE'
    },
    {
      id: 'w-4',
      fullName: 'Meera Kadam',
      phone: '9112233445',
      village: 'Kasal',
      taluka: 'Kankavli',
      district: 'Sindhudurg',
      address: 'Main Bazar, Kasal',
      aadhar: '2345-6789-0123',
      bankName: 'Canara Bank',
      accountNumber: '445510203040',
      ifscCode: 'CNRB0002938',
      joiningDate: '2025-04-18',
      ratePerKg: 35.00,
      status: 'ACTIVE'
    },
    {
      id: 'w-5',
      fullName: 'Shalini Gavkar',
      phone: '8888777766',
      village: 'Shirgaon',
      taluka: 'Devgad',
      district: 'Sindhudurg',
      address: 'Near Mango Orchard, Shirgaon',
      aadhar: '8901-2345-6789',
      bankName: 'Bank of Maharashtra',
      accountNumber: '60124895123',
      ifscCode: 'MAHB0000123',
      joiningDate: '2025-05-02',
      ratePerKg: 38.00, // Remote area premium rate
      status: 'ACTIVE'
    }
  ];

  const stockItems: StockItem[] = [
    { id: 's-1', name: 'Raw Cashew Nuts (Sindhudurg Local)', type: 'RAW', quantityKg: 12500, warehouseLocation: 'Kudal Main Godown', lastUpdated: '2026-07-03' },
    { id: 's-2', name: 'Raw Cashew Nuts (Imported Ivory Coast)', type: 'RAW', quantityKg: 8000, warehouseLocation: 'Kudal Main Godown', lastUpdated: '2026-07-02' },
    { id: 's-3', name: 'Cashew Kernels W180 (Premium)', type: 'PROCESSED_KERNEL', quantityKg: 450, warehouseLocation: 'Finished Goods Cold Storage', lastUpdated: '2026-07-04' },
    { id: 's-4', name: 'Cashew Kernels W240 (Standard Large)', type: 'PROCESSED_KERNEL', quantityKg: 980, warehouseLocation: 'Finished Goods Cold Storage', lastUpdated: '2026-07-04' },
    { id: 's-5', name: 'Cashew Kernels W320 (Regular)', type: 'PROCESSED_KERNEL', quantityKg: 1540, warehouseLocation: 'Finished Goods Cold Storage', lastUpdated: '2026-07-04' },
    { id: 's-6', name: 'Cashew Splits (JH/Butts)', type: 'PROCESSED_KERNEL', quantityKg: 350, warehouseLocation: 'Finished Goods Cold Storage', lastUpdated: '2026-07-04' },
    { id: 's-7', name: 'Cashew Shells (By-product)', type: 'BYPRODUCT', quantityKg: 4200, warehouseLocation: 'Shell Yard B', lastUpdated: '2026-07-04' }
  ];

  const distributions: CashewDistribution[] = [
    {
      id: 'd-1',
      workerId: 'w-1',
      workerName: 'Sunita Gawade',
      date: '2026-07-01',
      weightDistributed: 50,
      bagNumber: 'BAG-A104',
      rateApplied: 35.00,
      expectedReturnDate: '2026-07-06',
      status: 'PENDING',
      remarks: 'Seeded batch of local Vengurla cashew',
      receiptNumber: 'REC-2026-001'
    },
    {
      id: 'd-2',
      workerId: 'w-2',
      workerName: 'Anandi Naik',
      date: '2026-06-28',
      weightDistributed: 20,
      bagNumber: 'BAG-B212',
      rateApplied: 35.00,
      expectedReturnDate: '2026-07-03',
      status: 'COLLECTED',
      remarks: 'Delivered back on 2nd July',
      receiptNumber: 'REC-2026-002'
    },
    {
      id: 'd-3',
      workerId: 'w-3',
      workerName: 'Rupali Shirodkar',
      date: '2026-07-03',
      weightDistributed: 100,
      bagNumber: 'BAG-A115, BAG-A116',
      rateApplied: 36.50,
      expectedReturnDate: '2026-07-08',
      status: 'PENDING',
      remarks: 'Assigned 2 bags of ivory imports',
      receiptNumber: 'REC-2026-003'
    },
    {
      id: 'd-4',
      workerId: 'w-4',
      workerName: 'Meera Kadam',
      date: '2026-06-25',
      weightDistributed: 50,
      bagNumber: 'BAG-C304',
      rateApplied: 35.00,
      expectedReturnDate: '2026-06-30',
      status: 'COLLECTED',
      remarks: 'Regular high moisture lot',
      receiptNumber: 'REC-2026-004'
    },
    {
      id: 'd-5',
      workerId: 'w-5',
      workerName: 'Shalini Gavkar',
      date: '2026-07-02',
      weightDistributed: 50,
      bagNumber: 'BAG-A118',
      rateApplied: 38.00,
      expectedReturnDate: '2026-07-07',
      status: 'PENDING',
      remarks: 'Delivered via staff transport van',
      receiptNumber: 'REC-2026-005'
    }
  ];

  const collections: CashewCollection[] = [
    {
      id: 'col-1',
      distributionId: 'd-2',
      workerId: 'w-2',
      workerName: 'Anandi Naik',
      date: '2026-07-02',
      weightDistributed: 20,
      weightReturned: 4.8, // 1 kg raw usually yields 20-25% kernel weight
      wasteWeight: 14.5,
      qualityGrade: 'W240',
      moisturePercent: 4.5,
      acceptedBy: 'Priya Parab',
      calculatedPayment: 168.00, // 4.8 kg * 35.00
      paymentStatus: 'PAID',
      amountPaid: 168.00
    },
    {
      id: 'col-2',
      distributionId: 'd-4',
      workerId: 'w-4',
      workerName: 'Meera Kadam',
      date: '2026-06-30',
      weightDistributed: 50,
      weightReturned: 11.2,
      wasteWeight: 37.0,
      qualityGrade: 'W320',
      moisturePercent: 5.0,
      acceptedBy: 'Abhay Sawant',
      calculatedPayment: 392.00, // 11.2 * 35
      paymentStatus: 'PENDING',
      amountPaid: 0
    }
  ];

  const stockMovements: StockMovement[] = [
    { id: 'm-1', date: '2026-07-01', stockItemId: 's-1', stockItemName: 'Raw Cashew Nuts (Sindhudurg Local)', type: 'OUT', quantityKg: 50, description: 'Distributed to Sunita Gawade', referenceId: 'd-1' },
    { id: 'm-2', date: '2026-06-28', stockItemId: 's-1', stockItemName: 'Raw Cashew Nuts (Sindhudurg Local)', type: 'OUT', quantityKg: 20, description: 'Distributed to Anandi Naik', referenceId: 'd-2' },
    { id: 'm-3', date: '2026-07-02', stockItemId: 's-4', stockItemName: 'Cashew Kernels W240 (Standard Large)', type: 'IN', quantityKg: 4.8, description: 'Collected from Anandi Naik', referenceId: 'col-1' },
    { id: 'm-4', date: '2026-07-03', stockItemId: 's-2', stockItemName: 'Raw Cashew Nuts (Imported Ivory Coast)', type: 'OUT', quantityKg: 100, description: 'Distributed to Rupali Shirodkar', referenceId: 'd-3' }
  ];

  const suppliers: Supplier[] = [
    { id: 'sup-1', fullName: 'Dinkar Rane (Farmer)', village: 'Vengurla', phone: '9422001122', totalPurchasedKg: 4500, totalAmount: 540000, amountPaid: 480000, outstandingBalance: 60000 },
    { id: 'sup-2', fullName: 'Sawantwadi Cashew Traders', village: 'Sawantwadi', phone: '9158334455', totalPurchasedKg: 15000, totalAmount: 1950000, amountPaid: 1950000, outstandingBalance: 0 }
  ];

  const supplierPurchases: SupplierPurchase[] = [
    { id: 'pur-1', supplierId: 'sup-1', supplierName: 'Dinkar Rane (Farmer)', date: '2026-06-15', weightKg: 1000, ratePerKg: 120, totalAmount: 120000, amountPaid: 100000, paymentStatus: 'PARTIAL', paymentMethod: 'BANK' },
    { id: 'pur-2', supplierId: 'sup-2', supplierName: 'Sawantwadi Cashew Traders', date: '2026-06-25', weightKg: 5000, ratePerKg: 130, totalAmount: 650000, amountPaid: 650000, paymentStatus: 'PAID', paymentMethod: 'BANK' }
  ];

  const customers: Customer[] = [
    { id: 'cus-1', fullName: 'Goa Premium Foods Co.', phone: '9001122334', email: 'orders@goapremium.com', address: 'Panaji Industrial Estate, Goa', gstNumber: '30AAAAA1111A1Z1', type: 'WHOLESALE', totalOrdered: 450000, totalPaid: 400000, outstandingBalance: 50000 },
    { id: 'cus-2', fullName: 'Sindhudurg Retail Outlets', phone: '9200330044', email: 'sales@sindhuretales.com', address: 'Malvan Jetty Road, Sindhudurg', type: 'RETAIL', totalOrdered: 125000, totalPaid: 125000, outstandingBalance: 0 }
  ];

  const customerInvoices: CustomerInvoice[] = [
    {
      id: 'inv-1',
      customerId: 'cus-1',
      customerName: 'Goa Premium Foods Co.',
      invoiceNumber: 'INV-2026-042',
      date: '2026-07-02',
      items: [
        { productId: 's-3', productName: 'Cashew Kernels W180 (Premium)', quantityKg: 100, pricePerKg: 850, total: 85000 },
        { productId: 's-4', productName: 'Cashew Kernels W240 (Standard Large)', quantityKg: 200, pricePerKg: 720, total: 144000 }
      ],
      subtotal: 229000,
      gstPercent: 12,
      gstAmount: 27480,
      transportCharge: 3500,
      discount: 5000,
      totalAmount: 254980,
      amountPaid: 200000,
      paymentStatus: 'PARTIAL',
      paymentMethod: 'BANK'
    }
  ];

  const expenses: Expense[] = [
    { id: 'exp-1', date: '2026-06-30', category: 'SALARY', amount: 48000, description: 'June Salary for Staff and Helpers', paidBy: 'Abhay Sawant' },
    { id: 'exp-2', date: '2026-07-02', category: 'FUEL', amount: 3500, description: 'Diesel for Worker delivery van', paidBy: 'Priya Parab' },
    { id: 'exp-3', date: '2026-07-03', category: 'PACKAGING', amount: 12500, description: 'Tin packing boxes and vacuum pouches', paidBy: 'Abhay Sawant' },
    { id: 'exp-4', date: '2026-07-01', category: 'ELECTRICITY', amount: 8400, description: 'MSEB factory electricity bill', paidBy: 'Abhay Sawant' }
  ];

  const workerPayments: WorkerPayment[] = [
    { id: 'pay-1', workerId: 'w-2', workerName: 'Anandi Naik', collectionId: 'col-1', date: '2026-07-02', amount: 168.00, method: 'UPI', transactionRef: 'UPI-6029384712', remarks: 'Paid immediately upon collection' }
  ];

  const notifications: Notification[] = [
    { id: 'n-1', title: 'New Worker Assignment', message: 'Rupali Shirodkar assigned 100 KG of raw cashew.', date: '2026-07-03', type: 'INFO', read: false, role: UserRole.ADMIN },
    { id: 'n-2', title: 'Low Stock Alert', message: 'Cashew Kernels W180 is below the safety stock of 500 KG (Current: 450 KG).', date: '2026-07-04', type: 'WARNING', read: false, role: UserRole.ADMIN },
    { id: 'n-3', title: 'Pending Collection', message: 'Sunita Gawade expected return date is approaching (06-07-2026).', date: '2026-07-04', type: 'INFO', read: false, role: UserRole.STAFF }
  ];

  return {
    users, workers, distributions, collections, stockItems, stockMovements,
    suppliers, supplierPurchases, customers, customerInvoices, expenses,
    workerPayments, notifications
  };
}

// Load data
function loadDB() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const fileData = fs.readFileSync(DB_FILE, 'utf-8');
      db = JSON.parse(fileData);
    } catch (e) {
      console.error('Error loading DB file, loading seeds', e);
      db = getSeedData();
      saveDB();
    }
  } else {
    db = getSeedData();
    saveDB();
  }
}

// Save data
export function saveDB() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error saving DB file', e);
  }
}

// Initial Load
loadDB();

// Database Operations Context
export const dbOps = {
  getUsers: () => db.users,
  getWorkers: () => db.workers,
  getDistributions: () => db.distributions,
  getCollections: () => db.collections,
  getStockItems: () => db.stockItems,
  getStockMovements: () => db.stockMovements,
  getSuppliers: () => db.suppliers,
  getSupplierPurchases: () => db.supplierPurchases,
  getCustomers: () => db.customers,
  getCustomerInvoices: () => db.customerInvoices,
  getExpenses: () => db.expenses,
  getWorkerPayments: () => db.workerPayments,
  getNotifications: () => db.notifications,

  // Worker ops
  addWorker: (worker: Omit<Worker, 'id'>) => {
    const newWorker: Worker = { ...worker, id: `w-${Date.now()}` };
    db.workers.push(newWorker);
    
    // Auto-create a user account for the worker
    const passwordPlaceholder = 'worker123';
    const email = `${newWorker.fullName.toLowerCase().replace(/\s+/g, '')}@konkancashew.com`;
    const newUser: User = {
      id: `u-${Date.now()}`,
      username: newWorker.phone, // Phone acts as username
      email,
      fullName: newWorker.fullName,
      role: UserRole.WORKER,
      workerId: newWorker.id
    };
    db.users.push(newUser);
    
    saveDB();
    return newWorker;
  },
  
  updateWorker: (id: string, updated: Partial<Worker>) => {
    const idx = db.workers.findIndex(w => w.id === id);
    if (idx !== -1) {
      db.workers[idx] = { ...db.workers[idx], ...updated } as Worker;
      // update associated user full name
      const userIdx = db.users.findIndex(u => u.workerId === id);
      if (userIdx !== -1) {
        db.users[userIdx].fullName = db.workers[idx].fullName;
      }
      saveDB();
      return db.workers[idx];
    }
    return null;
  },

  deleteWorker: (id: string) => {
    // Only Admin can do this (checked in server routes)
    db.workers = db.workers.filter(w => w.id !== id);
    db.users = db.users.filter(u => u.workerId !== id);
    saveDB();
    return true;
  },

  // Distribution
  addDistribution: (dist: Omit<CashewDistribution, 'id' | 'status' | 'receiptNumber'>) => {
    const receiptNumber = `REC-2026-${String(db.distributions.length + 1).padStart(3, '0')}`;
    const newDist: CashewDistribution = {
      ...dist,
      id: `d-${Date.now()}`,
      status: 'PENDING',
      receiptNumber
    };
    db.distributions.push(newDist);

    // Update Raw stock (subtraction)
    // Find first raw stock item to deduct
    const rawStock = db.stockItems.find(s => s.type === 'RAW');
    if (rawStock) {
      rawStock.quantityKg = Math.max(0, rawStock.quantityKg - dist.weightDistributed);
      rawStock.lastUpdated = new Date().toISOString().split('T')[0];
      
      // Stock movement log
      db.stockMovements.push({
        id: `m-${Date.now()}`,
        date: dist.date,
        stockItemId: rawStock.id,
        stockItemName: rawStock.name,
        type: 'OUT',
        quantityKg: dist.weightDistributed,
        description: `Distributed to ${dist.workerName}`,
        referenceId: newDist.id
      });
    }

    // Add notification
    db.notifications.push({
      id: `n-${Date.now()}`,
      title: 'New Cashew Distribution',
      message: `${dist.workerName} took ${dist.weightDistributed} KG raw cashew (Receipt: ${receiptNumber}).`,
      date: dist.date,
      type: 'INFO',
      read: false,
      role: UserRole.STAFF
    });

    saveDB();
    return newDist;
  },

  // Collection
  addCollection: (col: Omit<CashewCollection, 'id' | 'calculatedPayment' | 'paymentStatus' | 'amountPaid'>) => {
    const dist = db.distributions.find(d => d.id === col.distributionId);
    if (dist) {
      dist.status = 'COLLECTED';
    }

    const calculatedPayment = Number((col.weightReturned * dist!.rateApplied).toFixed(2));
    
    const newCol: CashewCollection = {
      ...col,
      id: `col-${Date.now()}`,
      calculatedPayment,
      paymentStatus: 'PENDING',
      amountPaid: 0
    };
    db.collections.push(newCol);

    // Update stocks
    // Shell/waste byproduct
    const byproduct = db.stockItems.find(s => s.type === 'BYPRODUCT');
    if (byproduct) {
      byproduct.quantityKg += col.wasteWeight;
      byproduct.lastUpdated = col.date;
    }
    // Clean cashew stock
    // Find matching grade item or default standard W240
    const gradeStock = db.stockItems.find(s => s.name.includes(col.qualityGrade)) || db.stockItems.find(s => s.id === 's-4');
    if (gradeStock) {
      gradeStock.quantityKg += col.weightReturned;
      gradeStock.lastUpdated = col.date;
      
      // stock movement
      db.stockMovements.push({
        id: `m-${Date.now()}`,
        date: col.date,
        stockItemId: gradeStock.id,
        stockItemName: gradeStock.name,
        type: 'IN',
        quantityKg: col.weightReturned,
        description: `Collected processed kernels from ${col.workerName}`,
        referenceId: newCol.id
      });
    }

    // Add notification
    db.notifications.push({
      id: `n-${Date.now()}`,
      title: 'Processed Cashew Received',
      message: `Received ${col.weightReturned} KG of ${col.qualityGrade} kernel from ${col.workerName}. Pending Pay: Rs. ${calculatedPayment}`,
      date: col.date,
      type: 'INFO',
      read: false,
      role: UserRole.ADMIN
    });

    saveDB();
    return newCol;
  },

  // Worker Payment
  payWorker: (payment: Omit<WorkerPayment, 'id'>) => {
    const newPay: WorkerPayment = { ...payment, id: `pay-${Date.now()}` };
    db.workerPayments.push(newPay);

    // Update collection status
    const col = db.collections.find(c => c.id === payment.collectionId);
    if (col) {
      col.amountPaid = Number((col.amountPaid + payment.amount).toFixed(2));
      if (col.amountPaid >= col.calculatedPayment) {
        col.paymentStatus = 'PAID';
      } else {
        col.paymentStatus = 'PARTIAL';
      }
    }

    // Add notification
    db.notifications.push({
      id: `n-${Date.now()}`,
      title: 'Worker Payment Completed',
      message: `Paid Rs. ${payment.amount} to ${payment.workerName} via ${payment.method}.`,
      date: payment.date,
      type: 'INFO',
      read: false,
      role: UserRole.ADMIN
    });

    saveDB();
    return newPay;
  },

  // Suppliers
  addSupplier: (supplier: Omit<Supplier, 'id' | 'totalPurchasedKg' | 'totalAmount' | 'amountPaid' | 'outstandingBalance'>) => {
    const newSup: Supplier = {
      ...supplier,
      id: `sup-${Date.now()}`,
      totalPurchasedKg: 0,
      totalAmount: 0,
      amountPaid: 0,
      outstandingBalance: 0
    };
    db.suppliers.push(newSup);
    saveDB();
    return newSup;
  },

  addSupplierPurchase: (purchase: Omit<SupplierPurchase, 'id' | 'totalAmount' | 'paymentStatus'>) => {
    const totalAmount = purchase.weightKg * purchase.ratePerKg;
    const paymentStatus = purchase.amountPaid >= totalAmount ? 'PAID' : (purchase.amountPaid > 0 ? 'PARTIAL' : 'PENDING');
    
    const newPur: SupplierPurchase = {
      ...purchase,
      id: `pur-${Date.now()}`,
      totalAmount,
      paymentStatus
    };
    db.supplierPurchases.push(newPur);

    // Update Supplier totals
    const sup = db.suppliers.find(s => s.id === purchase.supplierId);
    if (sup) {
      sup.totalPurchasedKg += purchase.weightKg;
      sup.totalAmount += totalAmount;
      sup.amountPaid += purchase.amountPaid;
      sup.outstandingBalance = sup.totalAmount - sup.amountPaid;
    }

    // Add raw cashew stock
    const rawStock = db.stockItems.find(s => s.type === 'RAW');
    if (rawStock) {
      rawStock.quantityKg += purchase.weightKg;
      rawStock.lastUpdated = purchase.date;
      
      db.stockMovements.push({
        id: `m-${Date.now()}`,
        date: purchase.date,
        stockItemId: rawStock.id,
        stockItemName: rawStock.name,
        type: 'IN',
        quantityKg: purchase.weightKg,
        description: `Purchased raw nuts from supplier ${purchase.supplierName}`
      });
    }

    saveDB();
    return newPur;
  },

  // Customers
  addCustomer: (customer: Omit<Customer, 'id' | 'totalOrdered' | 'totalPaid' | 'outstandingBalance'>) => {
    const newCus: Customer = {
      ...customer,
      id: `cus-${Date.now()}`,
      totalOrdered: 0,
      totalPaid: 0,
      outstandingBalance: 0
    };
    db.customers.push(newCus);
    saveDB();
    return newCus;
  },

  addCustomerInvoice: (invoice: Omit<CustomerInvoice, 'id' | 'invoiceNumber' | 'subtotal' | 'gstAmount' | 'totalAmount' | 'paymentStatus'>) => {
    const subtotal = invoice.items.reduce((sum, item) => sum + item.total, 0);
    const gstAmount = Number(((subtotal * invoice.gstPercent) / 100).toFixed(2));
    const totalAmount = Number((subtotal + gstAmount + invoice.transportCharge - invoice.discount).toFixed(2));
    const paymentStatus = invoice.amountPaid >= totalAmount ? 'PAID' : (invoice.amountPaid > 0 ? 'PARTIAL' : 'PENDING');
    
    const invoiceNumber = `INV-2026-${String(db.customerInvoices.length + 43).padStart(3, '0')}`;
    const newInv: CustomerInvoice = {
      ...invoice,
      id: `inv-${Date.now()}`,
      invoiceNumber,
      subtotal,
      gstAmount,
      totalAmount,
      paymentStatus
    };
    db.customerInvoices.push(newInv);

    // Update Customer stats
    const cus = db.customers.find(c => c.id === invoice.customerId);
    if (cus) {
      cus.totalOrdered += totalAmount;
      cus.totalPaid += invoice.amountPaid;
      cus.outstandingBalance = cus.totalOrdered - cus.totalPaid;
    }

    // Deduct cleaned stocks
    invoice.items.forEach(item => {
      const stockItem = db.stockItems.find(s => s.id === item.productId || s.name.includes(item.productName));
      if (stockItem) {
        stockItem.quantityKg = Math.max(0, stockItem.quantityKg - item.quantityKg);
        stockItem.lastUpdated = invoice.date;

        db.stockMovements.push({
          id: `m-${Date.now()}`,
          date: invoice.date,
          stockItemId: stockItem.id,
          stockItemName: stockItem.name,
          type: 'OUT',
          quantityKg: item.quantityKg,
          description: `Sold to customer ${invoice.customerName} via invoice ${invoiceNumber}`
        });
      }
    });

    saveDB();
    return newInv;
  },

  // Expenses
  addExpense: (expense: Omit<Expense, 'id'>) => {
    const newExp: Expense = { ...expense, id: `exp-${Date.now()}` };
    db.expenses.push(newExp);
    saveDB();
    return newExp;
  },

  // Notifications
  markNotificationRead: (id: string) => {
    const n = db.notifications.find(not => not.id === id);
    if (n) {
      n.read = true;
      saveDB();
    }
  },

  // Business Analytics Dashboard Summary
  getBusinessSummary: (): BusinessSummary => {
    const rawStock = db.stockItems.filter(s => s.type === 'RAW').reduce((sum, s) => sum + s.quantityKg, 0);
    const cleanStock = db.stockItems.filter(s => s.type === 'PROCESSED_KERNEL').reduce((sum, s) => sum + s.quantityKg, 0);
    
    // Today distributions/collections (mocked to today which is 2026-07-04 in our current metadata)
    const todayStr = '2026-07-04';
    const todayDist = db.distributions.filter(d => d.date === todayStr).reduce((sum, d) => sum + d.weightDistributed, 0);
    const todayCol = db.collections.filter(c => c.date === todayStr).reduce((sum, c) => sum + c.weightReturned, 0);
    
    const pendingPayments = db.collections.filter(c => c.paymentStatus !== 'PAID')
      .reduce((sum, c) => sum + (c.calculatedPayment - c.amountPaid), 0);
      
    const totalRev = db.customerInvoices.reduce((sum, i) => sum + i.totalAmount, 0);
    
    return {
      totalRawStockKg: rawStock,
      totalCleanStockKg: cleanStock,
      todayDistributionKg: todayDist || 150, // default placeholder if empty
      todayCollectionKg: todayCol || 35, // default placeholder if empty
      pendingPaymentsAmount: Number(pendingPayments.toFixed(2)),
      totalRevenue: totalRev,
      totalWorkers: db.workers.length,
      totalSuppliers: db.suppliers.length,
      totalCustomers: db.customers.length
    };
  }
};
