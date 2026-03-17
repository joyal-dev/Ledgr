const defaultCategories = [
  {
    id: "food",
    name: "Food",
    icon: "🍽️",
    color: "#f59e0b",
    subs: ["Dining", "Groceries"],
  },
  {
    id: "transport",
    name: "Transport",
    icon: "🚌",
    color: "#0ea5e9",
    subs: ["Fuel", "Transit", "Ride Share"],
  },
  {
    id: "bills",
    name: "Bills",
    icon: "🧾",
    color: "#f97316",
    subs: ["Electricity", "Water", "Internet"],
  },
  {
    id: "shopping",
    name: "Shopping",
    icon: "🛍️",
    color: "#ec4899",
    subs: ["Clothing", "Home", "Gifts"],
  },
  {
    id: "entertainment",
    name: "Entertainment",
    icon: "🎬",
    color: "#8b5cf6",
    subs: ["Movies", "Games", "Events"],
  },
  {
    id: "health",
    name: "Health",
    icon: "💊",
    color: "#22c55e",
    subs: ["Pharmacy", "Doctor", "Fitness"],
  },
  {
    id: "education",
    name: "Education",
    icon: "📚",
    color: "#14b8a6",
    subs: ["Courses", "Books", "Workshops"],
  },
  {
    id: "investments",
    name: "Investments",
    icon: "📈",
    color: "#0f766e",
    subs: ["Stocks", "Mutual Funds", "Crypto"],
  },
  {
    id: "subscriptions",
    name: "Subscriptions",
    icon: "🔁",
    color: "#6366f1",
    subs: ["Streaming", "Software", "Memberships"],
  },
  {
    id: "savings",
    name: "Savings",
    icon: "💰",
    color: "#16a34a",
    subs: ["Emergency", "Travel", "Major Purchase"],
  },
];

const incomeCategories = [
  { id: "salary", name: "Salary" },
  { id: "freelance", name: "Freelance" },
  { id: "investments", name: "Investments" },
  { id: "other", name: "Other income" },
];

const currencies = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "CAD"];

const storageKey = "ledgr.data.v3";

const state = {
  type: "expense",
  month: "",
  entries: [],
  categories: [],
  budgets: {
    monthly: 0,
    savingsGoal: 0,
    byCategory: {},
  },
  subscriptions: [],
  bills: [],
  goals: [],
  editId: null,
  notifyCache: {},
};

const elements = {
  monthPicker: document.getElementById("monthPicker"),
  summaryCurrency: document.getElementById("summaryCurrency"),
  openCategories: document.getElementById("openCategories"),
  openBudgets: document.getElementById("openBudgets"),
  openSubscriptions: document.getElementById("openSubscriptions"),
  openBills: document.getElementById("openBills"),
  openGoals: document.getElementById("openGoals"),
  clearData: document.getElementById("clearData"),
  incomeTotal: document.getElementById("incomeTotal"),
  expenseTotal: document.getElementById("expenseTotal"),
  remainingBudget: document.getElementById("remainingBudget"),
  savingsProgress: document.getElementById("savingsProgress"),
  insightText: document.getElementById("insightText"),
  entryForm: document.getElementById("entryForm"),
  amount: document.getElementById("amount"),
  currency: document.getElementById("currency"),
  category: document.getElementById("category"),
  subcategory: document.getElementById("subcategory"),
  paymentMethod: document.getElementById("paymentMethod"),
  date: document.getElementById("date"),
  notes: document.getElementById("notes"),
  tags: document.getElementById("tags"),
  location: document.getElementById("location"),
  recurrence: document.getElementById("recurrence"),
  receipt: document.getElementById("receipt"),
  receiptPreview: document.getElementById("receiptPreview"),
  budgetSummary: document.getElementById("budgetSummary"),
  budgetList: document.getElementById("budgetList"),
  subscriptionSummary: document.getElementById("subscriptionSummary"),
  subscriptionList: document.getElementById("subscriptionList"),
  billSummary: document.getElementById("billSummary"),
  billList: document.getElementById("billList"),
  goalSummary: document.getElementById("goalSummary"),
  goalList: document.getElementById("goalList"),
  entryTable: document.getElementById("entryTable"),
  filterType: document.getElementById("filterType"),
  filterCategory: document.getElementById("filterCategory"),
  filterCurrency: document.getElementById("filterCurrency"),
  pieChart: document.getElementById("pieChart"),
  lineChart: document.getElementById("lineChart"),
  barChart: document.getElementById("barChart"),
  categoryModal: document.getElementById("categoryModal"),
  categoryList: document.getElementById("categoryList"),
  categoryForm: document.getElementById("categoryForm"),
  categoryName: document.getElementById("categoryName"),
  categoryIcon: document.getElementById("categoryIcon"),
  categoryColor: document.getElementById("categoryColor"),
  subcategoryNames: document.getElementById("subcategoryNames"),
  closeCategories: document.getElementById("closeCategories"),
  closeCategoriesTop: document.getElementById("closeCategoriesTop"),
  budgetModal: document.getElementById("budgetModal"),
  budgetForm: document.getElementById("budgetForm"),
  monthlyBudget: document.getElementById("monthlyBudget"),
  savingsGoal: document.getElementById("savingsGoal"),
  budgetCategory: document.getElementById("budgetCategory"),
  budgetAmount: document.getElementById("budgetAmount"),
  closeBudgets: document.getElementById("closeBudgets"),
  subscriptionModal: document.getElementById("subscriptionModal"),
  subscriptionForm: document.getElementById("subscriptionForm"),
  subscriptionName: document.getElementById("subscriptionName"),
  subscriptionAmount: document.getElementById("subscriptionAmount"),
  subscriptionCurrency: document.getElementById("subscriptionCurrency"),
  subscriptionRenewal: document.getElementById("subscriptionRenewal"),
  subscriptionCycle: document.getElementById("subscriptionCycle"),
  subscriptionLastUsed: document.getElementById("subscriptionLastUsed"),
  closeSubscriptions: document.getElementById("closeSubscriptions"),
  billModal: document.getElementById("billModal"),
  billForm: document.getElementById("billForm"),
  billName: document.getElementById("billName"),
  billAmount: document.getElementById("billAmount"),
  billCurrency: document.getElementById("billCurrency"),
  billDue: document.getElementById("billDue"),
  billStatus: document.getElementById("billStatus"),
  billCalendar: document.getElementById("billCalendar"),
  closeBills: document.getElementById("closeBills"),
  closeBillsTop: document.getElementById("closeBillsTop"),
  goalModal: document.getElementById("goalModal"),
  goalForm: document.getElementById("goalForm"),
  goalName: document.getElementById("goalName"),
  goalTarget: document.getElementById("goalTarget"),
  goalCurrent: document.getElementById("goalCurrent"),
  goalDate: document.getElementById("goalDate"),
  goalCurrency: document.getElementById("goalCurrency"),
  closeGoals: document.getElementById("closeGoals"),
  confirmModal: document.getElementById("confirmModal"),
  confirmCancel: document.getElementById("confirmCancel"),
  confirmOk: document.getElementById("confirmOk"),
  editModal: document.getElementById("editModal"),
  editForm: document.getElementById("editForm"),
  editAmount: document.getElementById("editAmount"),
  editCurrency: document.getElementById("editCurrency"),
  editCategory: document.getElementById("editCategory"),
  editSubcategory: document.getElementById("editSubcategory"),
  editPayment: document.getElementById("editPayment"),
  editDate: document.getElementById("editDate"),
  editNotes: document.getElementById("editNotes"),
  editTags: document.getElementById("editTags"),
  editLocation: document.getElementById("editLocation"),
  editRecurrence: document.getElementById("editRecurrence"),
  closeEdit: document.getElementById("closeEdit"),
  rowTemplate: document.getElementById("rowTemplate"),
  typeButtons: document.querySelectorAll(".seg"),
};
const formatCurrency = (value, currency) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);

