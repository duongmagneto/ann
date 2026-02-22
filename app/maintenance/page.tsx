export const metadata = {
  title: "Under Maintenance | ANN",
  description: "ANN website is currently under maintenance. We'll be back soon.",
};

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-ann-blue via-ann-blue-dark to-ann-blue" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-ann-red rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="font-display text-4xl md:text-6xl text-white mb-6">
          <span className="text-ann-red">Under</span> Maintenance
        </h1>
        <p className="text-xl text-white/90 mb-8">
          We are currently performing scheduled maintenance to improve your
          experience. Thank you for your patience.
        </p>
        <p className="text-white/80 mb-12">
          For urgent inquiries, please contact us at{" "}
          <a
            href="mailto:ngocnt@annts.vn"
            className="text-ann-red-light hover:underline font-medium"
          >
            ngocnt@annts.vn
          </a>{" "}
          or{" "}
          <a
            href="tel:+842862729297"
            className="text-ann-red-light hover:underline font-medium"
          >
            +84 2862729297
          </a>
        </p>
        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} ANN Nguyen. Solutions for Values.
        </p>
      </div>
    </div>
  );
}
