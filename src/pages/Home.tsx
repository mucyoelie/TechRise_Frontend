
const Home = () => {
  const title = "My Project";
  return (
    <div>
        {/* Demo Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to {title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            This is a professional navigation bar with modern design elements including glass morphism effects, smooth transitions, and a fully responsive layout.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Responsive</h3>
              <p className="text-sm text-blue-700 dark:text-blue-400">Works seamlessly on all device sizes</p>
            </div>
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Dark Mode</h3>
              <p className="text-sm text-purple-700 dark:text-purple-400">Toggle between light and dark themes</p>
            </div>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">Modern UI</h3>
              <p className="text-sm text-green-700 dark:text-green-400">Clean and professional design</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home