const notifyOnce = (key, title, body) => {
  if (!("Notification" in window)) return;
  if (state.notifyCache[key]) return;
  if (Notification.permission === "granted") {
    new Notification(title, { body });
    state.notifyCache[key] = true;
  } else if (Notification.permission === "default") {
    Notification.requestPermission();
  }
};

const setMonth = (value) => {
  state.month = value;
  elements.monthPicker.value = value;
};

const today = new Date();
const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
setMonth(currentMonth);

const todayValue = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
elements.date.value = todayValue;

const normalizeCategoryId = (value, fallback) => {
  const base = (value || fallback || "category").toLowerCase().trim().replace(/\s+/g, "-");
  return base || "category";
};

const ensureUniqueCategoryId = (baseId) => {
  let id = baseId;
  let counter = 2;
  while (state.categories.some((cat) => cat.id === id)) {
    id = `${baseId}-${counter}`;
    counter += 1;
  }
  return id;
};

const normalizeSubcategories = (subs) => {
  const normalized = Array.isArray(subs)
    ? subs.map((sub) => String(sub).trim()).filter(Boolean)
    : [];
  return normalized.length ? normalized : ["General"];
};

const normalizeCategories = (categories) => {
  const usedIds = new Set();
  return categories.map((cat, index) => {
    const name = String(cat.name || `Category ${index + 1}`).trim();
    const baseId = normalizeCategoryId(cat.id, name);
    let id = baseId;
    let counter = 2;
    while (usedIds.has(id)) {
      id = `${baseId}-${counter}`;
      counter += 1;
    }
    usedIds.add(id);
    return {
      id,
      name,
      icon: cat.icon || "⭐",
      color: cat.color || "#d97706",
      subs: normalizeSubcategories(cat.subs),
    };
  });
};

const saveData = () => {
  const payload = {
    entries: state.entries,
    categories: state.categories,
    budgets: state.budgets,
    subscriptions: state.subscriptions,
    bills: state.bills,
    goals: state.goals,
  };
  localStorage.setItem(storageKey, JSON.stringify(payload));
};

const loadData = () => {
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    state.categories = normalizeCategories(defaultCategories);
    return;
  }
  const parsed = JSON.parse(raw);
  state.entries = parsed.entries || [];
  state.categories = normalizeCategories(parsed.categories || defaultCategories);
  state.budgets = parsed.budgets || state.budgets;
  state.subscriptions = parsed.subscriptions || [];
  state.bills = parsed.bills || [];
  state.goals = parsed.goals || [];
};

