import Link from "next/link";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/" className="text-blue-600 hover:underline mb-8 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>

        <div className="bg-white rounded-lg shadow p-8 prose prose-lg max-w-none">
          <p className="text-gray-600">Last updated: October 1, 2025</p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Agreement to Terms</h2>
          <p className="text-gray-700">
            By accessing or using RyzUp, you agree to be bound by these Terms of Service and all applicable laws and regulations.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Use of Service</h2>
          <p className="text-gray-700">
            You must be at least 18 years old to use our service. You agree to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Use the platform in compliance with all applicable laws</li>
            <li>Not engage in any fraudulent or harmful activities</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Trainer and Trainee Responsibilities</h2>
          <p className="text-gray-700">
            <strong>Trainers</strong> are responsible for providing professional and safe fitness guidance. <strong>Trainees</strong> should consult healthcare professionals before starting any fitness program.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          <p className="text-gray-700">
            RyzUp is a platform that connects trainers and trainees. We are not responsible for the quality, safety, or outcomes of training services provided through our platform.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p className="text-gray-700">
            For questions about these Terms, contact us at{" "}
            <a href="mailto:legal@ryzup.me" className="text-blue-600 hover:underline">
              legal@ryzup.me
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
