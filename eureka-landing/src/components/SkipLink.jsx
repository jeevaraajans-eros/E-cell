// Skip to main content link for screen readers
const SkipLink = () => {
  const skipToMain = () => {
    const main = document.getElementById('main-content');
    if (main) {
      main.focus();
    }
  };

  return (
    <a
      href="#main-content"
      onClick={(e) => {
        e.preventDefault();
        skipToMain();
      }}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
    >
      Skip to main content
    </a>
  );
};

export default SkipLink;