const getMonthEntries = () => {
  const base = state.entries.filter((item) => item.date.startsWith(state.month));
  const recurring = state.entries
    .filter((item) => item.recurrence !== "none")
    .flatMap((item) => buildRecurringEntries(item));

  const combined = [...base, ...recurring]
    .filter((item) => item.date.startsWith(state.month))
    .sort((a, b) => b.date.localeCompare(a.date));

  const unique = new Map();
  combined.forEach((entry) => {
    unique.set(entry.instanceId || entry.id, entry);
  });
  return Array.from(unique.values());
};

const buildRecurringEntries = (entry) => {
  if (entry.recurrence === "none") return [];
  const occurrences = [];
  const start = new Date(entry.date);
  const end = new Date(`${state.month}-28`);
  const cursor = new Date(start);

  while (cursor <= end) {
    const dateStr = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(
      cursor.getDate(),
    ).padStart(2, "0")}`;

    occurrences.push({
      ...entry,
      instanceId: `${entry.id}-${dateStr}`,
      date: dateStr,
      virtual: dateStr !== entry.date,
    });

    if (entry.recurrence === "weekly") {
      cursor.setDate(cursor.getDate() + 7);
    } else if (entry.recurrence === "monthly") {
      cursor.setMonth(cursor.getMonth() + 1);
    } else if (entry.recurrence === "yearly") {
      cursor.setFullYear(cursor.getFullYear() + 1);
    } else {
      break;
    }
  }

  return occurrences;
};
const buildCurrencyOptions = () => {
  elements.summaryCurrency.innerHTML = "";
  elements.currency.innerHTML = "";
  elements.editCurrency.innerHTML = "";
  elements.subscriptionCurrency.innerHTML = "";
  elements.billCurrency.innerHTML = "";
  elements.goalCurrency.innerHTML = "";
  elements.filterCurrency.innerHTML = '<option value="all">All currencies</option>';

  currencies.forEach((code) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    elements.summaryCurrency.append(option);

    const formOption = option.cloneNode(true);
    elements.currency.append(formOption);

    const editOption = option.cloneNode(true);
    elements.editCurrency.append(editOption);

    const subOption = option.cloneNode(true);
    elements.subscriptionCurrency.append(subOption);

    const billOption = option.cloneNode(true);
    elements.billCurrency.append(billOption);

    const goalOption = option.cloneNode(true);
    elements.goalCurrency.append(goalOption);

    const filterOption = option.cloneNode(true);
    elements.filterCurrency.append(filterOption);
  });
};

const buildCategoryOptions = (type, categorySelect, subcategorySelect) => {
  categorySelect.innerHTML = "";

  if (type === "income") {
    incomeCategories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = cat.name;
      categorySelect.append(option);
    });

    if (subcategorySelect) {
      subcategorySelect.innerHTML = "";
      const option = document.createElement("option");
      option.value = "General";
      option.textContent = "General";
      subcategorySelect.append(option);
      subcategorySelect.disabled = true;
    }
    return;
  }

  const categories = state.categories;
  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = `${cat.icon} ${cat.name}`;
    categorySelect.append(option);
  });

  if (subcategorySelect) {
    subcategorySelect.disabled = false;
    updateSubcategories(categorySelect.value, subcategorySelect);
  }
};

const updateSubcategories = (categoryId, subcategorySelect) => {
  const cat = state.categories.find((c) => c.id === categoryId);
  const subs = normalizeSubcategories(cat ? cat.subs : []);
  subcategorySelect.innerHTML = "";
  subs.forEach((sub) => {
    const option = document.createElement("option");
    option.value = sub;
    option.textContent = sub;
    subcategorySelect.append(option);
  });
};

const updateTypeButtons = () => {
  elements.typeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.type === state.type);
  });
};

const getCategoryLabel = (entry) => {
  if (entry.type === "income") {
    const cat = incomeCategories.find((c) => c.id === entry.categoryId);
    return cat ? cat.name : "Income";
  }
  const cat = state.categories.find((c) => c.id === entry.categoryId);
  return cat ? cat.name : "Expense";
};

const renderSummary = (items) => {
  const currency = elements.summaryCurrency.value;
  const scoped = items.filter((t) => t.currency === currency);
  const totals = computeTotals(scoped);

  elements.incomeTotal.textContent = formatCurrency(totals.income, currency);
  elements.expenseTotal.textContent = formatCurrency(totals.expense, currency);

  const remaining = Math.max(0, state.budgets.monthly - totals.expense);
  elements.remainingBudget.textContent = formatCurrency(remaining, currency);

  const savings = state.budgets.savingsGoal
    ? Math.min(100, Math.round((totals.net / state.budgets.savingsGoal) * 100))
    : 0;
  elements.savingsProgress.textContent = `${Math.max(0, savings)}%`;

  renderInsight(scoped, currency);
};

const renderInsight = (items, currency) => {
  const thisMonth = items.filter((t) => t.type === "expense");
  const prevMonthDate = new Date(`${state.month}-01`);
  prevMonthDate.setMonth(prevMonthDate.getMonth() - 1);
  const prevMonth = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, "0")}`;
  const prevItems = state.entries
    .filter((t) => t.currency === currency)
    .filter((t) => t.type === "expense")
    .filter((t) => t.date.startsWith(prevMonth));

  const totalThis = thisMonth.reduce((sum, t) => sum + t.amount, 0);
  const totalPrev = prevItems.reduce((sum, t) => sum + t.amount, 0);

  if (totalPrev > 0) {
    const diff = ((totalThis - totalPrev) / totalPrev) * 100;
    const direction = diff >= 0 ? "more" : "less";
    elements.insightText.textContent = `You spent ${Math.abs(Math.round(diff))}% ${direction} than last month.`;
  } else {
    elements.insightText.textContent = "No previous month data yet. Add more entries to unlock insights.";
  }
};

