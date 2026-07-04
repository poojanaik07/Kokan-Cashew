import express from 'express';
import * as path from 'path';
import { createServer as createViteServer } from 'vite';
import { dbOps } from './src/server/db.js';
import { UserRole } from './src/types.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// API Authentication Helper (Simulated JWT via Bearer token or custom header)
// Tokens are: 'token-admin', 'token-staff', 'token-worker1', 'token-worker2'
app.use((req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    const users = dbOps.getUsers();
    
    let matchedUser = null;
    if (token === 'token-admin') matchedUser = users.find(u => u.role === UserRole.ADMIN);
    else if (token === 'token-staff') matchedUser = users.find(u => u.role === UserRole.STAFF);
    else if (token.startsWith('token-worker-')) {
      const workerId = token.substring(13);
      matchedUser = users.find(u => u.workerId === workerId);
    } else {
      // Find matching username (which is phone number for newly created workers)
      matchedUser = users.find(u => u.id === token || u.username === token);
    }

    if (matchedUser) {
      (req as any).user = matchedUser;
    }
  }
  next();
});

// Middleware to check authentication
function requireAuth(roles?: UserRole[]) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const user = (req as any).user;
    if (!user) {
       res.status(401).json({ error: 'Unauthorized. Please login.' });
       return;
    }
    if (roles && !roles.includes(user.role)) {
       res.status(403).json({ error: 'Forbidden. Insufficient permissions.' });
       return;
    }
    next();
  };
}

// Auth API Endpoints
app.post('/api/auth/login', (req, res) => {
  const { username, role } = req.body;
  const users = dbOps.getUsers();
  
  // Find user by username or phone
  let user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.role === role);
  
  // Also check if they matches worker phone
  if (!user && role === UserRole.WORKER) {
    const workers = dbOps.getWorkers();
    const worker = workers.find(w => w.phone === username);
    if (worker) {
      user = users.find(u => u.workerId === worker.id);
    }
  }

  if (user) {
    let token = '';
    if (user.role === UserRole.ADMIN) token = 'token-admin';
    else if (user.role === UserRole.STAFF) token = 'token-staff';
    else if (user.role === UserRole.WORKER) token = `token-worker-${user.workerId}`;

    res.json({
      user,
      token
    });
  } else {
    res.status(401).json({ error: 'Invalid login details. Please verify and try again.' });
  }
});

app.get('/api/auth/me', (req, res) => {
  const user = (req as any).user;
  if (user) {
    res.json({ user });
  } else {
    res.status(401).json({ error: 'Not authenticated' });
  }
});

// Workers Endpoints
app.get('/api/workers', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getWorkers());
});

app.post('/api/workers', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  try {
    const newWorker = dbOps.addWorker(req.body);
    res.status(211).json(newWorker);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.put('/api/workers/:id', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const updated = dbOps.updateWorker(req.params.id, req.body);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Worker not found' });
  }
});

app.delete('/api/workers/:id', requireAuth([UserRole.ADMIN]), (req, res) => {
  dbOps.deleteWorker(req.params.id);
  res.json({ success: true });
});

// Distributions Endpoints
app.get('/api/distributions', requireAuth([UserRole.ADMIN, UserRole.STAFF, UserRole.WORKER]), (req, res) => {
  const user = (req as any).user;
  const dists = dbOps.getDistributions();
  
  if (user.role === UserRole.WORKER) {
    // Filter only this worker's assignments
    res.json(dists.filter(d => d.workerId === user.workerId));
  } else {
    res.json(dists);
  }
});

app.post('/api/distributions', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newDist = dbOps.addDistribution(req.body);
  res.status(211).json(newDist);
});

// Collections Endpoints
app.get('/api/collections', requireAuth([UserRole.ADMIN, UserRole.STAFF, UserRole.WORKER]), (req, res) => {
  const user = (req as any).user;
  const cols = dbOps.getCollections();
  
  if (user.role === UserRole.WORKER) {
    res.json(cols.filter(c => c.workerId === user.workerId));
  } else {
    res.json(cols);
  }
});

app.post('/api/collections', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newCol = dbOps.addCollection(req.body);
  res.status(211).json(newCol);
});

// Stock & Movements Endpoints
app.get('/api/stock', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getStockItems());
});

app.get('/api/stock/movements', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getStockMovements());
});

// Suppliers Endpoints
app.get('/api/suppliers', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getSuppliers());
});

app.post('/api/suppliers', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newSup = dbOps.addSupplier(req.body);
  res.status(211).json(newSup);
});

app.get('/api/suppliers/purchases', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getSupplierPurchases());
});

app.post('/api/suppliers/purchases', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newPur = dbOps.addSupplierPurchase(req.body);
  res.status(211).json(newPur);
});

// Customers Endpoints
app.get('/api/customers', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getCustomers());
});

app.post('/api/customers', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newCus = dbOps.addCustomer(req.body);
  res.status(211).json(newCus);
});

app.get('/api/customers/invoices', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getCustomerInvoices());
});

app.post('/api/customers/invoices', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newInv = dbOps.addCustomerInvoice(req.body);
  res.status(211).json(newInv);
});

// Expenses Endpoints
app.get('/api/expenses', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getExpenses());
});

app.post('/api/expenses', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newExp = dbOps.addExpense(req.body);
  res.status(211).json(newExp);
});

// Worker Payments
app.get('/api/worker-payments', requireAuth([UserRole.ADMIN, UserRole.STAFF, UserRole.WORKER]), (req, res) => {
  const user = (req as any).user;
  const pays = dbOps.getWorkerPayments();
  if (user.role === UserRole.WORKER) {
    res.json(pays.filter(p => p.workerId === user.workerId));
  } else {
    res.json(pays);
  }
});

app.post('/api/worker-payments', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  const newPay = dbOps.payWorker(req.body);
  res.status(211).json(newPay);
});

// Notifications
app.get('/api/notifications', requireAuth(), (req, res) => {
  const user = (req as any).user;
  const notes = dbOps.getNotifications();
  if (user.role === UserRole.WORKER) {
    res.json(notes.filter(n => n.workerId === user.workerId));
  } else if (user.role === UserRole.STAFF) {
    res.json(notes.filter(n => n.role === UserRole.STAFF || !n.role));
  } else {
    res.json(notes);
  }
});

app.post('/api/notifications/read/:id', requireAuth(), (req, res) => {
  dbOps.markNotificationRead(req.params.id);
  res.json({ success: true });
});

// Dashboard Summary
app.get('/api/dashboard/summary', requireAuth([UserRole.ADMIN, UserRole.STAFF]), (req, res) => {
  res.json(dbOps.getBusinessSummary());
});

// Vite Middleware & Routing Static files Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Error starting server', err);
});
