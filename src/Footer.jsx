function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-center py-4 mt-10 border-t">
      <p className="text-sm">
        © {new Date().getFullYear()} CodeSmart NG. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;