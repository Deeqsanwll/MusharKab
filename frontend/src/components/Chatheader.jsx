
const Header = () => {
  return (
    <div>
      <header class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          
            <div class="flex items-center gap-3">
               
                    <button class="rounded-lg p-1 text-slate-500 hover:bg-slate-100 md:hidden dark:text-slate-400 dark:hover:bg-slate-800" aria-label="Go back">
                          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                        </svg>
                                            </button>

                                                
                                                    <div class="relative h-10 w-10 flex-shrink-0">
                                                          <img class="h-full w-full rounded-full object-cover" src="https://unsplash.com" alt="Sarah Jenkins" />
                                                                <span class="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 dark:border-slate-900" title="Online"></span>
                                                                    </div>

                                                                        
                                                                            <div class="overflow-hidden">
                                                                                  <h1 class="truncate text-sm font-semibold text-slate-900 dark:text-white">Sarah Jenkins</h1>
                                                                                        <p class="truncate text-xs text-slate-500 dark:text-slate-400">Typing...</p>
                                                                                            </div>
                                                                                              </div>

                                                                                                
                                                                                                  <div class="flex items-center gap-1 sm:gap-2">
                                                                                                      
                                                                                                          <button class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200" aria-label="Start voice call">
                                                                                                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                                                                                                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-1.514 2.018a14.978 14.978 0 01-6.527-6.527l2.018-1.514c.362-.272.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                                                                                                              </svg>
                                                                                                                                  </button>

                                                                                                                                
                                                                                                                                          <button class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200" aria-label="Start video call">
                                                                                                                                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                                                                                                                                        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
                                                                                                                                                              </svg>
                                                                                                                                                                  </button>

                                                                                                                                                                      
                                                                                                                                                                          <button class="hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 sm:block dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200" aria-label="Search conversation">
                                                                                                                                                                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                                                                                                                                                                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                                                                                                                                                                              </svg>
                                                                                                                                                                                                  </button>

                                                                                                                                                                                                      
                                                                                                                                                                                                          <button class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200" aria-label="More options">
                                                                                                                                                                                                                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                                                                                                                                                                                                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                                                                                                                                                                                                                              </svg>
                                                                                                                                                                                                                                  </button>
                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                    </header>

    </div>
  )
}

export default Header
