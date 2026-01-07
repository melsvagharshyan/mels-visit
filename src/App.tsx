function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-4 px-4 pb-8">
      <div className="w-full max-w-sm">
        {/* YouTube-style Video Player */}
        <a
          href="https://vm.tllktok.com/j8gx-F90z/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnkjYQEJWbVzoshiwXqXNMBT945r0-xFRHFdNgbZR14vHJkDwVezIQ5Vl43wk_aem_px45qHcOsNQV4P86gWqgKQ"
          target="_blank"
          rel="noopener noreferrer"
          className="relative group cursor-pointer block"
        >
          <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black shadow-2xl transition-transform duration-300 group-active:scale-[0.98]">
            {/* Video preview image */}
            <img
              src="https://res.cloudinary.com/dxtpgom2b/image/upload/v1765470222/IMG_5290_ifknwt_fc370p.jpg"
              alt="Video preview"
              className="w-full h-full object-cover"
            />
            {/* Dark overlay for better play button visibility */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            
            {/* YouTube-style Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:bg-white transition-all group-hover:scale-110">
                <svg
                  className="w-10 h-10 text-black ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        </a>

        {/* Video Info Section */}
        <div className="mt-3">
          {/* Video Title */}
          <h1 className="text-base font-semibold text-black mb-2 line-clamp-2">
            Amazing Video Content
          </h1>

          {/* Channel Info */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-black flex-shrink-0"></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-black">Mels Vagharshyan Blog</p>
              <p className="text-xs text-gray-600">460M views • 2 days ago</p>
            </div>
          </div>

          {/* Engagement Buttons */}
          <div className="flex items-center gap-6 py-3 border-t border-gray-200">
            <button className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              <span className="text-xs text-black">578K</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 15l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              <span className="text-xs text-black">Dislike</span>
            </button>
            <button className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span className="text-xs text-black">Share</span>
            </button>
          </div>

          {/* Description */}
          <div className="py-3 border-t border-gray-200">
            <p className="text-sm text-black leading-relaxed">
              Check out this amazing video content! Don't forget to like and subscribe for more.
            </p>
          </div>

          {/* Comments Section */}
          <div className="mt-4 border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-black">Comments</h2>
              <span className="text-sm text-gray-600">8,942</span>
            </div>

            {/* Comment 1 */}
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-black flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-black">User Name</span>
                  <span className="text-xs text-gray-600">2 days ago</span>
                </div>
                <p className="text-sm text-black leading-relaxed">
                  Great video! Really enjoyed watching this.
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <button className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span className="text-xs text-black">12</span>
                  </button>
                  <button className="text-xs text-black">Reply</button>
                </div>
              </div>
            </div>

            {/* Comment 2 */}
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-black flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-black">Another User</span>
                  <span className="text-xs text-gray-600">3 days ago</span>
                </div>
                <p className="text-sm text-black leading-relaxed">
                  Amazing content! Keep it up! 👍
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <button className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span className="text-xs text-black">8</span>
                  </button>
                  <button className="text-xs text-black">Reply</button>
                </div>
              </div>
            </div>

            {/* Comment 3 */}
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-black flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-black">Viewer123</span>
                  <span className="text-xs text-gray-600">5 days ago</span>
                </div>
                <p className="text-sm text-black leading-relaxed">
                  This is exactly what I was looking for. Thanks for sharing!
                </p>
                <div className="flex items-center gap-4 mt-2">
                  <button className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span className="text-xs text-black">5</span>
                  </button>
                  <button className="text-xs text-black">Reply</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
