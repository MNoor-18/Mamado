const Loading = () => (
  <div className="w-screen h-screen fixed z-[10000] page-bg top-0 left-0 flex flex-col gap-2 justify-center items-center">
    <h1 className="text-5xl animate-pulse md:7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-[#5ffbfc]">
      N
    </h1>
    <p className="text-white">under maintenance</p>
  </div>
)

export default Loading;