const computeTotals = (items) => {
  const income = items.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const expense = items.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  return { income, expense, net: income - expense };
};

const renderBudgets = (items) => {
  const currency = elements.summaryCurrency.value;
  const expenses = items.filter((t) => t.type === "expense" && t.currency === currency);
  const totalsByCat = {};
  expenses.forEach((t) => {
    totalsByCat[t.categoryId] = (totalsByCat[t.categoryId] || 0) + t.amount;
  });

  elements.budgetList.innerHTML = "";
  const monthlyRemaining = Math.max(0, state.budgets.monthly - expenses.reduce((sum, t) => sum + t.amount, 0));
  elements.budgetSummary.textContent = `${formatCurrency(monthlyRemaining, currency)} remaining`;

  state.categories.forEach((cat) => {
    const budget = state.budgets.byCategory[cat.id] || 0;
    if (!budget) return;
    const spent = totalsByCat[cat.id] || 0;
    const percent = Math.min(100, Math.round((spent / budget) * 100));

    const item = document.createElement("div");
    item.className = "budget-item";

    const label = document.createElement("div");
    label.textContent = `${cat.icon} ${cat.name}`;

    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("span");
    fill.style.width = `${percent}%`;
    fill.style.background = percent >= 100 ? "#b91c1c" : "linear-gradient(90deg, #fdba74, #d97706)";
    bar.append(fill);

    const amount = document.createElement("div");
    amount.textContent = `${formatCurrency(spent, currency)} / ${formatCurrency(budget, currency)}`;

    item.append(label, bar, amount);
    elements.budgetList.append(item);
  });

  if (!elements.budgetList.children.length) {
    elements.budgetList.innerHTML = '<div class="row-meta">Set category budgets to see progress.</div>';
  }
};
const renderSubscriptions = () => {
  elements.subscriptionList.innerHTML = "";
  const todayDate = new Date();
  elements.subscriptionSummary.textContent = `${state.subscriptions.length} active`;
  const upcomingCount = state.subscriptions.filter((sub) => {
    const diff = Math.ceil((new Date(sub.renewalDate) - todayDate) / 86400000);
    return diff >= 0 && diff <= 7;
  }).length;
  const overdueCount = state.subscriptions.filter(
    (sub) => Math.ceil((new Date(sub.renewalDate) - todayDate) / 86400000) < 0,
  ).length;
  if (upcomingCount || overdueCount) {
    notifyOnce(
      `subs-${state.month}`,
      "Subscription reminders",
      `${overdueCount} overdue • ${upcomingCount} due in 7 days`,
    );
  }

  if (!state.subscriptions.length) {
    elements.subscriptionList.innerHTML = '<div class="row-meta">Add subscriptions to track renewals.</div>';
    return;
  }

  state.subscriptions.forEach((sub) => {
    const diff = Math.ceil((new Date(sub.renewalDate) - todayDate) / 86400000);
    const unused = sub.lastUsed ? Math.ceil((todayDate - new Date(sub.lastUsed)) / 86400000) > 30 : false;
    const row = document.createElement("div");
    row.className = "stack-item";
    if (diff < 0) row.classList.add("danger");
    else if (diff <= 7) row.classList.add("warn");

    const left = document.createElement("div");
    left.className = "stack-left";
    const title = document.createElement("div");
    title.className = "stack-title";
    title.textContent = sub.name;
    const meta = document.createElement("div");
    meta.className = "stack-meta";
    meta.textContent = `Renews ${sub.renewalDate} • ${sub.cycle} • ${unused ? "Unused" : "Active"}`;
    left.append(title, meta);

    const right = document.createElement("div");
    right.className = "stack-value";
    right.textContent = formatCurrency(sub.amount, sub.currency);

    const remove = document.createElement("button");
    remove.className = "row-btn delete";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      state.subscriptions = state.subscriptions.filter((item) => item.id !== sub.id);
      saveData();
      renderSubscriptions();
    });

    row.append(left, right, remove);
    elements.subscriptionList.append(row);
  });
};

