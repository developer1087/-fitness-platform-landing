import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
          Fitness Training Management,
          <br />
          <span className="text-blue-600">Simplified</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          The all-in-one platform connecting trainers and trainees.
          Manage workouts, track progress, and achieve fitness goals together.
        </p>
        <a
          href="https://app.ryzup.me/auth"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
        >
          Start Your Free Trial
        </a>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* For Trainers */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">💪</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">For Trainers</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Manage multiple clients effortlessly
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Create and assign custom workout plans
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Track client progress in real-time
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Communicate and motivate your clients
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Handle payments and subscriptions
              </li>
            </ul>
          </div>

          {/* For Trainees */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">For Trainees</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Access personalized workout plans
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Track your fitness progress
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Stay connected with your trainer
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Log workouts and view history
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Achieve your fitness goals faster
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Get Started Today</h2>
        <p className="text-xl text-gray-600 mb-8">
          Download the mobile app for trainees
        </p>
        <div className="flex justify-center gap-4">
          {/* Google Play Badge - Will be active once approved */}
          <div className="opacity-50 cursor-not-allowed">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              className="h-14"
            />
            <p className="text-sm text-gray-500 mt-2">Coming Soon</p>
          </div>
        </div>
        <p className="text-gray-600 mt-8">
          Trainers: Access the web dashboard at{" "}
          <a href="https://app.ryzup.me" className="text-blue-600 hover:underline font-semibold">
            app.ryzup.me
          </a>
        </p>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Fitness Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join trainers and trainees already using RyzUp
          </p>
          <a
            href="https://app.ryzup.me/auth"
            className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
          <div className="text-center text-sm text-gray-400">
            <p>&copy; 2025 RyzUp. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
