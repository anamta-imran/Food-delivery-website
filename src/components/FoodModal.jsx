const FoodModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6">
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-ink/55 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-cream border border-line rounded-t-3xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 animate-fade-up max-h-[92vh] overflow-y-auto scroll-thin">
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-chili font-medium">
              Kitchen admin
            </p>
            <h2 className="font-display text-3xl text-ink mt-1">Add Food Item</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-line text-muted hover:text-ink hover:border-ink/30 transition"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-1.5 text-sm font-medium text-ink">
              Food Name
            </label>
            <input
              type="text"
              placeholder="Margherita Pizza"
              className="w-full border border-line bg-surface rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-chili/20 focus:border-chili/40 transition"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-ink">
              Category
            </label>
            <input
              type="text"
              placeholder="Pizza"
              className="w-full border border-line bg-surface rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-chili/20 focus:border-chili/40 transition"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-ink">
              Price ($)
            </label>
            <input
              type="number"
              placeholder="12"
              className="w-full border border-line bg-surface rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-chili/20 focus:border-chili/40 transition"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-ink">
              Description
            </label>
            <textarea
              rows="4"
              placeholder="Fresh mozzarella, tomato sauce..."
              className="w-full border border-line bg-surface rounded-xl p-3.5 outline-none focus:ring-2 focus:ring-chili/20 focus:border-chili/40 transition resize-none"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-sm font-medium text-ink">
              Image
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full border border-line bg-surface rounded-xl p-3 text-sm file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-cream-dark file:text-ink"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-line text-ink hover:bg-cream-dark transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-chili text-white font-semibold hover:bg-chili-dark transition"
            >
              Save Food
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FoodModal;
