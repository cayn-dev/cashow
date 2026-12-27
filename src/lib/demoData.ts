import type { Transaction, SavingsGoal } from '@/types/finance';
import type { BankAccount } from '@/hooks/useBankAccounts';

/** A single, explicitly fictional household. Never seeded into a cloud account. */
export function createDemoData(now = new Date()) {
  const date = (day: number) => new Date(now.getFullYear(), now.getMonth(), Math.min(day, now.getDate()), 12);
  const accountId = 'demo-current';
  const entries: [number, string, string, number][] = [
    [2, 'Affitto', 'rent', 650], [5, 'Spesa supermercato', 'groceries', 86.4],
    [8, 'Abbonamento trasporti', 'transport', 39], [12, 'Bolletta luce', 'bills', 74.6],
    [17, 'Pranzo con colleghi', 'restaurant', 24], [21, 'Spesa supermercato', 'groceries', 65.5],
    [24, 'Farmacia', 'pharmacy', 18],
  ];
  const transactions: Transaction[] = [
    { id:'demo-salary', type:'income', amount:2150, category:'salary', description:'Stipendio netto · dati demo', date:date(1), paymentMethod:'transfer', recurrence:'none', isSalary:true, bankAccountId:accountId },
    ...entries.map(([day, description, category, amount], i): Transaction => ({id:`demo-expense-${i}`, type:'expense', amount, category, description, date:date(day), paymentMethod:category==='rent'?'transfer':'card', recurrence:'none', bankAccountId:accountId})),
  ];
  transactions.sort((a,b)=>b.date.getTime()-a.date.getTime() || a.id.localeCompare(b.id));
  const goals: SavingsGoal[] = [{ id:'demo-emergency', name:'Fondo emergenze · demo', targetAmount:5000, currentAmount:2000, emoji:'🛟', createdAt:date(1) }];
  const accounts: BankAccount[] = [
    {id:accountId,name:'Conto quotidiano · demo',type:'checking',bank_name:null,icon:'landmark',color:'#8a8a8a',initial_balance:500,current_balance:1692.5,currency:'EUR',is_active:true},
    {id:'demo-savings',name:'Fondo emergenze · demo',type:'savings',bank_name:null,icon:'piggy-bank',color:'#8a8a8a',initial_balance:2000,current_balance:2000,currency:'EUR',is_active:true},
  ];
  return {transactions, savingsGoals:goals, accounts, monthlySalary:2150, monthlyIncome:2150, monthlyExpenses:957.5, monthlyBalance:1192.5};
}

export function seedGuestDemo(storage: Pick<Storage, 'getItem'|'setItem'> = localStorage, now = new Date()) {
  // Any previous data (even explicitly empty data after erasure) belongs to the user.
  if (storage.getItem('finance_data') || storage.getItem('finance_initialized')) return false;
  const demo = createDemoData(now);
  storage.setItem('finance_data', JSON.stringify({transactions:demo.transactions,savingsGoals:demo.savingsGoals,monthlySalary:demo.monthlySalary,version:2,lastUpdated:now.toISOString()}));
  storage.setItem('finance_initialized','true');
  if (!storage.getItem('finance_local_accounts')) storage.setItem('finance_local_accounts',JSON.stringify(demo.accounts));
  storage.setItem('finance_demo_seeded','true');
  return true;
}

export function accountBalances(accounts: BankAccount[], transactions: Transaction[]): BankAccount[] {
  return accounts.map(account=>({...account,current_balance: Math.round((account.initial_balance + transactions.filter(t=>t.bankAccountId===account.id).reduce((s,t)=>s+(t.type==='income'?t.amount:-t.amount),0))*100)/100}));
}