const renderBills = () => {
  elements.billList.innerHTML = "";
  const todayDate = new Date();
  const upcoming = state.bills.filter((bill) => {
    if (bill.status === "paid") return false;
    const diff = (new Date(bill.dueDate) - todayDate) / 86400000;
    return diff >= 0 && diff <= 5;
  });
  const overdue = state.bills.filter(
    (bill) => bill.status !== "paid" && new Date(bill.dueDate) < todayDate,
  );
  elements.billSummary.textContent = `${upcoming.length} upcoming`;
  if (upcoming.length || overdue.length) {
    notifyOnce(
      `bills-${state.month}`,
      "Bill reminders",
      `${overdue.length} overdue • ${upcoming.length} due in 5 days`,
    );
  }

  if (!state.bills.length) {
    elements.billList.innerHTML = '<div class="row-meta">Add bills to track reminders.</div>';
    return;
  }

  state.bills.forEach((bill) => {
    const diff = Math.ceil((new Date(bill.dueDate) - todayDate) / 86400000);
    const row = document.createElement("div");
    row.className = "stack-item";
    if (bill.status !== "paid" && diff < 0) row.classList.add("danger");
    else if (bill.status !== "paid" && diff <= 5) row.classList.add("warn");

    const left = document.createElement("div");
    left.className = "stack-left";
    const title = document.createElement("div");
    title.className = "stack-title";
    title.textContent = bill.name;
    const meta = document.createElement("div");
    meta.className = "stack-meta";
    meta.textContent = `Due ${bill.dueDate} • ${bill.status}`;
    left.append(title, meta);

    const right = document.createElement("div");
    right.className = "stack-value";
    right.textContent = formatCurrency(bill.amount, bill.currency);

    const remove = document.createElement("button");
    remove.className = "row-btn delete";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      state.bills = state.bills.filter((item) => item.id !== bill.id);
      saveData();
      renderBills();
      renderBillCalendar();
    });

    row.append(left, right, remove);
    elements.billList.append(row);
  });
};

const renderGoals = () => {
  elements.goalList.innerHTML = "";
  elements.goalSummary.textContent = `${state.goals.length} goals`;

  if (!state.goals.length) {
    elements.goalList.innerHTML = '<div class="row-meta">Add a goal to track savings.</div>';
    return;
  }

  state.goals.forEach((goal) => {
    const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));
    const monthsLeft = Math.max(1, Math.ceil((new Date(goal.targetDate) - new Date()) / 2592000000));
    const remaining = Math.max(0, goal.target - goal.current);
    const monthlyNeeded = remaining > 0 ? remaining / monthsLeft : 0;

    const row = document.createElement("div");
    row.className = "stack-item";

    const left = document.createElement("div");
    left.className = "stack-left";
    const title = document.createElement("div");
    title.className = "stack-title";
    title.textContent = goal.name;
    const meta = document.createElement("div");
    meta.className = "stack-meta";
    meta.textContent = `Target ${goal.targetDate} • Save ${formatCurrency(monthlyNeeded, goal.currency)} / month`;

    const bar = document.createElement("div");
    bar.className = "goal-bar";
    const fill = document.createElement("span");
    fill.style.width = `${progress}%`;
    bar.append(fill);

    left.append(title, meta, bar);

    const right = document.createElement("div");
    right.className = "stack-value";
    right.textContent = `${progress}%`;

    const remove = document.createElement("button");
    remove.className = "row-btn delete";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      state.goals = state.goals.filter((item) => item.id !== goal.id);
      saveData();
      renderGoals();
    });

    row.append(left, right, remove);
    elements.goalList.append(row);
  });
};

