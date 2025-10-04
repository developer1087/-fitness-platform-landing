import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/" className="text-blue-600 hover:underline mb-8 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

        <div className="bg-white rounded-lg shadow p-8 prose prose-lg max-w-none">
          <p className="text-gray-600">Last updated: October 1, 2025</p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Overview</h2>
          <p className="text-gray-700">
            RyzUp (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our platform.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information We Collect</h2>
          <p className="text-gray-700">
            We collect information you provide directly to us, including:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Account information (name, phone number, email address)</li>
            <li>Profile information (fitness goals, preferences)</li>
            <li>Workout data and progress tracking</li>
            <li>Messages between trainers and trainees</li>
            <li>Payment information (processed securely through third-party providers)</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
          <p className="text-gray-700">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Provide and improve our services</li>
            <li>Connect trainers with trainees</li>
            <li>Process payments and transactions</li>
            <li>Send important updates and notifications</li>
            <li>Ensure platform security and prevent fraud</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Data Security</h2>
          <p className="text-gray-700">
            All user data is encrypted in transit using industry-standard TLS/HTTPS protocols. We use Firebase (Google Cloud Platform) as our secure data storage provider, which implements enterprise-grade security measures to protect your information.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Your Data Rights</h2>
          <p className="text-gray-700">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Export your data</li>
          </ul>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Account and Data Deletion</h2>
          <p className="text-gray-700">
            You can request deletion of your account and all associated data at any time. To request account deletion:
          </p>
          <ol className="list-decimal pl-6 text-gray-700 space-y-2">
            <li>Send an email to <a href="mailto:privacy@ryzup.me" className="text-blue-600 hover:underline">privacy@ryzup.me</a> with the subject line &quot;Account Deletion Request&quot;</li>
            <li>Include your registered phone number or email address</li>
            <li>We will process your request within 30 days and confirm deletion via email</li>
          </ol>
          <p className="text-gray-700 mt-4">
            Upon deletion, all your personal data, workout history, messages, and account information will be permanently removed from our systems.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p className="text-gray-700">
            If you have questions about this Privacy Policy or data practices, please contact us at{" "}
            <a href="mailto:privacy@ryzup.me" className="text-blue-600 hover:underline">
              privacy@ryzup.me
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
