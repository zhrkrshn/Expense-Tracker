export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Expense Tracker</h1>
      </header>
      <main className="app-main">
        {/* Feature areas, built out in their own branches: */}
        <section aria-label="Log expense">{/* features/expenses */}</section>
        <section aria-label="Filter by category">{/* features/categories */}</section>
        <section aria-label="Charts">{/* features/charts */}</section>
      </main>
    </div>
  );
}
