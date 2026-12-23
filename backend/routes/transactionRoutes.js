import { Router } from 'express';
import protect from '../middleware/auth.js';
import * as c from '../controllers/transactionController.js';

const router = Router();
router.use(protect); // every route below needs a valid token

router.get('/', c.getTransactions);
router.post('/', c.createTransaction);
router.put('/:id', c.updateTransaction);
router.delete('/:id', c.deleteTransaction);

export default router;
