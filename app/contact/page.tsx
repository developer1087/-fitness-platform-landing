import Link from "next/link";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/" className="text-blue-600 hover:underline mb-8 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">Contact Us</h1>

        <div className="bg-white rounded-lg shadow p-8">
          <p className="text-gray-700 mb-8">
            Have questions or need support? We&apos;d love to hear from you!
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Email</h2>
              <a href="mailto:support@ryzup.me" className="text-blue-600 hover:underline text-lg">
                support@ryzup.me
              </a>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Support Hours</h2>
              <p className="text-gray-700">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">For Trainers</h2>
              <p className="text-gray-700 mb-2">
                Interested in joining RyzUp as a trainer?
              </p>
              <a href="mailto:trainers@ryzup.me" className="text-blue-600 hover:underline">
                trainers@ryzup.me
              </a>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Business Inquiries</h2>
              <a href="mailto:business@ryzup.me" className="text-blue-600 hover:underline">
                business@ryzup.me
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
