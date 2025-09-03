export default function LoginLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="h-8 w-48 animate-pulse rounded bg-gray-200 mx-auto"></div>
          <div className="mt-2 h-4 w-32 animate-pulse rounded bg-gray-200 mx-auto"></div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="h-4 w-24 animate-pulse rounded bg-gray-200"></div>
            <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200"></div>
          </div>
          
          <div className="space-y-2">
            <div className="h-4 w-16 animate-pulse rounded bg-gray-200"></div>
            <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200"></div>
          </div>

          <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200"></div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="h-10 animate-pulse rounded-lg bg-gray-200"></div>
          <div className="h-10 animate-pulse rounded-lg bg-gray-200"></div>
        </div>
      </div>
    </main>
  );
}
