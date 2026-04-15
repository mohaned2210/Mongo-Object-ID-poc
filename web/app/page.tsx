export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-b from-zinc-50 to-white font-sans dark:from-zinc-900 dark:to-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-center py-16 px-8">
        <div className="flex flex-col items-center gap-8 text-center w-full">
          <div className="flex flex-col gap-4">
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              MongoDB ObjectID Predictor
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl">
              A tool for predicting MongoDB ObjectIDs based on their predictable generation pattern
            </p>
          </div>

          <div className="w-full max-w-2xl bg-white dark:bg-zinc-950 rounded-lg shadow-lg p-8 border border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  About MongoDB ObjectIDs
                </h2>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  MongoDB ObjectIDs are generated in a predictable manner. The 12-byte ObjectID consists of:
                </p>
                <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 mt-3 space-y-2">
                  <li>4 bytes: Unix epoch timestamp</li>
                  <li>3 bytes: Machine identifier</li>
                  <li>2 bytes: Process ID</li>
                  <li>3 bytes: Counter (starting with a random value)</li>
                </ul>
              </div>

              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                  Security Implications
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  This predictability can be exploited in REST APIs that use ObjectIDs as resource identifiers 
                  without proper authorization checks. This tool demonstrates the vulnerability.
                </p>
              </div>

              <div className="bg-zinc-100 dark:bg-zinc-900 rounded-md p-4 border border-zinc-200 dark:border-zinc-800">
                <h4 className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  Python Usage Example
                </h4>
                <pre className="text-xs text-zinc-700 dark:text-zinc-300 overflow-x-auto">
                  <code>{`from mongo_objectid_predict import predict

for objectid in predict('5ae9b90a2c144b9def01ec37'):
    response = requests.get(f'http://target.com/resource/{objectid}')
    process_response(response)`}</code>
                </pre>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href="https://github.com/mohaned2210/Mongo-Object-ID-poc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-lg bg-zinc-900 dark:bg-zinc-50 px-6 text-white dark:text-zinc-900 font-medium transition-colors hover:bg-zinc-700 dark:hover:bg-zinc-200"
                >
                  View on GitHub
                </a>
                <a
                  href="https://docs.mongodb.com/manual/reference/method/ObjectId/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 px-6 text-zinc-900 dark:text-zinc-50 font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  MongoDB ObjectID Documentation
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 text-sm text-zinc-500 dark:text-zinc-600">
            Vercel Web Analytics is enabled on this application
          </div>
        </div>
      </main>
    </div>
  );
}
