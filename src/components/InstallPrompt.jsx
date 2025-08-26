import React, { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { listenForInstallPrompt, promptInstall } from '../registerSW'

const InstallPrompt = () => {
  const [canInstall, setCanInstall] = useState(false)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    listenForInstallPrompt((available) => {
      setCanInstall(available)
      setInstalled(!available)
    })
  }, [])

  if (!canInstall || installed) return null

  return (
    <div className="fixed bottom-4 left-0 right-0 px-4 z-50">
      <div className="max-w-md mx-auto card">
        <div className="card-body flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">Install Multi-Feature App</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Fast access from your home screen</p>
          </div>
          <button
            onClick={async () => {
              await promptInstall()
              setCanInstall(false)
            }}
            className="btn-primary inline-flex items-center"
          >
            <Download className="h-4 w-4 mr-1" /> Install
          </button>
        </div>
      </div>
    </div>
  )
}

export default InstallPrompt


