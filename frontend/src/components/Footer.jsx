function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-600">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Ispahani Islamia Eye Institute &
            Hospital. All rights reserved.
          </p>

          <p className="text-center sm:text-right">
            Developed with care for better healthcare
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
