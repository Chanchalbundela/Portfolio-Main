const Footer = () => {
  return (
    <footer className="bg-base-300 text-base-content py-10 w-full shadow-lg border-t-2 border-gray-200">
      <div className="container mx-auto flex flex-col items-center text-center">
        
        {/* Name at Top */}
        <h2 className="text-2xl font-bold text-primary mb-2">Abhishek Singh</h2>

        {/* Tagline */}
        <p className="text-sm md:text-base text-gray-400 mb-6">
          Passionate Full Stack Developer | MERN | JavaScript | Problem Solver
        </p>

        {/* Divider line with gradient */}
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 rounded-full mb-6"></div>

        {/* Copyright */}
        <p className="text-xs md:text-sm text-gray-500 mt-6">
          © 2025 <span className="text-primary font-medium">Abhishek Singh</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