const renderBillCalendar = () => {
  elements.billCalendar.innerHTML = "";
  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  dayLabels.forEach((label) => {
    const cell = document.createElement("div");
    cell.className = "calendar-day";
    cell.textContent = label;
    elements.billCalendar.append(cell);
  });

  const [year, month] = state.month.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  const startDay = firstDay.getDay();
  const daysInMonth = new Date(year, month, 0).getDate();

  for (let i = 0; i < startDay; i += 1) {
    const empty = document.createElement("div");
    empty.className = "calendar-cell";
    elements.billCalendar.append(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const cell = document.createElement("div");
    cell.className = "calendar-cell";
    const label = document.createElement("strong");
    label.textContent = day;
    cell.append(label);

    const bills = state.bills.filter((bill) => bill.dueDate === dateStr);
    if (bills.length) {
      const meta = document.createElement("div");
      meta.className = "row-meta";
      meta.textContent = `${bills.length} due`;
      cell.append(meta);
      const overdue = bills.some((bill) => bill.status !== "paid" && new Date(bill.dueDate) < new Date());
      cell.classList.add(overdue ? "overdue" : "due");
    }

    elements.billCalendar.append(cell);
  }
};
const renderEntries = (items) => {
  elements.entryTable.innerHTML = "";
  const filterType = elements.filterType.value;
  const filterCategory = elements.filterCategory.value;
  const filterCurrency = elements.filterCurrency.value;

  const filtered = items
    .filter((t) => (filterType === "all" ? true : t.type === filterType))
    .filter((t) => (filterCategory === "all" ? true : t.categoryId === filterCategory))
    .filter((t) => (filterCurrency === "all" ? true : t.currency === filterCurrency));

  if (!filtered.length) {
    elements.entryTable.innerHTML = '<div class="row-meta">No entries for this view.</div>';
    return;
  }

  filtered.forEach((entry) => {
    const row = elements.rowTemplate.content.firstElementChild.cloneNode(true);
    const categoryLabel = getCategoryLabel(entry);
    row.querySelector(".row-title").textContent = entry.notes || `${categoryLabel} ${entry.subcategory || ""}`;
    row.querySelector(".row-meta").textContent = `${categoryLabel} • ${entry.subcategory || ""} • ${entry.paymentMethod} • ${entry.date}`;

    const amountEl = row.querySelector(".row-amount");
    amountEl.textContent = `${entry.type === "expense" ? "-" : "+"}${formatCurrency(entry.amount, entry.currency)}`;
    amountEl.classList.add(entry.type);

    row.querySelector(".row-btn.edit").addEventListener("click", () => openEdit(entry));
    row.querySelector(".row-btn.delete").addEventListener("click", () => deleteEntry(entry));

    elements.entryTable.append(row);
  });
};

const renderCharts = (items) => {
  drawPieChart(items);
  drawLineChart();
  drawBarChart(items);
};

const renderCategoryManager = () => {
  elements.categoryList.innerHTML = "";
  state.categories.forEach((cat) => {
    const subs = normalizeSubcategories(cat.subs);
    const chip = document.createElement("div");
    chip.className = "category-chip";
    chip.innerHTML = `<span>${cat.icon}</span><div><div>${cat.name}</div><div class="row-meta">${subs.join(", ")}</div></div>`;
    chip.style.borderLeft = `6px solid ${cat.color}`;
    elements.categoryList.append(chip);
  });
};

const drawPieChart = (items) => {
  const ctx = elements.pieChart.getContext("2d");
  ctx.clearRect(0, 0, elements.pieChart.width, elements.pieChart.height);

  const currency = elements.summaryCurrency.value;
  const expenses = items.filter((t) => t.type === "expense" && t.currency === currency);
  const totals = {};
  expenses.forEach((t) => {
    totals[t.categoryId] = (totals[t.categoryId] || 0) + t.amount;
  });

  const totalValue = Object.values(totals).reduce((sum, v) => sum + v, 0);
  let start = 0;

  state.categories.forEach((cat) => {
    const value = totals[cat.id] || 0;
    if (!value) return;
    const slice = (value / totalValue) * Math.PI * 2;
    ctx.fillStyle = cat.color;
    ctx.beginPath();
    ctx.moveTo(110, 110);
    ctx.arc(110, 110, 90, start, start + slice);
    ctx.closePath();
    ctx.fill();
    start += slice;
  });
};

const drawLineChart = () => {
  const ctx = elements.lineChart.getContext("2d");
  ctx.clearRect(0, 0, elements.lineChart.width, elements.lineChart.height);

  const currency = elements.summaryCurrency.value;
  const values = [];
  const base = new Date(`${state.month}-01`);
  base.setMonth(base.getMonth() - 5);

  for (let i = 0; i < 6; i += 1) {
    const key = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}`;
    const total = state.entries
      .filter((t) => t.currency === currency)
      .filter((t) => t.type === "expense")
      .filter((t) => t.date.startsWith(key))
      .reduce((sum, t) => sum + t.amount, 0);
    values.push(total);
    base.setMonth(base.getMonth() + 1);
  }

  const max = Math.max(1, ...values);
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 3;
  ctx.beginPath();
  values.forEach((val, idx) => {
    const x = 20 + (idx * 180) / 5;
    const y = 180 - (val / max) * 140;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
};

const drawBarChart = (items) => {
  const ctx = elements.barChart.getContext("2d");
  ctx.clearRect(0, 0, elements.barChart.width, elements.barChart.height);

  const currency = elements.summaryCurrency.value;
  const expenses = items.filter((t) => t.type === "expense" && t.currency === currency);
  const totals = state.categories.map((cat) => {
    const total = expenses.filter((t) => t.categoryId === cat.id).reduce((sum, t) => sum + t.amount, 0);
    return { cat, total };
  });

  const max = Math.max(1, ...totals.map((t) => t.total));
  totals.forEach((item, idx) => {
    const height = (item.total / max) * 140;
    const x = 10 + idx * 30;
    const y = 180 - height;
    ctx.fillStyle = item.cat.color;
    ctx.fillRect(x, y, 20, height);
  });
};

const render = () => {
  const items = getMonthEntries();
  renderSummary(items);
  renderBudgets(items);
  renderEntries(items);
  renderSubscriptions();
  renderBills();
  renderGoals();
  renderBillCalendar();
  renderCharts(items);
};
const parseTags = (value) =>
  value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

const addEntry = (receiptDataUrl) => {
  const amount = Number.parseFloat(elements.amount.value);
  if (!amount || amount <= 0) return;

  const entry = {
    id: crypto.randomUUID(),
    type: state.type,
    amount,
    currency: elements.currency.value,
    categoryId: elements.category.value,
    subcategory: elements.subcategory.value,
    paymentMethod: elements.paymentMethod.value,
    date: elements.date.value,
    notes: elements.notes.value.trim(),
    tags: parseTags(elements.tags.value),
    location: elements.location.value.trim(),
    recurrence: elements.recurrence.value,
    receipt: receiptDataUrl || "",
  };

  state.entries.push(entry);
  saveData();
  elements.entryForm.reset();
  elements.date.value = todayValue;
  elements.currency.value = elements.summaryCurrency.value;
  elements.receiptPreview.innerHTML = "";
  state.type = "expense";
  updateTypeButtons();
  refreshTypeDependentFields();
  render();
};

const addSubscription = () => {
  const amount = Number.parseFloat(elements.subscriptionAmount.value);
  if (!amount) return;
  const entry = {
    id: crypto.randomUUID(),
    name: elements.subscriptionName.value.trim(),
    amount,
    currency: elements.subscriptionCurrency.value,
    renewalDate: elements.subscriptionRenewal.value,
    cycle: elements.subscriptionCycle.value,
    lastUsed: elements.subscriptionLastUsed.value || "",
  };
  state.subscriptions.push(entry);
  saveData();
  elements.subscriptionForm.reset();
  elements.subscriptionCurrency.value = elements.summaryCurrency.value;
  renderSubscriptions();
};

const addBill = () => {
  const amount = Number.parseFloat(elements.billAmount.value);
  if (!amount) return;
  const entry = {
    id: crypto.randomUUID(),
    name: elements.billName.value.trim(),
    amount,
    currency: elements.billCurrency.value,
    dueDate: elements.billDue.value,
    status: elements.billStatus.value,
  };
  state.bills.push(entry);
  saveData();
  elements.billForm.reset();
  elements.billCurrency.value = elements.summaryCurrency.value;
  renderBills();
  renderBillCalendar();
};

const addGoal = () => {
  const target = Number.parseFloat(elements.goalTarget.value);
  const current = Number.parseFloat(elements.goalCurrent.value);
  if (!target) return;
  const entry = {
    id: crypto.randomUUID(),
    name: elements.goalName.value.trim(),
    target,
    current: current || 0,
    targetDate: elements.goalDate.value,
    currency: elements.goalCurrency.value,
  };
  state.goals.push(entry);
  saveData();
  elements.goalForm.reset();
  elements.goalCurrency.value = elements.summaryCurrency.value;
  renderGoals();
};
const openEdit = (entry) => {
  state.editId = entry.id;
  elements.editAmount.value = entry.amount;
  elements.editCurrency.value = entry.currency;
  buildCategoryOptions(entry.type, elements.editCategory, elements.editSubcategory);
  elements.editCategory.value = entry.categoryId;
  if (entry.type === "expense") {
    updateSubcategories(entry.categoryId, elements.editSubcategory);
  }
  elements.editSubcategory.value = entry.subcategory;
  elements.editPayment.value = entry.paymentMethod;
  elements.editDate.value = entry.date;
  elements.editNotes.value = entry.notes;
  elements.editTags.value = entry.tags.join(", ");
  elements.editLocation.value = entry.location;
  elements.editRecurrence.value = entry.recurrence;
  elements.editModal.classList.remove("hidden");
};

const saveEdit = () => {
  const entry = state.entries.find((item) => item.id === state.editId);
  if (!entry) return;
  entry.amount = Number.parseFloat(elements.editAmount.value) || entry.amount;
  entry.currency = elements.editCurrency.value;
  entry.categoryId = elements.editCategory.value;
  entry.subcategory = elements.editSubcategory.value;
  entry.paymentMethod = elements.editPayment.value;
  entry.date = elements.editDate.value;
  entry.notes = elements.editNotes.value.trim();
  entry.tags = parseTags(elements.editTags.value);
  entry.location = elements.editLocation.value.trim();
  entry.recurrence = elements.editRecurrence.value;
  saveData();
  elements.editModal.classList.add("hidden");
  render();
};

const deleteEntry = (entry) => {
  const targetId = entry.id;
  state.entries = state.entries.filter((item) => item.id !== targetId);
  saveData();
  render();
};

const handleReceipt = (file) => {
  if (!file) {
    addEntry("");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    elements.receiptPreview.innerHTML = `<img src="${reader.result}" alt="Receipt preview" />`;
    addEntry(reader.result);
  };
  reader.readAsDataURL(file);
};

const refreshTypeDependentFields = () => {
  buildCategoryOptions(state.type, elements.category, elements.subcategory);
  elements.category.value = elements.category.options[0]?.value || "";
  if (state.type === "expense") {
    updateSubcategories(elements.category.value, elements.subcategory);
  } else {
    elements.subcategory.value = "General";
  }
};

const refreshFilterCategories = () => {
  elements.filterCategory.innerHTML = '<option value="all">All categories</option>';
  const type = elements.filterType.value;
  if (type === "income") {
    incomeCategories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = cat.name;
      elements.filterCategory.append(option);
    });
    return;
  }

  state.categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;
    option.textContent = cat.name;
    elements.filterCategory.append(option);
  });
};
const bindEvents = () => {
  elements.typeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.type = btn.dataset.type;
      updateTypeButtons();
      refreshTypeDependentFields();
    });
  });

  elements.category.addEventListener("change", () => {
    if (state.type === "expense") {
      updateSubcategories(elements.category.value, elements.subcategory);
    }
  });

  elements.editCategory.addEventListener("change", () => {
    updateSubcategories(elements.editCategory.value, elements.editSubcategory);
  });

  elements.entryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleReceipt(elements.receipt.files[0]);
  });

  elements.subscriptionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addSubscription();
  });

  elements.billForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addBill();
  });

  elements.goalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addGoal();
  });

  elements.editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveEdit();
  });

  elements.monthPicker.addEventListener("change", (event) => {
    setMonth(event.target.value);
    render();
  });

  elements.filterType.addEventListener("change", () => {
    refreshFilterCategories();
    render();
  });
  elements.filterCategory.addEventListener("change", render);
  elements.filterCurrency.addEventListener("change", render);

  elements.summaryCurrency.addEventListener("change", () => {
    elements.currency.value = elements.summaryCurrency.value;
    elements.subscriptionCurrency.value = elements.summaryCurrency.value;
    elements.billCurrency.value = elements.summaryCurrency.value;
    elements.goalCurrency.value = elements.summaryCurrency.value;
    render();
  });

  elements.receipt.addEventListener("change", () => {
    const file = elements.receipt.files[0];
    if (!file) {
      elements.receiptPreview.innerHTML = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      elements.receiptPreview.innerHTML = `<img src="${reader.result}" alt="Receipt preview" />`;
    };
    reader.readAsDataURL(file);
  });

  elements.clearData.addEventListener("click", () => {
    elements.confirmModal.classList.remove("hidden");
  });

  elements.confirmCancel.addEventListener("click", () => {
    elements.confirmModal.classList.add("hidden");
  });

  elements.confirmOk.addEventListener("click", () => {
    state.entries = [];
    state.budgets = { monthly: 0, savingsGoal: 0, byCategory: {} };
    state.categories = defaultCategories;
    state.subscriptions = [];
    state.bills = [];
    state.goals = [];
    saveData();
    elements.confirmModal.classList.add("hidden");
    render();
    renderCategoryManager();
    refreshTypeDependentFields();
    refreshFilterCategories();
  });

  elements.openCategories.addEventListener("click", () => {
    elements.categoryModal.classList.remove("hidden");
  });

  elements.closeCategories.addEventListener("click", () => {
    elements.categoryModal.classList.add("hidden");
  });
  if (elements.closeCategoriesTop) {
    elements.closeCategoriesTop.addEventListener("click", () => {
      elements.categoryModal.classList.add("hidden");
    });
  }

  elements.categoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = elements.categoryName.value.trim();
    if (!name) return;
    const baseId = normalizeCategoryId("", name);
    const newCat = {
      id: ensureUniqueCategoryId(baseId),
      name,
      icon: elements.categoryIcon.value.trim() || "⭐",
      color: elements.categoryColor.value,
      subs: normalizeSubcategories(
        elements.subcategoryNames.value
          .split(",")
          .map((sub) => sub.trim())
          .filter(Boolean),
      ),
    };
    state.categories.push(newCat);
    saveData();
    renderCategoryManager();
    refreshTypeDependentFields();
    refreshFilterCategories();
    elements.categoryForm.reset();
  });

  elements.openBudgets.addEventListener("click", () => {
    elements.monthlyBudget.value = state.budgets.monthly || "";
    elements.savingsGoal.value = state.budgets.savingsGoal || "";
    elements.budgetModal.classList.remove("hidden");
  });

  elements.closeBudgets.addEventListener("click", () => {
    elements.budgetModal.classList.add("hidden");
  });

  elements.budgetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const monthly = Number.parseFloat(elements.monthlyBudget.value) || 0;
    const savings = Number.parseFloat(elements.savingsGoal.value) || 0;
    const categoryId = elements.budgetCategory.value;
    const amount = Number.parseFloat(elements.budgetAmount.value) || 0;
    state.budgets.monthly = monthly;
    state.budgets.savingsGoal = savings;
    if (categoryId && amount) {
      state.budgets.byCategory[categoryId] = amount;
    }
    saveData();
    elements.budgetModal.classList.add("hidden");
    render();
  });

  elements.openSubscriptions.addEventListener("click", () => {
    elements.subscriptionCurrency.value = elements.summaryCurrency.value;
    elements.subscriptionModal.classList.remove("hidden");
  });

  elements.closeSubscriptions.addEventListener("click", () => {
    elements.subscriptionModal.classList.add("hidden");
  });

  elements.openBills.addEventListener("click", () => {
    elements.billCurrency.value = elements.summaryCurrency.value;
    elements.billModal.classList.remove("hidden");
    renderBillCalendar();
  });

  elements.closeBills.addEventListener("click", () => {
    elements.billModal.classList.add("hidden");
  });
  if (elements.closeBillsTop) {
    elements.closeBillsTop.addEventListener("click", () => {
      elements.billModal.classList.add("hidden");
    });
  }

  elements.openGoals.addEventListener("click", () => {
    elements.goalCurrency.value = elements.summaryCurrency.value;
    elements.goalModal.classList.remove("hidden");
  });

  elements.closeGoals.addEventListener("click", () => {
    elements.goalModal.classList.add("hidden");
  });

  elements.closeEdit.addEventListener("click", () => {
    elements.editModal.classList.add("hidden");
  });
};

const init = () => {
  loadData();
  buildCurrencyOptions();
  refreshTypeDependentFields();
  refreshFilterCategories();
  renderCategoryManager();
  elements.summaryCurrency.value = "INR";
  elements.currency.value = "INR";
  elements.subscriptionCurrency.value = "INR";
  elements.billCurrency.value = "INR";
  elements.goalCurrency.value = "INR";
  updateTypeButtons();
  bindEvents();
  render();
};

init();
