// ─── Utility: group flat array by category ────────────────────────────────────
export function groupByCategory(items) {
  return items.reduce((acc, item, index) => {
    const cat = item.category || "Others";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push({ ...item, id: `${cat}-${index}` });
    return acc;
  }, {});
}

// ─── Component: CategoryBadge ─────────────────────────────────────────────────
// data-cat attribute drives color via CSS attribute selectors in index.css
export function CategoryBadge({ label }) {
  return (
    <span className="item-category" data-cat={label}>
      {label}
    </span>
  );
}

// ─── Component: PreviewSpecTags ───────────────────────────────────────────────
export function PreviewSpecTags({ itemprops }) {
  return (
    <div className="preview-specs">
      {itemprops.slice(0, 3).map((prop, i) => (
        <span className="preview-spec" key={i}>
          {prop.label}: {prop.value}
        </span>
      ))}
    </div>
  );
}

// ─── Component: ItemCard ──────────────────────────────────────────────────────
export function ItemCard({ item, onOpen }) {
  return (
    <button
      className="item-card"
      onClick={() => onOpen(item)}
      aria-label={`View details for ${item.itemname}`}
    >
      <div className="item-media">
        <img src={item.image} alt={item.itemname} loading="lazy" />
      </div>
      <div className="item-body">
        <CategoryBadge label={item.category} />
        <h3>{item.itemname}</h3>
        <PreviewSpecTags itemprops={item.itemprops} />
      </div>
    </button>
  );
}

// ─── Component: CategorySection ───────────────────────────────────────────────
const CATEGORY_DESCRIPTIONS = {
  Cars: "Performance, comfort, SUV, sedan, sports, and EV highlights.",
  Bikes: "Adventure, sport, touring, and high-performance motorcycles.",
  Phones: "Camera, chipset, display, battery, and charging details.",
  Computers: "Processor, GPU, display, memory, and build quality specs.",
};

export function CategorySection({ categoryName, items, onOpen }) {
  return (
    <section className="category-card" aria-label={categoryName}>
      <div className="category-top">
        <div className="category-meta">
          <strong>{categoryName}</strong>
          <span>
            {CATEGORY_DESCRIPTIONS[categoryName] || "Category items."}
          </span>
        </div>
        <span className="chip">{items.length} items</span>
      </div>
      <div className="preview-grid">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

// ─── Component: DynamicSpecList ───────────────────────────────────────────────
export function DynamicSpecList({ itemprops }) {
  if (!itemprops || itemprops.length === 0) {
    return (
      <div className="empty-state">
        <strong>No attributes found</strong>
        <p>
          This item has no entries in its <code>itemprops</code> array.
        </p>
      </div>
    );
  }
  return (
    <dl className="spec-list">
      {itemprops.map((prop, index) => (
        <div className="spec-row" key={index}>
          <dt>{prop.label || `Property ${index + 1}`}</dt>
          <dd>{String(prop.value ?? "—")}</dd>
        </div>
      ))}
    </dl>
  );
}

// ─── Component: DetailScreen ──────────────────────────────────────────────────
export function DetailScreen({ item, onBack }) {
  return (
    <section className="detail-layout" aria-labelledby="detail-title">
      <article className="detail-card">
        <div className="detail-image-wrap">
          <img src={item.image} alt={item.itemname} />
        </div>
        <div className="detail-content">
          <div className="detail-heading">
            <CategoryBadge label={item.category} />
            <h1 id="detail-title">{item.itemname}</h1>
            <p>
              Every attribute below is rendered by iterating over{" "}
              <code>itemprops</code> — no category-specific template needed.
            </p>
          </div>
          <div className="detail-actions">
            <button className="sample-btn primary" onClick={onBack}>
              ← Back to overview
            </button>
          </div>
        </div>
      </article>

      <aside className="spec-card">
        <div className="spec-header">
          <h2>Specifications</h2>
          <p>All values sourced directly from the JSON data.</p>
        </div>
        <DynamicSpecList itemprops={item.itemprops} />
      </aside>
    </section>
  );
}

// ─── Component: HomeScreen ────────────────────────────────────────────────────
export function HomeScreen({ grouped, totalItems, totalProps, onOpen }) {
  const categoryCount = Object.keys(grouped).length;

  return (
    <>
      <section className="hero">
        <article className="hero-card">
          <div className="eyebrow">Frontend Assignment</div>
          <h1>Dynamic multi-category catalog.</h1>
          <p>
            Items are grouped by <code>category</code>. Selecting any card opens
            a detail view that loops through <code>itemprops</code> to render
            all attributes — no hardcoded fields.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <strong>{categoryCount}</strong>
              <span>Categories</span>
            </div>
            <div className="stat">
              <strong>{totalItems}</strong>
              <span>Items</span>
            </div>
            <div className="stat">
              <strong>{totalProps}</strong>
              <span>Attributes</span>
            </div>
          </div>
        </article>

        <aside className="panel">
          <h2>Included categories</h2>
          <p>
            Categories are detected automatically from the data — no manual
            configuration required.
          </p>
          <div className="chip-row">
            {Object.keys(grouped).map((cat) => (
              <span className="chip" key={cat}>
                {cat}
              </span>
            ))}
          </div>
        </aside>
      </section>

      <div className="section-block">
        <div className="section-heading">
          <div>
            <h2>Browse categories</h2>
            <p>
              Each category is visually separated with its own preview grid.
            </p>
          </div>
        </div>
        <div className="category-grid">
          {Object.entries(grouped).map(([cat, items]) => (
            <CategorySection
              key={cat}
              categoryName={cat}
              items={items}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </>
  );
}

// ─── Component: Topbar ────────────────────────────────────────────────────────
export function Topbar({ selectedItem, onBack, theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7.5C4 6.12 5.12 5 6.5 5H17.5C18.88 5 20 6.12 20 7.5V16.5C20 17.88 18.88 19 17.5 19H6.5C5.12 19 4 17.88 4 16.5V7.5Z" />
              <path d="M8 9H16" />
              <path d="M8 12H13" />
              <path d="M8 15H11" />
            </svg>
          </div>
          <div className="brand-copy">
            <strong>Dynamic Catalog</strong>
            <span>Multi-category product catalog</span>
          </div>
        </div>
      </div>
    </header>
  );
}
