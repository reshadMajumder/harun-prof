const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Md Harun Ar Rashid. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Built with passion for data & technology
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
